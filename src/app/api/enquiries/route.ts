import { NextRequest, NextResponse } from "next/server";
import { getDb, getEnquiries } from "@/lib/db";
import { enquirySchema, sanitizeText } from "@/lib/validation";
import { checkRateLimit, getAdminSession } from "@/lib/security";

export async function GET(request: NextRequest) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const status = request.nextUrl.searchParams.get("status") ?? undefined;
  const enquiries = getEnquiries(status);
  return NextResponse.json({ enquiries });
}

export async function POST(request: NextRequest) {
  try {
    const ip =
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      request.headers.get("x-real-ip") ||
      "local";

    if (!checkRateLimit(`enquiry:${ip}`, 8, 60_000)) {
      return NextResponse.json(
        { error: "Too many submissions. Please wait a minute and try again." },
        { status: 429 }
      );
    }

    const rawBody = await request.json();
    const parsed = enquirySchema.safeParse(rawBody);

    if (!parsed.success) {
      return NextResponse.json(
        {
          error: "Please check your details and try again.",
          details: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const data = parsed.data;
    const db = getDb();

    // Prevent duplicate submission of same email + type within 2 minutes
    const recent = db
      .prepare(
        `SELECT id FROM enquiries
         WHERE LOWER(email) = LOWER(?)
           AND enquiry_type = ?
           AND created_at >= datetime('now', '-2 minutes')
         LIMIT 1`
      )
      .get(data.email, data.enquiryType) as { id: number } | undefined;

    if (recent) {
      return NextResponse.json(
        {
          error:
            "We already received your enquiry moments ago. Our team will reach out shortly.",
        },
        { status: 409 }
      );
    }

    const stmt = db.prepare(`
      INSERT INTO enquiries (full_name, phone, email, enquiry_type, preferred_batch, program_slug, message, status)
      VALUES (?, ?, ?, ?, ?, ?, ?, 'new')
    `);

    const result = stmt.run(
      sanitizeText(data.fullName),
      sanitizeText(data.phone),
      data.email.toLowerCase(),
      data.enquiryType,
      sanitizeText(data.preferredBatch),
      sanitizeText(data.programSlug),
      sanitizeText(data.message)
    );

    return NextResponse.json(
      {
        id: Number(result.lastInsertRowid),
        message:
          "Enquiry received. Our CrossFit Agni team will contact you to confirm your session.",
      },
      { status: 201 }
    );
  } catch (err) {
    console.error("POST /api/enquiries error:", err);
    return NextResponse.json(
      { error: "Unable to process your enquiry right now." },
      { status: 500 }
    );
  }
}

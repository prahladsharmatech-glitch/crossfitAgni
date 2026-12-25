import { NextRequest, NextResponse } from "next/server";
import { getDb, getWebsiteSettings } from "@/lib/db";
import { settingsUpdateSchema, sanitizeText } from "@/lib/validation";
import { getAdminSession } from "@/lib/security";

export async function GET() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  return NextResponse.json({ settings: getWebsiteSettings() });
}

export async function PATCH(request: NextRequest) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await request.json();
    const parsed = settingsUpdateSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid settings values" },
        { status: 400 }
      );
    }

    const db = getDb();
    const upsert = db.prepare(`
      INSERT INTO website_settings (key, value, updated_at)
      VALUES (?, ?, datetime('now'))
      ON CONFLICT(key) DO UPDATE SET value = excluded.value, updated_at = datetime('now')
    `);

    for (const [key, value] of Object.entries(parsed.data)) {
      if (typeof value === "string") {
        upsert.run(key, sanitizeText(value));
      }
    }

    return NextResponse.json({ ok: true, settings: getWebsiteSettings() });
  } catch (err) {
    console.error("PATCH /api/admin/settings error:", err);
    return NextResponse.json({ error: "Database error" }, { status: 500 });
  }
}

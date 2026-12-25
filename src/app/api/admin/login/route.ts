import { NextRequest, NextResponse } from "next/server";
import { getDb } from "@/lib/db";
import { adminLoginSchema } from "@/lib/validation";
import {
  checkRateLimit,
  setAdminSessionCookie,
  verifyPassword,
} from "@/lib/security";

export async function POST(request: NextRequest) {
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  if (!checkRateLimit(`admin-login:${ip}`, 10, 60_000)) {
    return NextResponse.json(
      { error: "Too many login attempts. Please wait a minute." },
      { status: 429 }
    );
  }

  try {
    const body = await request.json();
    const parsed = adminLoginSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Enter a valid email and password." },
        { status: 400 }
      );
    }

    const db = getDb();
    const user = db
      .prepare(
        "SELECT id, email, password_hash, role FROM admin_users WHERE LOWER(email) = LOWER(?)"
      )
      .get(parsed.data.email) as
      | { id: number; email: string; password_hash: string; role: string }
      | undefined;

    if (!user || !verifyPassword(parsed.data.password, user.password_hash)) {
      return NextResponse.json(
        { error: "Invalid email or password." },
        { status: 401 }
      );
    }

    await setAdminSessionCookie(user.id, user.email, user.role);
    return NextResponse.json({
      ok: true,
      user: { email: user.email, role: user.role },
    });
  } catch (err) {
    console.error("POST /api/admin/login error:", err);
    return NextResponse.json({ error: "Login failed" }, { status: 500 });
  }
}

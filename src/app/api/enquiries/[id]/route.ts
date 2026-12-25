import { NextRequest, NextResponse } from "next/server";
import { getDb } from "@/lib/db";
import { statusUpdateSchema, sanitizeText } from "@/lib/validation";
import { getAdminSession } from "@/lib/security";

export async function PATCH(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await context.params;
  const numericId = Number(id);
  if (!Number.isInteger(numericId) || numericId <= 0) {
    return NextResponse.json({ error: "Invalid enquiry ID" }, { status: 400 });
  }

  try {
    const body = await request.json();
    const parsed = statusUpdateSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid update payload" },
        { status: 400 }
      );
    }

    const db = getDb();
    const existing = db
      .prepare("SELECT id, notes FROM enquiries WHERE id = ?")
      .get(numericId) as { id: number; notes: string } | undefined;

    if (!existing) {
      return NextResponse.json({ error: "Enquiry not found" }, { status: 404 });
    }

    const nextNotes =
      parsed.data.notes !== undefined
        ? sanitizeText(parsed.data.notes)
        : existing.notes;

    db.prepare(
      `UPDATE enquiries
       SET status = ?, notes = ?, updated_at = datetime('now')
       WHERE id = ?`
    ).run(parsed.data.status, nextNotes, numericId);

    return NextResponse.json({ ok: true, id: numericId, status: parsed.data.status });
  } catch (err) {
    console.error("PATCH /api/enquiries/[id] error:", err);
    return NextResponse.json({ error: "Database error" }, { status: 500 });
  }
}

export async function DELETE(
  _request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await context.params;
  const numericId = Number(id);
  if (!Number.isInteger(numericId) || numericId <= 0) {
    return NextResponse.json({ error: "Invalid enquiry ID" }, { status: 400 });
  }

  const db = getDb();
  const result = db.prepare("DELETE FROM enquiries WHERE id = ?").run(numericId);
  if (result.changes === 0) {
    return NextResponse.json({ error: "Enquiry not found" }, { status: 404 });
  }

  return NextResponse.json({ ok: true });
}

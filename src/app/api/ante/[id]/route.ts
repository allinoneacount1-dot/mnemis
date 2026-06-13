import { NextRequest, NextResponse } from "next/server";
import { query, Ante } from "@/lib/db";

// ---------------------------------------------------------------------------
// GET /api/ante/[id]
// ---------------------------------------------------------------------------

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id: rawId } = await params;
    const id = Number(rawId);

    if (!Number.isFinite(id) || id <= 0) {
      return NextResponse.json(
        { error: "Invalid ante ID" },
        { status: 400 }
      );
    }

    const rows = await query<Ante>`
      SELECT * FROM antes WHERE id = ${id}
    `;

    const ante = rows[0];

    if (!ante) {
      return NextResponse.json(
        { error: `Ante #${id} not found` },
        { status: 404 }
      );
    }

    return NextResponse.json({ ante });
  } catch (err) {
    console.error("[ante] error:", err);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

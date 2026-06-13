import { NextRequest, NextResponse } from "next/server";
import { query, Ante } from "@/lib/db";

// ---------------------------------------------------------------------------
// GET /api/ledger
// ---------------------------------------------------------------------------

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);

    const page = Math.max(1, Number(searchParams.get("page") ?? 1));
    const limit = Math.min(
      100,
      Math.max(1, Number(searchParams.get("limit") ?? 20))
    );
    const offset = (page - 1) * limit;

    const outcome = searchParams.get("outcome");
    const direction = searchParams.get("direction");

    // ---- Build dynamic WHERE clause ---------------------------------------
    const conditions: string[] = [];
    const params: (string | number)[] = [];
    let paramIdx = 1;

    if (outcome) {
      conditions.push(`outcome = $${paramIdx++}`);
      params.push(outcome);
    }
    if (direction) {
      conditions.push(`direction = $${paramIdx++}`);
      params.push(direction);
    }

    const where =
      conditions.length > 0 ? `WHERE ${conditions.join(" AND ")}` : "";

    // ---- Count total ------------------------------------------------------
    const countSql = `SELECT COUNT(*) as count FROM antes ${where}`;
    const countResult = await query<{ count: string }>(
      countSql as unknown as TemplateStringsArray,
      ...params
    );
    const total = Number(countResult[0]?.count ?? 0);
    const pages = Math.ceil(total / limit);

    // ---- Fetch rows -------------------------------------------------------
    const selectSql = `SELECT * FROM antes ${where} ORDER BY sealed_at DESC LIMIT $${paramIdx++} OFFSET $${paramIdx++}`;
    const antes = await query<Ante>(
      selectSql as unknown as TemplateStringsArray,
      ...params,
      limit,
      offset
    );

    return NextResponse.json({
      antes,
      total,
      page,
      pages,
    });
  } catch (err) {
    console.error("[ledger] error:", err);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

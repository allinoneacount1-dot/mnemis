import { NextResponse } from "next/server";
import { query, MemoryScoreHistory } from "@/lib/db";

// ---------------------------------------------------------------------------
// GET /api/score
// ---------------------------------------------------------------------------

export async function GET() {
  try {
    // ---- Total antes -------------------------------------------------------
    const totalResult = await query<{ count: string }>`
      SELECT COUNT(*) as count FROM antes
    `;
    const total = Number(totalResult[0]?.count ?? 0);

    // ---- Resolved antes ---------------------------------------------------
    const resolvedResult = await query<{ count: string }>`
      SELECT COUNT(*) as count FROM antes WHERE outcome IS NOT NULL
    `;
    const resolved = Number(resolvedResult[0]?.count ?? 0);

    // ---- Correct predictions ----------------------------------------------
    const correctResult = await query<{ count: string }>`
      SELECT COUNT(*) as count FROM antes WHERE outcome = 'correct'
    `;
    const correct = Number(correctResult[0]?.count ?? 0);

    // ---- Hit rate ----------------------------------------------------------
    const hitRate = resolved > 0 ? correct / resolved : 0;

    // ---- Calibration error ------------------------------------------------
    const calRows = await query<{ confidence: number; outcome: string }>`
      SELECT confidence, outcome FROM antes WHERE outcome IS NOT NULL
    `;

    let calibrationError = 0;
    if (calRows.length > 0) {
      const totalError = calRows.reduce((sum, row) => {
        const actual = row.outcome === "correct" ? 1 : 0;
        return sum + Math.abs(row.confidence - actual);
      }, 0);
      calibrationError = totalError / calRows.length;
    }

    // ---- Memory Score (0-100) ---------------------------------------------
    const score = Math.round(
      (0.7 * hitRate + 0.3 * (1 - calibrationError)) * 100
    );

    // ---- Current streak ---------------------------------------------------
    const streakRows = await query<{ outcome: string }>`
      SELECT outcome FROM antes
      WHERE outcome IS NOT NULL
      ORDER BY sealed_at DESC
    `;

    let streak = 0;
    for (const row of streakRows) {
      if (row.outcome === "correct") {
        streak++;
      } else {
        break;
      }
    }

    // ---- History ----------------------------------------------------------
    const history = await query<MemoryScoreHistory>`
      SELECT * FROM memory_score_history
      ORDER BY computed_at DESC
      LIMIT 30
    `;

    return NextResponse.json({
      score,
      hit_rate: Math.round(hitRate * 1000) / 1000,
      calibration_error: Math.round(calibrationError * 1000) / 1000,
      total,
      resolved,
      correct,
      streak,
      history,
    });
  } catch (err) {
    console.error("[score] error:", err);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

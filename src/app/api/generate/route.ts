import { NextRequest, NextResponse } from "next/server";

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

function assertCronSecret(req: NextRequest): boolean {
  const auth = req.headers.get("authorization") ?? "";
  const token = auth.startsWith("Bearer ") ? auth.slice(7) : "";
  return token === (process.env.CRON_SECRET ?? "");
}

// ---------------------------------------------------------------------------
// POST /api/generate
// ---------------------------------------------------------------------------

export async function POST(req: NextRequest) {
  try {
    if (!assertCronSecret(req)) {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      );
    }

    // TODO: Replace with actual AI generation pipeline.
    // This is a placeholder that returns a mock prediction.
    const mockPrediction = {
      asset: "BTC",
      prediction: "BTC will be above $110,000 by end of week",
      direction: "bullish",
      confidence: 0.72,
      market_snapshot: {
        price: 108450,
        volume_24h: 28_500_000_000,
        timestamp: new Date().toISOString(),
      },
      generated_at: new Date().toISOString(),
      note: "This is a mock prediction. Replace with real AI pipeline.",
    };

    return NextResponse.json(mockPrediction, { status: 201 });
  } catch (err) {
    console.error("[generate] error:", err);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

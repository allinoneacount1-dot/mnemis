import { NextRequest, NextResponse } from "next/server";
import { query } from "@/lib/db";
import { sealPrediction, canonicalise, sha256 } from "@/lib/solana";

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

function assertCronSecret(req: NextRequest): boolean {
  const auth = req.headers.get("authorization") ?? "";
  const token = auth.startsWith("Bearer ") ? auth.slice(7) : "";
  return token === (process.env.CRON_SECRET ?? "");
}

// ---------------------------------------------------------------------------
// POST /api/seal
// ---------------------------------------------------------------------------

export async function POST(req: NextRequest) {
  try {
    if (!assertCronSecret(req)) {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      );
    }

    const body = await req.json();
    const { asset, prediction, direction, confidence, market_snapshot } =
      body as {
        asset?: string;
        prediction?: string;
        direction?: string;
        confidence?: number;
        market_snapshot?: Record<string, unknown>;
      };

    // ---- Validation -------------------------------------------------------
    if (!asset || typeof asset !== "string") {
      return NextResponse.json(
        { error: "asset is required" },
        { status: 400 }
      );
    }
    if (!prediction || typeof prediction !== "string") {
      return NextResponse.json(
        { error: "prediction is required" },
        { status: 400 }
      );
    }
    if (!direction || typeof direction !== "string") {
      return NextResponse.json(
        { error: "direction is required" },
        { status: 400 }
      );
    }
    if (
      typeof confidence !== "number" ||
      confidence < 0 ||
      confidence > 1
    ) {
      return NextResponse.json(
        { error: "confidence must be a number between 0 and 1" },
        { status: 400 }
      );
    }

    // ---- Canonicalise & hash ----------------------------------------------
    const content = {
      asset,
      prediction,
      direction,
      confidence,
      market_snapshot: market_snapshot ?? null,
    };
    const canonical = canonicalise(content);
    const hash = sha256(canonical);

    // ---- Solana memo tx ---------------------------------------------------
    const { signature, sealed_at } = await sealPrediction(content);

    // ---- Persist to DB ----------------------------------------------------
    const rows = await query<{
      id: number;
      content_hash: string;
      tx_signature: string;
      sealed_at: string;
    }>`
      INSERT INTO antes (asset, prediction, direction, confidence, market_snapshot, content_hash, tx_signature, sealed_at)
      VALUES (${asset}, ${prediction}, ${direction}, ${confidence}, ${JSON.stringify(
      market_snapshot ?? null
    )}, ${hash}, ${signature}, ${sealed_at})
      RETURNING id, content_hash, tx_signature, sealed_at
    `;

    const ante = rows[0];

    return NextResponse.json(
      {
        hash: ante.content_hash,
        signature: ante.tx_signature,
        sealed_at: ante.sealed_at,
      },
      { status: 201 }
    );
  } catch (err) {
    console.error("[seal] error:", err);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

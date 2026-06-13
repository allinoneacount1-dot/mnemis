import { NextRequest, NextResponse } from "next/server";
import { query, Ante } from "@/lib/db";
import { verifyOnChain } from "@/lib/solana";

// ---------------------------------------------------------------------------
// POST /api/verify
// ---------------------------------------------------------------------------

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { id, signature: sigFromBody } = body as {
      id?: number;
      signature?: string;
    };

    if (!id && !sigFromBody) {
      return NextResponse.json(
        { error: "Provide either id or signature" },
        { status: 400 }
      );
    }

    // ---- Look up ante -----------------------------------------------------
    let ante: Ante | undefined;
    let signature = sigFromBody ?? "";

    if (id) {
      const rows = await query<Ante>`
        SELECT * FROM antes WHERE id = ${id}
      `;
      ante = rows[0];
      if (!ante) {
        return NextResponse.json(
          { error: `Ante #${id} not found` },
          { status: 404 }
        );
      }
      signature = ante.tx_signature;
    }

    if (!ante) {
      return NextResponse.json(
        { error: "Cannot verify without an ante record" },
        { status: 400 }
      );
    }

    const expectedHash = ante.content_hash;

    const result = await verifyOnChain(signature, expectedHash);

    return NextResponse.json({
      match: result.match,
      onChainHash: result.onChainHash,
      computedHash: result.computedHash,
      timestamp: result.timestamp,
      slot: result.slot,
      ante,
    });
  } catch (err) {
    console.error("[verify] error:", err);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

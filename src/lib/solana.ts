import { createHash } from "crypto";

// ---------------------------------------------------------------------------
// Environment
// ---------------------------------------------------------------------------

export const SEALER_PRIVATE_KEY = process.env.SEALER_PRIVATE_KEY ?? "";
export const SOLANA_RPC_URL =
  process.env.SOLANA_RPC_URL ?? "https://api.mainnet-beta.solana.com";

// ---------------------------------------------------------------------------
// Constants
// ---------------------------------------------------------------------------

export const MEMO_PROGRAM_ID =
  "MemoSq4gqABAXKb96qnH8TysNcWxMyWCqXgDLGmfcHr";

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

/**
 * SHA-256 hash of an arbitrary string, returned as a hex string.
 */
export function sha256(data: string): string {
  return createHash("sha256").update(data, "utf8").digest("hex");
}

/**
 * Canonicalise an object by sorting its keys recursively and serialising
 * with no extra whitespace.  This ensures the same logical content always
 * produces the same hash regardless of key insertion order.
 */
export function canonicalise(obj: unknown): string {
  return JSON.stringify(obj, (_, value) => {
    if (value && typeof value === "object" && !Array.isArray(value)) {
      return Object.keys(value)
        .sort()
        .reduce((sorted: Record<string, unknown>, key) => {
          sorted[key] = (value as Record<string, unknown>)[key];
          return sorted;
        }, {});
    }
    return value;
  });
}

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

export interface SealResult {
  hash: string;
  signature: string;
  sealed_at: string;
}

export interface VerifyResult {
  match: boolean;
  onChainHash: string;
  computedHash: string;
  timestamp: string;
  slot: number;
}

// ---------------------------------------------------------------------------
// Seal – write a memo transaction to Solana
// ---------------------------------------------------------------------------

export async function sealPrediction(
  content: object
): Promise<SealResult> {
  if (!SEALER_PRIVATE_KEY) {
    throw new Error("SEALER_PRIVATE_KEY is not configured");
  }

  const canonical = canonicalise(content);
  const hash = sha256(canonical);
  const sealed_at = new Date().toISOString();

  // Dynamic import so @solana/web3.js is never bundled into client code.
  const {
    Keypair,
    Connection,
    Transaction,
    PublicKey,
    sendAndConfirmTransaction,
  } = await import("@solana/web3.js");

  const secret = Uint8Array.from(
    SEALER_PRIVATE_KEY.split(",").map(Number)
  );
  const payer = Keypair.fromSecretKey(secret);
  const connection = new Connection(SOLANA_RPC_URL, "confirmed");

  const memoProgram = new PublicKey(MEMO_PROGRAM_ID);

  const transaction = new Transaction().add({
    programId: memoProgram,
    keys: [],
    data: Buffer.from(canonical, "utf8"),
  });

  const signature = await sendAndConfirmTransaction(
    connection,
    transaction,
    [payer]
  );

  return { hash, signature, sealed_at };
}

// ---------------------------------------------------------------------------
// Verify – read back an on-chain memo and compare hashes
// ---------------------------------------------------------------------------

export async function verifyOnChain(
  signature: string,
  expectedHash: string
): Promise<VerifyResult> {
  if (!SEALER_PRIVATE_KEY) {
    throw new Error("SEALER_PRIVATE_KEY is not configured");
  }

  const { Connection } = await import("@solana/web3.js");

  const connection = new Connection(SOLANA_RPC_URL, "confirmed");

  const tx = await connection.getParsedTransaction(signature, {
    maxSupportedTransactionVersion: 0,
  });

  if (!tx) {
    throw new Error(`Transaction ${signature} not found on-chain`);
  }

  // Extract the memo string from the transaction's log messages.
  const logs = tx.meta?.logMessages ?? [];
  const memoPrefix = "Program log: Memo (len ";
  let onChainContent = "";

  for (const log of logs) {
    if (log.startsWith(memoPrefix)) {
      // Format: 'Program log: Memo (len N): "content"'
      const start = log.indexOf('): "') + 4;
      const end = log.lastIndexOf('"');
      if (start > 3 && end > start) {
        onChainContent = log.slice(start, end);
      }
      break;
    }
  }

  // Fallback: try to find memo in instructions
  if (!onChainContent) {
    const instructions = tx.transaction.message.instructions;
    for (const ix of instructions) {
      if ("parsed" in ix && typeof ix.parsed === "string") {
        onChainContent = ix.parsed;
        break;
      }
    }
  }

  const onChainHash = sha256(onChainContent);
  const computedHash = expectedHash;
  const match = onChainHash === computedHash;

  const blockTime = tx.blockTime ?? 0;
  const timestamp = new Date(blockTime * 1000).toISOString();
  const slot = tx.slot ?? 0;

  return { match, onChainHash, computedHash, timestamp, slot };
}

import { sql } from "@vercel/postgres";

export interface Ante {
  id: number;
  asset: string;
  prediction: string;
  direction: string;
  confidence: number;
  market_snapshot: Record<string, unknown> | null;
  content_hash: string;
  tx_signature: string;
  sealed_at: string;
  resolve_at: string | null;
  outcome: string | null;
  resolved_at: string | null;
}

export interface MemoryScoreHistory {
  id: number;
  score: number;
  hit_rate: number;
  calibration_error: number;
  computed_at: string;
}

/**
 * Execute a parameterized SQL query against Vercel Postgres.
 * Use tagged template literals for safe parameter interpolation:
 *
 *   const rows = await query`SELECT * FROM antes WHERE id = ${id}`;
 */
export async function query<T = unknown>(
  strings: TemplateStringsArray,
  ...values: unknown[]
): Promise<T[]> {
  const result = await (sql as unknown as (strings: TemplateStringsArray, ...values: unknown[]) => Promise<{ rows: T[] }>)(strings, ...values);
  return result.rows;
}

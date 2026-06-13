"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import SectionLabel from "@/components/SectionLabel";
import BentoCard from "@/components/BentoCard";

interface Endpoint {
  method: "GET" | "POST";
  path: string;
  description: string;
  requestExample?: string;
  responseExample: string;
}

const ENDPOINTS: Endpoint[] = [
  {
    method: "GET",
    path: "/api/ledger",
    description: "Paginated query of all Antes in the ledger. Supports filtering by asset, direction, outcome, and date range.",
    responseExample: `{
  "data": [
    {
      "id": 1,
      "asset": "BTC",
      "prediction": "BTC will close above $67,000 by Friday 21:00 UTC",
      "direction": "long",
      "confidence": 72,
      "content_hash": "0x7f83b1657ff1fc53b92dc18148a1d65dfc2d4b1fa3d677284addd200126d9069",
      "tx_signature": "4xK7mK9NpQzR2vL8wTnYbHs3eF6dA1cJiUoP0gE5rVmWqXyZ7aBCDfGhJkLmNoP",
      "sealed_at": "2025-01-14T18:32:00Z",
      "resolve_at": "2025-01-17T21:00:00Z",
      "outcome": null,
      "resolved_at": null
    }
  ],
  "pagination": {
    "page": 1,
    "per_page": 20,
    "total": 142,
    "total_pages": 8
  }
}`,
  },
  {
    method: "GET",
    path: "/api/ante/:id",
    description: "Retrieve a single Ante by its unique ID. Returns full prediction content, on-chain metadata, and resolution status.",
    responseExample: `{
  "id": 1,
  "asset": "BTC",
  "prediction": "BTC will close above $67,000 by Friday 21:00 UTC",
  "direction": "long",
  "confidence": 72,
  "market_snapshot": {
    "price": 64231.50,
    "volume_24h": 28500000000,
    "source": "birdeye"
  },
  "content_hash": "0x7f83b1657ff1fc53b92dc18148a1d65dfc2d4b1fa3d677284addd200126d9069",
  "tx_signature": "4xK7mK9NpQzR2vL8wTnYbHs3eF6dA1cJiUoP0gE5rVmWqXyZ7aBCDfGhJkLmNoP",
  "sealed_at": "2025-01-14T18:32:00Z",
  "resolve_at": "2025-01-17T21:00:00Z",
  "outcome": null,
  "resolved_at": null
}`,
  },
  {
    method: "GET",
    path: "/api/score",
    description: "Returns the current Memory Score and historical score data. History includes the last 50 computed scores.",
    responseExample: `{
  "current": {
    "score": 73,
    "hit_rate": 0.68,
    "calibration_error": 0.07,
    "total_antes": 142,
    "current_streak": 5
  },
  "history": [
    { "score": 62, "computed_at": "2024-08-01T00:00:00Z" },
    { "score": 58, "computed_at": "2024-09-01T00:00:00Z" },
    { "score": 65, "computed_at": "2024-10-01T00:00:00Z" },
    { "score": 61, "computed_at": "2024-11-01T00:00:00Z" },
    { "score": 68, "computed_at": "2024-12-01T00:00:00Z" },
    { "score": 73, "computed_at": "2025-01-14T00:00:00Z" }
  ]
}`,
  },
  {
    method: "POST",
    path: "/api/verify",
    description: "Verify the cryptographic integrity of an Ante. Provide an Ante ID or transaction signature. Returns hash comparison and match status.",
    requestExample: `{
  "ante_id": 1
}`,
    responseExample: `{
  "verified": true,
  "ante_id": 1,
  "computed_hash": "0x7f83b1657ff1fc53b92dc18148a1d65dfc2d4b1fa3d677284addd200126d9069",
  "on_chain_hash": "0x7f83b1657ff1fc53b92dc18148a1d65dfc2d4b1fa3d677284addd200126d9069",
  "match": true,
  "tx_signature": "4xK7mK9NpQzR2vL8wTnYbHs3eF6dA1cJiUoP0gE5rVmWqXyZ7aBCDfGhJkLmNoP",
  "slot": 241847302,
  "timestamp": "2025-01-14T18:32:00Z"
}`,
  },
];

function MethodBadge({ method }: { method: "GET" | "POST" }) {
  return (
    <span
      className={`text-[10px] px-2 py-0.5 rounded font-bold tracking-wider ${
        method === "GET"
          ? "bg-success-calibrated/10 text-success-calibrated"
          : "bg-gold-verified/10 text-gold-verified"
      }`}
      style={{ fontFamily: "var(--font-jetbrains-mono)" }}
    >
      {method}
    </span>
  );
}

function EndpointCard({ endpoint, index }: { endpoint: Endpoint; index: number }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      <BentoCard className="overflow-visible">
        {/* Header */}
        <button
          onClick={() => setExpanded(!expanded)}
          className="w-full text-left cursor-pointer focus:outline-none"
        >
          <div className="flex items-center gap-3 mb-2">
            <MethodBadge method={endpoint.method} />
            <code
              className="text-sm text-text-primary"
              style={{ fontFamily: "var(--font-jetbrains-mono)" }}
            >
              {endpoint.path}
            </code>
            <motion.span
              className="ml-auto text-muted text-xs"
              animate={{ rotate: expanded ? 180 : 0 }}
              transition={{ duration: 0.2 }}
            >
              ▼
            </motion.span>
          </div>
          <p
            className="text-xs text-muted leading-relaxed"
            style={{ fontFamily: "var(--font-jetbrains-mono)" }}
          >
            {endpoint.description}
          </p>
        </button>

        {/* Expanded content */}
        <AnimatePresence>
          {expanded && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="overflow-hidden"
            >
              <div className="pt-6 mt-6 border-t border-border-hairline space-y-4">
                {/* Request example */}
                {endpoint.requestExample && (
                  <div>
                    <p
                      className="text-[10px] tracking-ultra-wide uppercase text-muted mb-2"
                      style={{ fontFamily: "var(--font-jetbrains-mono)" }}
                    >
                      REQUEST BODY
                    </p>
                    <pre
                      className="bg-bg-surface-2 rounded-lg p-4 text-[11px] text-text-primary/70 overflow-x-auto leading-relaxed"
                      style={{ fontFamily: "var(--font-jetbrains-mono)" }}
                    >
                      <code>{endpoint.requestExample}</code>
                    </pre>
                  </div>
                )}

                {/* Response example */}
                <div>
                  <p
                    className="text-[10px] tracking-ultra-wide uppercase text-muted mb-2"
                    style={{ fontFamily: "var(--font-jetbrains-mono)" }}
                  >
                    RESPONSE
                  </p>
                  <pre
                    className="bg-bg-surface-2 rounded-lg p-4 text-[11px] text-success-calibrated/70 overflow-x-auto leading-relaxed"
                    style={{ fontFamily: "var(--font-jetbrains-mono)" }}
                  >
                    <code>{endpoint.responseExample}</code>
                  </pre>
                </div>

                {/* Try it hint */}
                <div className="flex items-center gap-2">
                  <span className="text-[10px] text-muted" style={{ fontFamily: "var(--font-jetbrains-mono)" }}>
                    BASE URL:
                  </span>
                  <code
                    className="text-[11px] text-gold-verified"
                    style={{ fontFamily: "var(--font-jetbrains-mono)" }}
                  >
                    https://mnemis.io
                  </code>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </BentoCard>
    </motion.div>
  );
}

export default function DocsPage() {
  return (
    <div className="min-h-screen pb-24 lg:pb-0">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="mb-12"
      >
        <SectionLabel label="// DOCS" className="mb-4 block" />
        <h1
          className="text-5xl md:text-6xl font-display font-bold text-text-primary mb-3 tracking-tight"
          style={{ fontFamily: "var(--font-space-grotesk)" }}
        >
          PUBLIC API
        </h1>
        <p
          className="text-muted text-base max-w-2xl leading-relaxed"
          style={{ fontFamily: "var(--font-jetbrains-mono)" }}
        >
          MNEMIS provides a read-only public API for transparency. All data is derived from on-chain Solana records. No authentication required.
        </p>
      </motion.div>

      {/* Query parameters info */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="mb-8"
      >
        <BentoCard className="p-6">
          <h2
            className="text-sm font-display font-semibold text-text-primary mb-3"
            style={{ fontFamily: "var(--font-space-grotesk)" }}
          >
            Query Parameters
          </h2>
          <p
            className="text-xs text-muted mb-4"
            style={{ fontFamily: "var(--font-jetbrains-mono)" }}
          >
            The following parameters can be appended to GET endpoints:
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {[
              { param: "page", desc: "Page number (default: 1)" },
              { param: "per_page", desc: "Results per page (default: 20, max: 100)" },
              { param: "asset", desc: "Filter by asset ticker (e.g., BTC, ETH)" },
              { param: "direction", desc: "Filter by direction: long, short, neutral" },
              { param: "outcome", desc: "Filter by outcome: correct, incorrect, pending" },
              { param: "from", desc: "Start date (ISO 8601)" },
              { param: "to", desc: "End date (ISO 8601)" },
              { param: "sort", desc: "Sort field: sealed_at, confidence, resolved_at" },
            ].map(({ param, desc }) => (
              <div key={param} className="flex items-start gap-2">
                <code
                  className="text-[11px] text-gold-verified shrink-0"
                  style={{ fontFamily: "var(--font-jetbrains-mono)" }}
                >
                  {param}
                </code>
                <span className="text-[11px] text-muted" style={{ fontFamily: "var(--font-jetbrains-mono)" }}>
                  — {desc}
                </span>
              </div>
            ))}
          </div>
        </BentoCard>
      </motion.div>

      {/* Endpoints */}
      <div className="space-y-4">
        {ENDPOINTS.map((endpoint, index) => (
          <EndpointCard key={endpoint.path} endpoint={endpoint} index={index} />
        ))}
      </div>

      {/* Rate limiting note */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="mt-8 text-center"
      >
        <p
          className="text-xs text-muted/50"
          style={{ fontFamily: "var(--font-jetbrains-mono)" }}
        >
          Rate limit: 60 requests per minute. No API key required. All responses are cached for 30 seconds.
        </p>
      </motion.div>
    </div>
  );
}

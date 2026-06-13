"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import SectionLabel from "@/components/SectionLabel";
import AnteStamp from "@/components/AnteStamp";
import DecryptText from "@/components/DecryptText";

interface MockAnte {
  id: number;
  asset: string;
  prediction: string;
  direction: "LONG" | "SHORT" | "NEUTRAL";
  confidence: number;
  sealed_at: string;
  tx_signature: string;
  outcome: string | null;
}

const MOCK_ANTES: MockAnte[] = [
  {
    id: 1,
    asset: "BTC",
    prediction: "BTC will close above $67,000 by Friday 21:00 UTC",
    direction: "LONG",
    confidence: 72,
    sealed_at: "2025-01-14T18:32:00Z",
    tx_signature: "4xK7mK9NpQzR2vL8wTnYbHs3eF6dA1cJiUoP0gE5rVmWqXyZ7aBCDfGhJkLmNoP",
    outcome: null,
  },
  {
    id: 2,
    asset: "ETH",
    prediction: "ETH will test $2,450 support before end of week",
    direction: "SHORT",
    confidence: 58,
    sealed_at: "2025-01-14T15:11:00Z",
    tx_signature: "8vB3nM1QrStU5wXyZaCdEfGhJkLmNoPqRsTuVwXyZaBcDeFgHiJkLmNoPqR",
    outcome: "incorrect",
  },
  {
    id: 3,
    asset: "SOL",
    prediction: "SOL will flip $200 resistance to support this week",
    direction: "LONG",
    confidence: 81,
    sealed_at: "2025-01-14T12:05:00Z",
    tx_signature: "2cF9pL4MnOpQrStUvWxYzAbCdEfGhJkLmNoPqRsTuVwXyZaBcDeFgHiJk",
    outcome: "correct",
  },
  {
    id: 4,
    asset: "BNB",
    prediction: "BNB will range-bound between $580-$620 for 48h",
    direction: "NEUTRAL",
    confidence: 45,
    sealed_at: "2025-01-13T22:47:00Z",
    tx_signature: "6dH2qN7OrStUvWxYzAbCdEfGhJkLmNoPqRsTuVwXyZaBcDeFgHiJkLmN",
    outcome: null,
  },
  {
    id: 5,
    asset: "WIF",
    prediction: "WIF will rally 30%+ from current levels within 72h",
    direction: "LONG",
    confidence: 91,
    sealed_at: "2025-01-14T09:23:00Z",
    tx_signature: "1aE5rM3PqRsTuVwXyZaBcDeFgHiJkLmNoPqRsTuVwXyZaBcDeFgHiJkLm",
    outcome: null,
  },
];

type FilterType = "ALL" | "LONG" | "SHORT" | "RESOLVED" | "PENDING";

const FILTERS: FilterType[] = ["ALL", "LONG", "SHORT", "RESOLVED", "PENDING"];

function formatTimestamp(iso: string): string {
  const d = new Date(iso);
  return d.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function getDirectionColor(direction: string) {
  if (direction === "LONG") return { bg: "#4ADE8015", text: "#4ADE80" };
  if (direction === "SHORT") return { bg: "#FF3D7E15", text: "#FF3D7E" };
  return { bg: "#E8B85415", text: "#E8B854" };
}

function getConfidenceColor(confidence: number) {
  if (confidence >= 70) return "linear-gradient(90deg, #4ADE80, #E8B854)";
  if (confidence >= 40) return "linear-gradient(90deg, #E8B854, #FF3D7E)";
  return "#FF3D7E";
}

function getConfidenceTextColor(confidence: number) {
  if (confidence >= 70) return "#4ADE80";
  if (confidence >= 40) return "#E8B854";
  return "#FF3D7E";
}

function AnteCard({ ante, index }: { ante: MockAnte; index: number }) {
  const dirColor = getDirectionColor(ante.direction);
  const confColor = getConfidenceColor(ante.confidence);
  const confTextColor = getConfidenceTextColor(ante.confidence);

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
      className="group bg-bg-surface border border-border-hairline rounded-lg p-6 hover:border-gold-verified/30 transition-all duration-500 relative overflow-hidden"
    >
      {/* Subtle gold gradient overlay on hover */}
      <div className="absolute inset-0 bg-gradient-to-br from-gold-verified/[0.02] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

      <div className="relative z-10">
        {/* Top row: Asset + Direction + Timestamp */}
        <div className="flex items-center gap-3 mb-4">
          <span
            className="text-lg font-display font-bold text-text-primary"
            style={{ fontFamily: "var(--font-space-grotesk)" }}
          >
            {ante.asset}
          </span>
          <span
            className="text-[10px] px-2 py-0.5 rounded tracking-ultra-wide uppercase"
            style={{
              backgroundColor: dirColor.bg,
              color: dirColor.text,
              fontFamily: "var(--font-jetbrains-mono)",
            }}
          >
            {ante.direction}
          </span>
          <span
            className="text-xs text-muted ml-auto"
            style={{ fontFamily: "var(--font-jetbrains-mono)" }}
          >
            {formatTimestamp(ante.sealed_at)}
          </span>
        </div>

        {/* Prediction text */}
        <div className="mb-4">
          <DecryptText
            text={ante.prediction}
            className="text-sm text-text-primary leading-relaxed"
            delay={index * 100}
          />
        </div>

        {/* Confidence row */}
        <div className="flex items-center gap-3 mb-4">
          <div className="flex-1 h-1.5 rounded-full bg-bg-surface-2 overflow-hidden">
            <motion.div
              className="h-full rounded-full"
              style={{ background: confColor }}
              initial={{ width: 0 }}
              animate={{ width: `${ante.confidence}%` }}
              transition={{ duration: 0.8, delay: 0.3 + index * 0.1, ease: "easeOut" as const }}
            />
          </div>
          <span
            className="text-sm font-bold tabular-nums"
            style={{ color: confTextColor, fontFamily: "var(--font-jetbrains-mono)" }}
          >
            {ante.confidence}%
          </span>
        </div>

        {/* Bottom row: Stamp + Solscan */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <AnteStamp hash={ante.tx_signature} size={64} />
            <a
              href={`https://solscan.io/tx/${ante.tx_signature}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[10px] tracking-ultra-wide uppercase text-muted hover:text-gold-verified transition-colors duration-300"
              style={{ fontFamily: "var(--font-jetbrains-mono)" }}
            >
              VIEW ON SOLSCAN →
            </a>
          </div>

          {/* Outcome badge */}
          {ante.outcome !== null ? (
            <span
              className="text-[10px] px-2 py-1 rounded tracking-ultra-wide uppercase"
              style={{
                backgroundColor: ante.outcome === "correct" ? "#4ADE8015" : "#FF3D7E15",
                color: ante.outcome === "correct" ? "#4ADE80" : "#FF3D7E",
                fontFamily: "var(--font-jetbrains-mono)",
              }}
            >
              {ante.outcome === "correct" ? "RESOLVED: CORRECT" : "RESOLVED: INCORRECT"}
            </span>
          ) : (
            <span
              className="text-[10px] px-2 py-1 rounded tracking-ultra-wide uppercase"
              style={{
                backgroundColor: "#E8B85415",
                color: "#E8B854",
                fontFamily: "var(--font-jetbrains-mono)",
              }}
            >
              PENDING
            </span>
          )}
        </div>
      </div>
    </motion.div>
  );
}

export default function FeedPage() {
  const [activeFilter, setActiveFilter] = useState<FilterType>("ALL");

  const filteredAntes = MOCK_ANTES.filter((ante) => {
    if (activeFilter === "ALL") return true;
    if (activeFilter === "LONG") return ante.direction === "LONG";
    if (activeFilter === "SHORT") return ante.direction === "SHORT";
    if (activeFilter === "RESOLVED") return ante.outcome !== null;
    if (activeFilter === "PENDING") return ante.outcome === null;
    return true;
  });

  return (
    <div className="min-h-screen pb-24 lg:pb-0">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="mb-12"
      >
        <SectionLabel label="// LIVE FEED" className="mb-4 block" />
        <h1
          className="text-5xl md:text-6xl font-display font-bold text-text-primary mb-3 tracking-tight"
          style={{ fontFamily: "var(--font-space-grotesk)" }}
        >
          INTELLIGENCE STREAM
        </h1>
        <p
          className="text-muted text-base"
          style={{ fontFamily: "var(--font-jetbrains-mono)" }}
        >
          New Antes sealed on Solana. Real-time. Uneditable.
        </p>
      </motion.div>

      {/* Live indicator */}
      <motion.div
        initial={{ opacity: 0, x: -10 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.4, delay: 0.3 }}
        className="flex items-center gap-2 mb-8"
      >
        <span className="relative flex h-2.5 w-2.5">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-success-calibrated opacity-75" />
          <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-success-calibrated" />
        </span>
        <span
          className="text-xs tracking-ultra-wide uppercase text-success-calibrated"
          style={{ fontFamily: "var(--font-jetbrains-mono)" }}
        >
          LIVE
        </span>
      </motion.div>

      {/* Filter chips */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.4 }}
        className="flex flex-wrap gap-2 mb-8"
      >
        {FILTERS.map((filter) => (
          <button
            key={filter}
            onClick={() => setActiveFilter(filter)}
            className="px-4 py-2 text-[11px] tracking-ultra-wide uppercase rounded-md border transition-all duration-300 cursor-pointer"
            style={{
              fontFamily: "var(--font-jetbrains-mono)",
              backgroundColor: activeFilter === filter ? "#E8B85415" : "transparent",
              borderColor: activeFilter === filter ? "#E8B854" : "#23232F",
              color: activeFilter === filter ? "#E8B854" : "#8A8A9E",
            }}
          >
            {filter}
          </button>
        ))}
      </motion.div>

      {/* Feed cards */}
      <div className="flex flex-col gap-4">
        <AnimatePresence mode="popLayout">
          {filteredAntes.map((ante, index) => (
            <AnteCard key={ante.id} ante={ante} index={index} />
          ))}
        </AnimatePresence>
      </div>

      {filteredAntes.length === 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-16"
        >
          <p className="text-muted" style={{ fontFamily: "var(--font-jetbrains-mono)" }}>
            No Antes match this filter.
          </p>
        </motion.div>
      )}
    </div>
  );
}

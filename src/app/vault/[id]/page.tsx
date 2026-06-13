"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import SectionLabel from "@/components/SectionLabel";
import AnteStamp from "@/components/AnteStamp";
import DecryptText from "@/components/DecryptText";
import Button from "@/components/ui/Button";

// Mock ante data
const MOCK_ANTE = {
  id: 1,
  asset: "BTC",
  prediction: "BTC will close above $67,000 by Friday 21:00 UTC",
  direction: "LONG",
  confidence: 72,
  sealed_at: "2025-01-14T18:32:00Z",
  resolve_at: "2025-01-17T21:00:00Z",
  tx_signature: "4xK7mK9NpQzR2vL8wTnYbHs3eF6dA1cJiUoP0gE5rVmWqXyZ7aBCDfGhJkLmNoP",
  content_hash: "0x7f83b1657ff1fc53b92dc18148a1d65dfc2d4b1fa3d677284addd200126d9069",
  slot: 241847302,
  outcome: null as string | null,
  resolved_at: null as string | null,
  actual_price_movement: null as string | null,
  score_contribution: null as string | null,
};

function formatTimestamp(iso: string): string {
  const d = new Date(iso);
  return d.toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    timeZoneName: "short",
  });
}

function CountdownTimer({ targetDate }: { targetDate: string }) {
  const [timeLeft, setTimeLeft] = useState("");

  useEffect(() => {
    const update = () => {
      const now = new Date().getTime();
      const target = new Date(targetDate).getTime();
      const diff = target - now;

      if (diff <= 0) {
        setTimeLeft("RESOLVED");
        return;
      }

      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((diff % (1000 * 60)) / 1000);

      setTimeLeft(
        `${String(days).padStart(2, "0")}:${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`
      );
    };

    update();
    const interval = setInterval(update, 1000);
    return () => clearInterval(interval);
  }, [targetDate]);

  return (
    <span
      className="text-2xl font-bold tracking-wider text-gold-verified"
      style={{ fontFamily: "var(--font-jetbrains-mono)" }}
    >
      {timeLeft}
    </span>
  );
}

export default function VaultDetailPage({ params }: { params: { id: string } }) {
  const [copied, setCopied] = useState(false);
  const ante = MOCK_ANTE;

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const isResolved = ante.outcome !== null;
  const isPending = ante.outcome === null;

  return (
    <div className="min-h-screen pb-24 lg:pb-0">
      {/* Back link */}
      <motion.div
        initial={{ opacity: 0, x: -10 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.4 }}
        className="mb-8"
      >
        <Link
          href="/feed"
          className="text-xs tracking-ultra-wide uppercase text-muted hover:text-gold-verified transition-colors"
          style={{ fontFamily: "var(--font-jetbrains-mono)" }}
        >
          ← BACK TO FEED
        </Link>
      </motion.div>

      {/* AnteStamp hero */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6 }}
        className="flex justify-center mb-8"
      >
        <div className="bg-bg-surface border border-border-hairline rounded-lg p-6">
          <AnteStamp hash={ante.content_hash} size={200} />
        </div>
      </motion.div>

      {/* Ante ID + Asset */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.2 }}
        className="text-center mb-8"
      >
        <SectionLabel label={`// ANTE #${params.id}`} className="mb-2 block" />
        <div className="flex items-center justify-center gap-3">
          <h1
            className="text-4xl md:text-5xl font-display font-bold text-text-primary"
            style={{ fontFamily: "var(--font-space-grotesk)" }}
          >
            {ante.asset}
          </h1>
          <span
            className="text-xs px-2 py-0.5 rounded tracking-ultra-wide uppercase"
            style={{
              backgroundColor: ante.direction === "LONG" ? "#4ADE8015" : "#FF3D7E15",
              color: ante.direction === "LONG" ? "#4ADE80" : "#FF3D7E",
              fontFamily: "var(--font-jetbrains-mono)",
            }}
          >
            {ante.direction}
          </span>
        </div>
      </motion.div>

      {/* Prediction */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
        className="bg-bg-surface border border-border-hairline rounded-lg p-8 mb-6"
      >
        <p
          className="text-[10px] tracking-ultra-wide uppercase text-muted mb-4"
          style={{ fontFamily: "var(--font-jetbrains-mono)" }}
        >
          PREDICTION
        </p>
        <DecryptText
          text={ante.prediction}
          className="text-xl md:text-2xl text-text-primary leading-relaxed"
          delay={200}
        />

        {/* Confidence bar */}
        <div className="mt-6 flex items-center gap-3">
          <div className="flex-1 h-2 rounded-full bg-bg-surface-2 overflow-hidden">
            <motion.div
              className="h-full rounded-full"
              style={{
                background:
                  ante.confidence >= 70
                    ? "linear-gradient(90deg, #4ADE80, #E8B854)"
                    : ante.confidence >= 40
                      ? "linear-gradient(90deg, #E8B854, #FF3D7E)"
                      : "#FF3D7E",
              }}
              initial={{ width: 0 }}
              animate={{ width: `${ante.confidence}%` }}
              transition={{ duration: 1, delay: 0.5, ease: "easeOut" as const }}
            />
          </div>
          <span
            className="text-lg font-bold tabular-nums"
            style={{
              fontFamily: "var(--font-space-grotesk)",
              color: ante.confidence >= 70 ? "#4ADE80" : ante.confidence >= 40 ? "#E8B854" : "#FF3D7E",
            }}
          >
            {ante.confidence}%
          </span>
        </div>
      </motion.div>

      {/* On-chain details */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.4 }}
        className="bg-bg-surface border border-border-hairline rounded-lg p-6 mb-6"
      >
        <p
          className="text-[10px] tracking-ultra-wide uppercase text-muted mb-4"
          style={{ fontFamily: "var(--font-jetbrains-mono)" }}
        >
          ON-CHAIN DETAILS
        </p>

        <div className="space-y-4">
          {/* Hash */}
          <div>
            <p className="text-[10px] text-muted mb-1" style={{ fontFamily: "var(--font-jetbrains-mono)" }}>
              CONTENT HASH
            </p>
            <p
              className="text-xs text-gold-verified break-all"
              style={{ fontFamily: "var(--font-jetbrains-mono)" }}
            >
              {ante.content_hash}
            </p>
          </div>

          {/* TX Signature */}
          <div>
            <div className="flex items-center justify-between">
              <p className="text-[10px] text-muted mb-1" style={{ fontFamily: "var(--font-jetbrains-mono)" }}>
                TX SIGNATURE
              </p>
              <button
                onClick={() => handleCopy(ante.tx_signature)}
                className="text-[10px] text-muted hover:text-gold-verified transition-colors cursor-pointer"
                style={{ fontFamily: "var(--font-jetbrains-mono)" }}
              >
                {copied ? "COPIED ✓" : "COPY"}
              </button>
            </div>
            <p
              className="text-xs text-text-primary/70 break-all"
              style={{ fontFamily: "var(--font-jetbrains-mono)" }}
            >
              {ante.tx_signature}
            </p>
          </div>

          {/* Slot + Timestamp */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-[10px] text-muted mb-1" style={{ fontFamily: "var(--font-jetbrains-mono)" }}>
                SLOT
              </p>
              <p className="text-sm text-text-primary" style={{ fontFamily: "var(--font-jetbrains-mono)" }}>
                {ante.slot.toLocaleString()}
              </p>
            </div>
            <div>
              <p className="text-[10px] text-muted mb-1" style={{ fontFamily: "var(--font-jetbrains-mono)" }}>
                SEALED AT
              </p>
              <p className="text-sm text-text-primary" style={{ fontFamily: "var(--font-jetbrains-mono)" }}>
                {formatTimestamp(ante.sealed_at)}
              </p>
            </div>
          </div>

          {/* Solscan link */}
          <a
            href={`https://solscan.io/tx/${ante.tx_signature}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block text-xs tracking-ultra-wide uppercase text-gold-verified hover:text-gold-verified/80 transition-colors"
            style={{ fontFamily: "var(--font-jetbrains-mono)" }}
          >
            VIEW ON SOLSCAN →
          </a>
        </div>
      </motion.div>

      {/* Outcome resolution panel */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.5 }}
        className={`rounded-lg p-6 mb-6 border ${
          isPending
            ? "bg-bg-surface border-gold-verified/20"
            : ante.outcome === "correct"
              ? "bg-success-calibrated/5 border-success-calibrated/30"
              : "bg-pink-live/5 border-pink-live/30"
        }`}
      >
        <p
          className="text-[10px] tracking-ultra-wide uppercase text-muted mb-4"
          style={{ fontFamily: "var(--font-jetbrains-mono)" }}
        >
          OUTCOME RESOLUTION
        </p>

        {isPending && (
          <div className="text-center py-4">
            <p
              className="text-xs tracking-ultra-wide uppercase text-gold-verified mb-3"
              style={{ fontFamily: "var(--font-jetbrains-mono)" }}
            >
              RESOLVING IN
            </p>
            <CountdownTimer targetDate={ante.resolve_at || "2025-01-17T21:00:00Z"} />
            <p className="text-[10px] text-muted mt-3" style={{ fontFamily: "var(--font-jetbrains-mono)" }}>
              RESOLUTION TIME: {formatTimestamp(ante.resolve_at || "2025-01-17T21:00:00Z")}
            </p>
          </div>
        )}

        {isResolved && ante.outcome === "correct" && (
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-success-calibrated/10 border border-success-calibrated/30 flex items-center justify-center">
                <span className="text-success-calibrated text-lg">✓</span>
              </div>
              <div>
                <p className="text-lg font-bold text-success-calibrated" style={{ fontFamily: "var(--font-space-grotesk)" }}>
                  CORRECT
                </p>
                <p className="text-xs text-muted" style={{ fontFamily: "var(--font-jetbrains-mono)" }}>
                  Prediction resolved in favor of MNEMIS
                </p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-[10px] text-muted mb-1" style={{ fontFamily: "var(--font-jetbrains-mono)" }}>
                  PRICE MOVEMENT
                </p>
                <p className="text-sm text-success-calibrated" style={{ fontFamily: "var(--font-jetbrains-mono)" }}>
                  +4.2% (above $67,000)
                </p>
              </div>
              <div>
                <p className="text-[10px] text-muted mb-1" style={{ fontFamily: "var(--font-jetbrains-mono)" }}>
                  SCORE CONTRIBUTION
                </p>
                <p className="text-sm text-gold-verified" style={{ fontFamily: "var(--font-jetbrains-mono)" }}>
                  +1.3 Memory Score
                </p>
              </div>
            </div>
          </div>
        )}

        {isResolved && ante.outcome !== "correct" && (
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-pink-live/10 border border-pink-live/30 flex items-center justify-center">
                <span className="text-pink-live text-lg">✗</span>
              </div>
              <div>
                <p className="text-lg font-bold text-pink-live" style={{ fontFamily: "var(--font-space-grotesk)" }}>
                  INCORRECT
                </p>
                <p className="text-xs text-muted" style={{ fontFamily: "var(--font-jetbrains-mono)" }}>
                  Prediction resolved against MNEMIS
                </p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-[10px] text-muted mb-1" style={{ fontFamily: "var(--font-jetbrains-mono)" }}>
                  PRICE MOVEMENT
                </p>
                <p className="text-sm text-pink-live" style={{ fontFamily: "var(--font-jetbrains-mono)" }}>
                  -2.1% (below target)
                </p>
              </div>
              <div>
                <p className="text-[10px] text-muted mb-1" style={{ fontFamily: "var(--font-jetbrains-mono)" }}>
                  SCORE CONTRIBUTION
                </p>
                <p className="text-sm text-pink-live" style={{ fontFamily: "var(--font-jetbrains-mono)" }}>
                  -0.8 Memory Score
                </p>
              </div>
            </div>
          </div>
        )}
      </motion.div>

      {/* Verify button */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.6 }}
        className="flex justify-center"
      >
        <Link href={`/verify?id=${params.id}`}>
          <Button variant="secondary" size="lg">
            VERIFY THIS ANTE
          </Button>
        </Link>
      </motion.div>
    </div>
  );
}

"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import SectionLabel from "@/components/SectionLabel";
import BentoCard from "@/components/BentoCard";

function ManifestoSection({
  id,
  title,
  children,
  delay = 0,
}: {
  id: string;
  title: string;
  children: React.ReactNode;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
      id={id}
      className="scroll-mt-8"
    >
      <BentoCard className="p-8">
        <h2
          className="text-2xl md:text-3xl font-display font-bold text-gold-verified mb-6"
          style={{ fontFamily: "var(--font-space-grotesk)" }}
        >
          {title}
        </h2>
        {children}
      </BentoCard>
    </motion.div>
  );
}

function FlowDiagram() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  const steps = [
    { label: "PREDICTION", sub: "MNEMIS generates a market prediction", color: "#ECECF2" },
    { label: "HASH", sub: "SHA-256(content + metadata + nonce)", color: "#E8B854" },
    { label: "MEMO", sub: "Hash written via Solana Memo Program", color: "#FF3D7E" },
    { label: "TIMESTAMP", sub: "Block timestamp seals the commitment", color: "#4ADE80" },
    { label: "VERIFICATION", sub: "Anyone can recompute and compare", color: "#ECECF2" },
  ];

  return (
    <div ref={ref} className="my-8">
      {/* Desktop: horizontal flow */}
      <div className="hidden md:flex items-start justify-between gap-2">
        {steps.map((step, i) => (
          <motion.div
            key={step.label}
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: i * 0.15 }}
            className="flex-1 text-center relative"
          >
            {/* Connector line */}
            {i < steps.length - 1 && (
              <div className="absolute top-5 left-[60%] w-[80%] h-px">
                <motion.div
                  className="h-full"
                  style={{ background: `linear-gradient(90deg, ${step.color}, ${steps[i + 1].color})` }}
                  initial={{ scaleX: 0 }}
                  animate={isInView ? { scaleX: 1 } : {}}
                  transition={{ duration: 0.5, delay: 0.3 + i * 0.15 }}
                />
              </div>
            )}
            <div
              className="w-10 h-10 rounded-full border-2 mx-auto mb-3 flex items-center justify-center"
              style={{ borderColor: step.color, backgroundColor: `${step.color}10` }}
            >
              <span className="text-xs font-bold" style={{ color: step.color, fontFamily: "var(--font-jetbrains-mono)" }}>
                {String(i + 1).padStart(2, "0")}
              </span>
            </div>
            <p
              className="text-xs tracking-ultra-wide uppercase font-bold mb-1"
              style={{ color: step.color, fontFamily: "var(--font-jetbrains-mono)" }}
            >
              {step.label}
            </p>
            <p className="text-[10px] text-muted leading-relaxed" style={{ fontFamily: "var(--font-jetbrains-mono)" }}>
              {step.sub}
            </p>
          </motion.div>
        ))}
      </div>

      {/* Mobile: vertical flow */}
      <div className="md:hidden flex flex-col gap-4">
        {steps.map((step, i) => (
          <motion.div
            key={step.label}
            initial={{ opacity: 0, x: -20 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="flex items-start gap-4"
          >
            <div className="flex flex-col items-center">
              <div
                className="w-10 h-10 rounded-full border-2 flex items-center justify-center shrink-0"
                style={{ borderColor: step.color, backgroundColor: `${step.color}10` }}
              >
                <span className="text-xs font-bold" style={{ color: step.color, fontFamily: "var(--font-jetbrains-mono)" }}>
                  {String(i + 1).padStart(2, "0")}
                </span>
              </div>
              {i < steps.length - 1 && (
                <div className="w-px h-8 bg-border-hairline mt-1" />
              )}
            </div>
            <div>
              <p
                className="text-xs tracking-ultra-wide uppercase font-bold mb-0.5"
                style={{ color: step.color, fontFamily: "var(--font-jetbrains-mono)" }}
              >
                {step.label}
              </p>
              <p className="text-[11px] text-muted" style={{ fontFamily: "var(--font-jetbrains-mono)" }}>
                {step.sub}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

export default function ProtocolPage() {
  return (
    <div className="min-h-screen pb-24 lg:pb-0">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="mb-12"
      >
        <SectionLabel label="// THE PROTOCOL" className="mb-4 block" />
        <h1
          className="text-5xl md:text-6xl font-display font-bold text-text-primary mb-3 tracking-tight"
          style={{ fontFamily: "var(--font-space-grotesk)" }}
        >
          HOW MNEMIS WORKS
        </h1>
        <p
          className="text-muted text-base max-w-2xl leading-relaxed"
          style={{ fontFamily: "var(--font-jetbrains-mono)" }}
        >
          A memory infrastructure where every commitment is permanent, every claim is sealed, and every outcome is immutable.
        </p>
      </motion.div>

      {/* Sections */}
      <div className="flex flex-col gap-8">
        {/* THE PROBLEM */}
        <ManifestoSection id="problem" title="THE PROBLEM" delay={0.1}>
          <div className="space-y-4">
            <p className="text-sm text-text-primary/80 leading-relaxed" style={{ fontFamily: "var(--font-jetbrains-mono)" }}>
              Alpha calls are editable. Screenshots can be fabricated after the fact. A trader claims they predicted a move — but the evidence is mutable, the timestamp unverifiable, the context cherry-picked.
            </p>
            <p className="text-sm text-text-primary/80 leading-relaxed" style={{ fontFamily: "var(--font-jetbrains-mono)" }}>
              This is not a reputation problem. It is a <span className="text-gold-verified">cryptographic</span> problem. Without an immutable commitment sealed <em>before</em> the outcome, every claim is retroactive fiction.
            </p>
            <div className="bg-bg-surface-2 rounded-lg p-4 border-l-2 border-pink-live/50">
              <p className="text-xs text-muted leading-relaxed" style={{ fontFamily: "var(--font-jetbrains-mono)" }}>
                &quot;In a world where any screenshot can be edited and any timestamp can be faked, the only trustless proof is a hash committed to an immutable ledger before the event occurs.&quot;
              </p>
            </div>
          </div>
        </ManifestoSection>

        {/* THE MECHANISM */}
        <ManifestoSection id="mechanism" title="THE MECHANISM" delay={0.1}>
          <div className="space-y-4">
            <p className="text-sm text-text-primary/80 leading-relaxed" style={{ fontFamily: "var(--font-jetbrains-mono)" }}>
              MNEMIS seals predictions using a cryptographic pipeline. The prediction text, market snapshot, and a nonce are hashed with SHA-256. This hash is written to the Solana blockchain via the Memo Program — a primitive that attaches arbitrary data to transactions.
            </p>

            <FlowDiagram />

            <p className="text-sm text-text-primary/80 leading-relaxed" style={{ fontFamily: "var(--font-jetbrains-mono)" }}>
              The block timestamp provides an tamper-proof sealing time. Anyone can later recompute the hash from the original content and compare it against the on-chain record. If they match, the prediction has not been altered. If they don&apos;t, the claim is invalid.
            </p>
          </div>
        </ManifestoSection>

        {/* WHY MEMO PROGRAM */}
        <ManifestoSection id="memo" title="WHY MEMO PROGRAM" delay={0.1}>
          <div className="space-y-4">
            <p className="text-sm text-text-primary/80 leading-relaxed" style={{ fontFamily: "var(--font-jetbrains-mono)" }}>
              MNEMIS uses the Solana Memo Program — not a custom smart contract. This is a deliberate architectural choice with critical implications:
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 my-4">
              <div className="bg-bg-surface-2 rounded-lg p-4">
                <div className="w-8 h-8 rounded-full bg-success-calibrated/10 border border-success-calibrated/30 flex items-center justify-center mb-3">
                  <span className="text-success-calibrated text-sm">✓</span>
                </div>
                <p className="text-xs tracking-ultra-wide uppercase text-success-calibrated font-bold mb-2" style={{ fontFamily: "var(--font-jetbrains-mono)" }}>
                  NO CUSTODY RISK
                </p>
                <p className="text-[11px] text-muted leading-relaxed" style={{ fontFamily: "var(--font-jetbrains-mono)" }}>
                  No funds pass through MNEMIS contracts. The system writes hashes — nothing more. There is nothing to hack, nothing to drain.
                </p>
              </div>

              <div className="bg-bg-surface-2 rounded-lg p-4">
                <div className="w-8 h-8 rounded-full bg-gold-verified/10 border border-gold-verified/30 flex items-center justify-center mb-3">
                  <span className="text-gold-verified text-sm">✓</span>
                </div>
                <p className="text-xs tracking-ultra-wide uppercase text-gold-verified font-bold mb-2" style={{ fontFamily: "var(--font-jetbrains-mono)" }}>
                  AUDITED PRIMITIVE
                </p>
                <p className="text-[11px] text-muted leading-relaxed" style={{ fontFamily: "var(--font-jetbrains-mono)" }}>
                  The Memo Program is a core Solana runtime primitive, not a third-party contract. Battle-tested across millions of transactions.
                </p>
              </div>

              <div className="bg-bg-surface-2 rounded-lg p-4">
                <div className="w-8 h-8 rounded-full bg-pink-live/10 border border-pink-live/30 flex items-center justify-center mb-3">
                  <span className="text-pink-live text-sm">✓</span>
                </div>
                <p className="text-xs tracking-ultra-wide uppercase text-pink-live font-bold mb-2" style={{ fontFamily: "var(--font-jetbrains-mono)" }}>
                  IMMUTABLE STORAGE
                </p>
                <p className="text-[11px] text-muted leading-relaxed" style={{ fontFamily: "var(--font-jetbrains-mono)" }}>
                  Once written to a Solana block, the memo is permanent. It cannot be modified, deleted, or censored by any party.
                </p>
              </div>
            </div>
          </div>
        </ManifestoSection>

        {/* READING THE CALIBRATION CHART */}
        <ManifestoSection id="calibration" title="READING THE CALIBRATION CHART" delay={0.1}>
          <div className="space-y-4">
            <p className="text-sm text-text-primary/80 leading-relaxed" style={{ fontFamily: "var(--font-jetbrains-mono)" }}>
              The Calibration Chart on the Ledger page plots every resolved Ante as a point. The X-axis is MNEMIS&apos;s stated confidence. The Y-axis is the actual accuracy rate within that confidence band.
            </p>

            <div className="bg-bg-surface-2 rounded-lg p-6 my-4">
              <div className="flex items-start gap-6">
                {/* Mini chart illustration */}
                <div className="shrink-0 w-32 h-32 relative">
                  <svg viewBox="0 0 100 100" className="w-full h-full">
                    {/* Grid */}
                    <line x1="10" y1="10" x2="10" y2="90" stroke="#23232F" strokeWidth="0.5" />
                    <line x1="10" y1="90" x2="90" y2="90" stroke="#23232F" strokeWidth="0.5" />
                    {/* Diagonal */}
                    <line x1="10" y1="90" x2="90" y2="10" stroke="#E8B854" strokeWidth="1" strokeDasharray="3 2" opacity="0.5" />
                    {/* Points around diagonal */}
                    <circle cx="20" cy="22" r="2" fill="#4ADE80" opacity="0.8" />
                    <circle cx="30" cy="28" r="2" fill="#4ADE80" opacity="0.8" />
                    <circle cx="40" cy="35" r="2" fill="#FF3D7E" opacity="0.8" />
                    <circle cx="50" cy="48" r="2" fill="#4ADE80" opacity="0.8" />
                    <circle cx="60" cy="62" r="2" fill="#4ADE80" opacity="0.8" />
                    <circle cx="70" cy="68" r="2" fill="#FF3D7E" opacity="0.8" />
                    <circle cx="80" cy="78" r="2" fill="#4ADE80" opacity="0.8" />
                  </svg>
                </div>

                <div className="space-y-3">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="w-2 h-1.5 rounded-full bg-gold-verified" />
                      <p className="text-[10px] tracking-ultra-wide uppercase text-gold-verified" style={{ fontFamily: "var(--font-jetbrains-mono)" }}>
                        DIAGONAL LINE
                      </p>
                    </div>
                    <p className="text-[11px] text-muted" style={{ fontFamily: "var(--font-jetbrains-mono)" }}>
                      Perfect calibration — stated confidence equals actual accuracy.
                    </p>
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="w-2 h-2 rounded-full bg-success-calibrated" />
                      <p className="text-[10px] tracking-ultra-wide uppercase text-success-calibrated" style={{ fontFamily: "var(--font-jetbrains-mono)" }}>
                        GREEN POINTS
                      </p>
                    </div>
                    <p className="text-[11px] text-muted" style={{ fontFamily: "var(--font-jetbrains-mono)" }}>
                      Predictions that resolved correctly.
                    </p>
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="w-2 h-2 rounded-full bg-pink-live" />
                      <p className="text-[10px] tracking-ultra-wide uppercase text-pink-live" style={{ fontFamily: "var(--font-jetbrains-mono)" }}>
                        PINK POINTS
                      </p>
                    </div>
                    <p className="text-[11px] text-muted" style={{ fontFamily: "var(--font-jetbrains-mono)" }}>
                      Predictions that resolved incorrectly.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <p className="text-sm text-text-primary/80 leading-relaxed" style={{ fontFamily: "var(--font-jetbrains-mono)" }}>
              Points clustering near the diagonal indicate accurate self-assessment. Points above the diagonal mean MNEMIS was <em>underconfident</em> (right more often than stated). Points below mean <em>overconfident</em>. The Memory Score quantifies this relationship into a single index.
            </p>
          </div>
        </ManifestoSection>
      </div>
    </div>
  );
}

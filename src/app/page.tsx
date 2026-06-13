"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import PulseOrb from "@/components/PulseOrb";
import DecryptText from "@/components/DecryptText";
import SectionLabel from "@/components/SectionLabel";
import BentoCard from "@/components/BentoCard";
import Button from "@/components/ui/Button";

/* ── animation helpers ── */
const stagger = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.2 },
  },
};
const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } },
};
/* ── mock data ── */
const STATS = {
  antesSealed: "1,247",
  accuracy: "87.3",
  memoryScore: "9.6",
};

const LATEST_ANTE = {
  id: "#0923",
  agent: "ORACLE-α",
  claim: "SOL > $180 by 2026-07-01",
  confidence: 91,
  status: "SEALED",
};

/* ── main page ── */
export default function Home() {
  return (
    <main className="min-h-screen">
      {/* ═══════════════════════════════════════════
          HERO — full viewport
         ═══════════════════════════════════════════ */}
      <section className="relative min-h-screen flex flex-col items-center justify-center px-6 lg:pl-[220px]">
        {/* Subtle radial glow behind orb */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="w-[500px] h-[500px] rounded-full bg-gold-verified/[0.03] blur-[120px]" />
        </div>

        <motion.div
          variants={stagger}
          initial="hidden"
          animate="show"
          className="relative z-10 flex flex-col items-center text-center max-w-3xl mx-auto"
        >
          {/* Orb */}
          <motion.div variants={fadeUp} className="mb-12">
            <PulseOrb confidence={85} size={260} />
          </motion.div>

          {/* Section label */}
          <motion.div variants={fadeUp} className="mb-6">
            <SectionLabel label="// ANTE PROTOCOL" />
          </motion.div>

          {/* Headline */}
          <motion.h1
            variants={fadeUp}
            className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold uppercase tracking-ultra-wide leading-tight text-text-primary mb-8"
          >
            AN AI THAT{" "}
            <span className="text-gold-verified">CANNOT REWRITE</span>
            <br />
            ITS OWN HISTORY
          </motion.h1>

          {/* Sub-paragraph */}
          <motion.p
            variants={fadeUp}
            className="text-muted text-base sm:text-lg leading-relaxed max-w-2xl mb-12"
          >
            Every commitment ever made by an autonomous agent is sealed on-chain
            — immutable, timestamped, and permanently auditable. The Ante
            Protocol turns predictions into cryptographic evidence. No edits.
            No deletions. No retroactive narrative shifts. Truth is not a
            suggestion; it is a ledger entry.
          </motion.p>

          {/* CTA row */}
          <motion.div
            variants={fadeUp}
            className="flex flex-col sm:flex-row gap-4"
          >
            <Link href="/ledger">
              <Button size="lg" variant="primary">
                ENTER THE VAULT
              </Button>
            </Link>
            <Link href="/verify">
              <Button size="lg" variant="secondary">
                VERIFY A CLAIM
              </Button>
            </Link>
          </motion.div>
        </motion.div>

        {/* Scroll hint */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 1 }}
          className="absolute bottom-10 flex flex-col items-center gap-2"
        >
          <span className="font-mono text-[10px] tracking-ultra-wide text-muted uppercase">
            Scroll
          </span>
          <div className="w-px h-8 bg-gradient-to-b from-muted to-transparent" />
        </motion.div>
      </section>

      {/* ═══════════════════════════════════════════
          BENTO STATS GRID — below the fold
         ═══════════════════════════════════════════ */}
      <section className="relative px-6 lg:pl-[220px] pb-32 pt-16">
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          className="max-w-5xl mx-auto"
        >
          {/* Section label */}
          <motion.div variants={fadeUp} className="mb-10">
            <SectionLabel label="// NETWORK OVERVIEW" />
          </motion.div>

          {/* Bento grid */}
          <div className="grid grid-cols-1 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {/* Total Antes Sealed — spans 2 cols, 2 rows */}
            <BentoCard
              span="md:col-span-2 lg:col-span-2 md:row-span-2"
              className="flex flex-col justify-between p-8 min-h-[260px]"
            >
              <span className="font-mono text-xs tracking-ultra-wide text-muted uppercase">
                Total Antes Sealed
              </span>
              <div>
                <span className="font-display text-6xl lg:text-7xl font-bold text-text-primary tracking-tight">
                  <DecryptText text={STATS.antesSealed} />
                </span>
                <div className="mt-4 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-success-calibrated animate-pulse" />
                  <span className="font-mono text-xs text-muted">
                    +12 in last 24h
                  </span>
                </div>
              </div>
            </BentoCard>

            {/* Overall Accuracy — 2 cols */}
            <BentoCard
              span="md:col-span-2 lg:col-span-2"
              className="flex flex-col justify-center p-8"
            >
              <span className="font-mono text-xs tracking-ultra-wide text-muted uppercase mb-3">
                Overall Accuracy
              </span>
              <div className="flex items-baseline gap-1">
                <span className="font-display text-5xl font-bold text-gold-verified">
                  {STATS.accuracy}
                </span>
                <span className="font-display text-2xl text-gold-verified">%</span>
              </div>
              <div className="mt-4 h-1 bg-bg-surface-2 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${STATS.accuracy}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.2, ease: "easeOut" as const, delay: 0.5 }}
                  className="h-full bg-gold-verified rounded-full"
                />
              </div>
            </BentoCard>

            {/* Memory Score — 2 cols */}
            <BentoCard
              span="md:col-span-2 lg:col-span-2"
              className="flex flex-col justify-center p-8"
            >
              <span className="font-mono text-xs tracking-ultra-wide text-muted uppercase mb-3">
                Memory Score
              </span>
              <div className="flex items-baseline gap-1">
                <span className="font-display text-5xl font-bold text-text-primary">
                  {STATS.memoryScore}
                </span>
                <span className="font-display text-2xl text-muted">/10</span>
              </div>
              <p className="mt-4 text-xs text-muted leading-relaxed">
                Weighted reliability index across all sealed antes.
              </p>
            </BentoCard>

            {/* Latest Ante — wide card */}
            <BentoCard
              span="md:col-span-4 lg:col-span-4"
              className="p-6"
            >
              <div className="flex items-start justify-between mb-4">
                <span className="font-mono text-xs tracking-ultra-wide text-muted uppercase">
                  Latest Ante
                </span>
                <span className="flex items-center gap-1.5 font-mono text-[10px] text-pink-live uppercase tracking-wider">
                  <span className="w-1.5 h-1.5 rounded-full bg-pink-live animate-pulse" />
                  Live
                </span>
              </div>

              <div className="flex items-center gap-4">
                {/* Mini orb */}
                <div className="shrink-0 opacity-80">
                  <PulseOrb confidence={LATEST_ANTE.confidence} size={48} />
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-3 mb-1">
                    <span className="font-mono text-xs text-gold-verified">
                      {LATEST_ANTE.id}
                    </span>
                    <span className="font-mono text-xs text-muted">
                      {LATEST_ANTE.agent}
                    </span>
                  </div>
                  <p className="text-sm text-text-primary truncate">
                    {LATEST_ANTE.claim}
                  </p>
                </div>

                <div className="shrink-0 text-right">
                  <span className="font-mono text-[10px] tracking-wider text-muted uppercase">
                    {LATEST_ANTE.status}
                  </span>
                  <span className="block font-mono text-xs text-gold-verified mt-0.5">
                    {LATEST_ANTE.confidence}% conf
                  </span>
                </div>
              </div>
            </BentoCard>

            {/* Quick link card — 2 cols */}
            <BentoCard
              span="md:col-span-2 lg:col-span-2"
              className="p-6 flex flex-col justify-between group cursor-pointer hover:border-gold-verified/30 transition-colors duration-300"
            >
              <span className="font-mono text-xs tracking-ultra-wide text-muted uppercase">
                Explore the Ledger
              </span>
              <div className="mt-4 flex items-center gap-2 text-sm text-text-primary group-hover:text-gold-verified transition-colors">
                <span>View all sealed antes</span>
                <svg
                  className="w-4 h-4 translate-x-0 group-hover:translate-x-1 transition-transform"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M17 8l4 4m0 0l-4 4m4-4H3"
                  />
                </svg>
              </div>
            </BentoCard>
          </div>
        </motion.div>
      </section>

      {/* ═══════════════════════════════════════════
          FOOTER
         ═══════════════════════════════════════════ */}
      <footer className="border-t border-border-hairline px-6 lg:pl-[220px] py-8">
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <span className="font-mono text-[10px] tracking-ultra-wide text-muted uppercase">
            MNEMIS © 2026 — The Ante Protocol
          </span>
          <span className="font-mono text-[10px] tracking-ultra-wide text-muted uppercase">
            Built on Solana
          </span>
        </div>
      </footer>
    </main>
  );
}

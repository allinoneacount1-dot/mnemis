"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import SectionLabel from "@/components/SectionLabel";
import BentoCard from "@/components/BentoCard";
import Button from "@/components/ui/Button";

const TIERS = [
  {
    name: "FREE",
    price: "0",
    priceLabel: "FOREVER",
    description: "Access the public feed with a delay. Basic statistics.",
    features: [
      "2-hour delayed feed access",
      "Basic ante statistics",
      "Public ledger view",
      "Memory Score (current only)",
      "Community Discord read access",
    ],
    color: "#8A8A9E",
    borderColor: "#23232F",
    cta: "CURRENT TIER",
    ctaVariant: "ghost" as const,
  },
  {
    name: "ALPHA",
    price: "0.5",
    priceLabel: "SOL/MONTH",
    description: "Real-time alerts. Full ledger. The signal, unfiltered.",
    features: [
      "Real-time ante alerts via Telegram",
      "Full ledger access (no delay)",
      "Score history & calibration data",
      "AnteStamp verification access",
      "Priority Discord channel",
      "Custom alert filters",
    ],
    color: "#E8B854",
    borderColor: "#E8B854",
    cta: "CONNECT TELEGRAM",
    ctaVariant: "primary" as const,
    popular: true,
  },
  {
    name: "SOVEREIGN",
    price: "2.0",
    priceLabel: "SOL/MONTH",
    description: "Raw data. API access. Build on top of MNEMIS.",
    features: [
      "Everything in ALPHA",
      "REST API access (read-only)",
      "Raw data feed (WebSocket)",
      "Webhook integrations",
      "Custom dashboard embedding",
      "Direct support channel",
    ],
    color: "#FF3D7E",
    borderColor: "#FF3D7E",
    cta: "APPLY FOR ACCESS",
    ctaVariant: "secondary" as const,
  },
];

function TierCard({ tier, index }: { tier: typeof TIERS[0]; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.15, ease: [0.22, 1, 0.36, 1] }}
      className="relative"
    >
      {tier.popular && (
        <div
          className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-0.5 rounded-full text-[9px] tracking-ultra-wide uppercase font-bold"
          style={{
            backgroundColor: "#E8B854",
            color: "#07070B",
            fontFamily: "var(--font-jetbrains-mono)",
          }}
        >
          RECOMMENDED
        </div>
      )}

      <BentoCard
        className="p-6 h-full flex flex-col"
        style={{ borderColor: tier.popular ? tier.borderColor : undefined }}
      >
        {/* Tier name */}
        <div className="mb-4">
          <p
            className="text-[10px] tracking-ultra-wide uppercase mb-1"
            style={{ color: tier.color, fontFamily: "var(--font-jetbrains-mono)" }}
          >
            TIER
          </p>
          <h3
            className="text-2xl font-display font-bold"
            style={{ fontFamily: "var(--font-space-grotesk)", color: tier.color }}
          >
            {tier.name}
          </h3>
        </div>

        {/* Price */}
        <div className="mb-4">
          <div className="flex items-baseline gap-1">
            <span
              className="text-4xl font-bold"
              style={{ fontFamily: "var(--font-space-grotesk)", color: tier.color }}
            >
              {tier.price}
            </span>
            <span
              className="text-sm text-muted"
              style={{ fontFamily: "var(--font-jetbrains-mono)" }}
            >
              SOL
            </span>
          </div>
          <p
            className="text-[10px] text-muted"
            style={{ fontFamily: "var(--font-jetbrains-mono)" }}
          >
            {tier.priceLabel}
          </p>
        </div>

        {/* Description */}
        <p
          className="text-xs text-text-primary/70 mb-6 leading-relaxed"
          style={{ fontFamily: "var(--font-jetbrains-mono)" }}
        >
          {tier.description}
        </p>

        {/* Features */}
        <div className="flex-1 mb-6">
          <ul className="space-y-3">
            {tier.features.map((feature) => (
              <li key={feature} className="flex items-start gap-2">
                <span
                  className="mt-0.5 shrink-0"
                  style={{ color: tier.color }}
                >
                  ✓
                </span>
                <span
                  className="text-xs text-text-primary/80"
                  style={{ fontFamily: "var(--font-jetbrains-mono)" }}
                >
                  {feature}
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* CTA */}
        <Button
          variant={tier.ctaVariant}
          size="md"
          className="w-full"
        >
          {tier.cta}
        </Button>
      </BentoCard>
    </motion.div>
  );
}

export default function AccessPage() {
  const telegramRef = useRef<HTMLDivElement>(null);
  const isTelegramInView = useInView(telegramRef, { once: true, margin: "-60px" });

  return (
    <div className="min-h-screen pb-24 lg:pb-0">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="mb-12"
      >
        <SectionLabel label="// ACCESS" className="mb-4 block" />
        <h1
          className="text-5xl md:text-6xl font-display font-bold text-text-primary mb-3 tracking-tight"
          style={{ fontFamily: "var(--font-space-grotesk)" }}
        >
          SIGNAL DISTRIBUTION
        </h1>
        <p
          className="text-muted text-base max-w-2xl leading-relaxed"
          style={{ fontFamily: "var(--font-jetbrains-mono)" }}
        >
          MNEMIS broadcasts every sealed Ante to connected channels. Choose your tier of access. No middlemen. No gatekeepers. Just the signal.
        </p>
      </motion.div>

      {/* Telegram integration section */}
      <motion.div
        ref={telegramRef}
        initial={{ opacity: 0, y: 20 }}
        animate={isTelegramInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="mb-12"
      >
        <BentoCard className="p-8">
          <div className="flex flex-col md:flex-row items-center gap-8">
            {/* Telegram icon */}
            <div className="shrink-0">
              <div
                className="w-20 h-20 rounded-2xl flex items-center justify-center"
                style={{ backgroundColor: "#E8B85410", border: "1px solid #E8B85430" }}
              >
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.8c-.15 1.58-.8 5.42-1.13 7.19-.14.75-.42 1-.68 1.03-.58.05-1.02-.38-1.58-.75-.88-.58-1.38-.94-2.23-1.5-.99-.65-.35-1.01.22-1.59.15-.15 2.71-2.48 2.76-2.69a.2.2 0 00-.05-.18c-.06-.05-.14-.03-.21-.02-.09.02-1.49.95-4.22 2.79-.4.27-.76.41-1.08.4-.36-.01-1.04-.2-1.55-.37-.63-.2-1.12-.31-1.08-.66.02-.18.27-.36.74-.55 2.92-1.27 4.86-2.11 5.83-2.51 2.78-1.16 3.35-1.36 3.73-1.36.08 0 .27.02.39.12.1.08.13.19.14.27-.01.06.01.24 0 .38z"
                    fill="#E8B854"
                  />
                </svg>
              </div>
            </div>

            <div className="flex-1 text-center md:text-left">
              <h2
                className="text-xl font-display font-bold text-text-primary mb-2"
                style={{ fontFamily: "var(--font-space-grotesk)" }}
              >
                Telegram Bot Integration
              </h2>
              <p
                className="text-sm text-muted leading-relaxed mb-4"
                style={{ fontFamily: "var(--font-jetbrains-mono)" }}
              >
                The MNEMIS Telegram bot delivers sealed Antes directly to your device. Each message includes the prediction, confidence level, AnteStamp, and a verification link. ALPHA tier and above receive real-time alerts the moment an Ante is sealed on-chain.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center md:justify-start">
                <Button variant="primary" size="md">
                  CONNECT TELEGRAM
                </Button>
                <Button variant="ghost" size="md">
                  VIEW BOT COMMANDS
                </Button>
              </div>
            </div>
          </div>
        </BentoCard>
      </motion.div>

      {/* Tier cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {TIERS.map((tier, index) => (
          <TierCard key={tier.name} tier={tier} index={index} />
        ))}
      </div>

      {/* Bottom note */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
        className="text-center mt-12"
      >
        <p
          className="text-xs text-muted/50"
          style={{ fontFamily: "var(--font-jetbrains-mono)" }}
        >
          All tiers require a Solana wallet connection. No KYC. No email. Just proof of access.
        </p>
      </motion.div>
    </div>
  );
}

"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import SectionLabel from "@/components/SectionLabel";
import Button from "@/components/ui/Button";

type VerifyState = "idle" | "verifying" | "match" | "mismatch";

export default function VerifyPage() {
  const [input, setInput] = useState("");
  const [state, setState] = useState<VerifyState>("idle");

  const handleVerify = () => {
    if (!input.trim()) return;
    setState("verifying");

    // Simulate verification delay
    setTimeout(() => {
      // Demo: ante ID "1" returns match, anything else mismatch
      if (input.trim() === "1") {
        setState("match");
      } else {
        setState("mismatch");
      }
    }, 1500);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") handleVerify();
  };

  return (
    <div className="min-h-screen pb-24 lg:pb-0">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="mb-12"
      >
        <SectionLabel label="// VERIFY" className="mb-4 block" />
        <h1
          className="text-5xl md:text-6xl font-display font-bold text-text-primary mb-3 tracking-tight"
          style={{ fontFamily: "var(--font-space-grotesk)" }}
        >
          CRYPTOGRAPHIC PROOF
        </h1>
        <p
          className="text-muted text-base"
          style={{ fontFamily: "var(--font-jetbrains-mono)" }}
        >
          Paste an Ante ID or Solana tx signature to verify integrity.
        </p>
      </motion.div>

      {/* Input area */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="mb-8"
      >
        <div className="flex flex-col sm:flex-row gap-3">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Enter Ante ID or TX Signature..."
            className="flex-1 bg-bg-surface border border-border-hairline rounded-lg px-5 py-4 text-text-primary placeholder:text-muted/50 focus:outline-none focus:border-gold-verified/50 transition-colors duration-300"
            style={{ fontFamily: "var(--font-jetbrains-mono)" }}
          />
          <Button
            onClick={handleVerify}
            disabled={!input.trim() || state === "verifying"}
            size="lg"
            className="shrink-0"
          >
            {state === "verifying" ? "VERIFYING..." : "VERIFY"}
          </Button>
        </div>
      </motion.div>

      {/* Verifying animation */}
      <AnimatePresence mode="wait">
        {state === "verifying" && (
          <motion.div
            key="verifying"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="flex flex-col items-center py-16"
          >
            <div className="relative w-16 h-16 mb-6">
              <motion.div
                className="absolute inset-0 rounded-full border-2 border-gold-verified/30"
                animate={{ rotate: 360 }}
                transition={{ duration: 2, repeat: Infinity, ease: "linear" as const }}
              />
              <motion.div
                className="absolute inset-2 rounded-full border-2 border-t-gold-verified border-r-transparent border-b-transparent border-l-transparent"
                animate={{ rotate: -360 }}
                transition={{ duration: 1.5, repeat: Infinity, ease: "linear" as const }}
              />
              <motion.div
                className="absolute inset-4 rounded-full border border-pink-live/40"
                animate={{ scale: [1, 1.2, 1], opacity: [0.4, 0.8, 0.4] }}
                transition={{ duration: 1.2, repeat: Infinity }}
              />
            </div>
            <p
              className="text-sm text-muted tracking-ultra-wide uppercase"
              style={{ fontFamily: "var(--font-jetbrains-mono)" }}
            >
              COMPUTING HASH...
            </p>
          </motion.div>
        )}

        {/* Match result */}
        {state === "match" && (
          <motion.div
            key="match"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
          >
            <div className="bg-bg-surface border border-success-calibrated/30 rounded-lg p-8 mb-6">
              {/* Large checkmark */}
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 200, damping: 15, delay: 0.2 }}
                className="flex items-center gap-4 mb-8"
              >
                <div className="w-16 h-16 rounded-full bg-success-calibrated/10 border border-success-calibrated/30 flex items-center justify-center">
                  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#4ADE80" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </div>
                <div>
                  <h2
                    className="text-3xl font-display font-bold text-success-calibrated"
                    style={{ fontFamily: "var(--font-space-grotesk)" }}
                  >
                    ✓ MATCH
                  </h2>
                  <p className="text-xs text-muted mt-1" style={{ fontFamily: "var(--font-jetbrains-mono)" }}>
                    CRYPTOGRAPHIC INTEGRITY CONFIRMED
                  </p>
                </div>
              </motion.div>

              {/* Hash comparison */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                <div className="bg-bg-surface-2 rounded-lg p-4">
                  <p
                    className="text-[10px] tracking-ultra-wide uppercase text-muted mb-2"
                    style={{ fontFamily: "var(--font-jetbrains-mono)" }}
                  >
                    COMPUTED HASH
                  </p>
                  <p
                    className="text-xs text-success-calibrated break-all"
                    style={{ fontFamily: "var(--font-jetbrains-mono)" }}
                  >
                    0x7f83b1657ff1fc53b92dc18148a1d65dfc2d4b1fa3d677284addd200126d9069
                  </p>
                </div>
                <div className="bg-bg-surface-2 rounded-lg p-4">
                  <p
                    className="text-[10px] tracking-ultra-wide uppercase text-muted mb-2"
                    style={{ fontFamily: "var(--font-jetbrains-mono)" }}
                  >
                    ON-CHAIN HASH
                  </p>
                  <p
                    className="text-xs text-success-calibrated break-all"
                    style={{ fontFamily: "var(--font-jetbrains-mono)" }}
                  >
                    0x7f83b1657ff1fc53b92dc18148a1d65dfc2d4b1fa3d677284addd200126d9069
                  </p>
                </div>
              </div>

              {/* Details */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div>
                  <p className="text-[10px] tracking-ultra-wide uppercase text-muted mb-1" style={{ fontFamily: "var(--font-jetbrains-mono)" }}>
                    TX TIMESTAMP
                  </p>
                  <p className="text-sm text-text-primary" style={{ fontFamily: "var(--font-jetbrains-mono)" }}>
                    Jan 14, 2025 18:32 UTC
                  </p>
                </div>
                <div>
                  <p className="text-[10px] tracking-ultra-wide uppercase text-muted mb-1" style={{ fontFamily: "var(--font-jetbrains-mono)" }}>
                    SLOT
                  </p>
                  <p className="text-sm text-text-primary" style={{ fontFamily: "var(--font-jetbrains-mono)" }}>
                    241,847,302
                  </p>
                </div>
                <div>
                  <p className="text-[10px] tracking-ultra-wide uppercase text-muted mb-1" style={{ fontFamily: "var(--font-jetbrains-mono)" }}>
                    ANTE ID
                  </p>
                  <p className="text-sm text-text-primary" style={{ fontFamily: "var(--font-jetbrains-mono)" }}>
                    #1
                  </p>
                </div>
                <div>
                  <p className="text-[10px] tracking-ultra-wide uppercase text-muted mb-1" style={{ fontFamily: "var(--font-jetbrains-mono)" }}>
                    STATUS
                  </p>
                  <p className="text-sm text-success-calibrated" style={{ fontFamily: "var(--font-jetbrains-mono)" }}>
                    SEALED
                  </p>
                </div>
              </div>

              {/* Solscan link */}
              <div className="mt-6 pt-6 border-t border-border-hairline">
                <a
                  href="https://solscan.io/tx/4xK7mK9NpQzR2vL8wTnYbHs3eF6dA1cJiUoP0gE5rVmWqXyZ7aBCDfGhJkLmNoP"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs tracking-ultra-wide uppercase text-gold-verified hover:text-gold-verified/80 transition-colors"
                  style={{ fontFamily: "var(--font-jetbrains-mono)" }}
                >
                  VIEW ON SOLSCAN →
                </a>
              </div>
            </div>
          </motion.div>
        )}

        {/* Mismatch result */}
        {state === "mismatch" && (
          <motion.div
            key="mismatch"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
          >
            <div className="bg-bg-surface border border-pink-live/30 rounded-lg p-8 mb-6">
              {/* Large X */}
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 200, damping: 15, delay: 0.2 }}
                className="flex items-center gap-4 mb-8"
              >
                <div className="w-16 h-16 rounded-full bg-pink-live/10 border border-pink-live/30 flex items-center justify-center">
                  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#FF3D7E" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="18" y1="6" x2="6" y2="18" />
                    <line x1="6" y1="6" x2="18" y2="18" />
                  </svg>
                </div>
                <div>
                  <h2
                    className="text-3xl font-display font-bold text-pink-live"
                    style={{ fontFamily: "var(--font-space-grotesk)" }}
                  >
                    ✗ MISMATCH
                  </h2>
                  <p className="text-xs text-muted mt-1" style={{ fontFamily: "var(--font-jetbrains-mono)" }}>
                    CRYPTOGRAPHIC INTEGRITY COMPROMISED
                  </p>
                </div>
              </motion.div>

              {/* Hash comparison */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                <div className="bg-bg-surface-2 rounded-lg p-4">
                  <p
                    className="text-[10px] tracking-ultra-wide uppercase text-muted mb-2"
                    style={{ fontFamily: "var(--font-jetbrains-mono)" }}
                  >
                    COMPUTED HASH
                  </p>
                  <p
                    className="text-xs text-pink-live break-all"
                    style={{ fontFamily: "var(--font-jetbrains-mono)" }}
                  >
                    0x7f83b1657ff1fc53b92dc18148a1d65dfc2d4b1fa3d677284addd200126d9069
                  </p>
                </div>
                <div className="bg-bg-surface-2 rounded-lg p-4">
                  <p
                    className="text-[10px] tracking-ultra-wide uppercase text-muted mb-2"
                    style={{ fontFamily: "var(--font-jetbrains-mono)" }}
                  >
                    ON-CHAIN HASH
                  </p>
                  <p
                    className="text-xs text-pink-live break-all"
                    style={{ fontFamily: "var(--font-jetbrains-mono)" }}
                  >
                    0x3a1b2c3d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3f4a5b6c7d8e9f0a1b
                  </p>
                </div>
              </div>

              {/* Warning */}
              <div className="bg-pink-live/5 border border-pink-live/20 rounded-lg p-4">
                <p className="text-xs text-pink-live/80 leading-relaxed" style={{ fontFamily: "var(--font-jetbrains-mono)" }}>
                  ⚠ The computed hash does not match the on-chain record. This Ante may have been altered, or the provided identifier does not correspond to a valid MNEMIS Ante. Verify the Ante ID or transaction signature and try again.
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Idle state hint */}
      {state === "idle" && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-center py-8"
        >
          <p className="text-xs text-muted/50" style={{ fontFamily: "var(--font-jetbrains-mono)" }}>
            Enter an Ante ID (e.g. &quot;1&quot;) or a Solana transaction signature to verify.
          </p>
        </motion.div>
      )}
    </div>
  );
}

"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  ScatterChart,
  Scatter,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ReferenceLine,
  ResponsiveContainer,
  ZAxis,
} from "recharts";
import SectionLabel from "@/components/SectionLabel";
import BentoCard from "@/components/BentoCard";
import LedgerSpine from "@/components/LedgerSpine";

// Calibration scatter data
const calibrationData = [
  { confidence: 10, accuracy: 8, correct: true },
  { confidence: 15, accuracy: 12, correct: false },
  { confidence: 20, accuracy: 18, correct: true },
  { confidence: 25, accuracy: 22, correct: true },
  { confidence: 30, accuracy: 28, correct: true },
  { confidence: 35, accuracy: 30, correct: false },
  { confidence: 40, accuracy: 38, correct: true },
  { confidence: 45, accuracy: 42, correct: true },
  { confidence: 50, accuracy: 48, correct: true },
  { confidence: 55, accuracy: 52, correct: false },
  { confidence: 60, accuracy: 58, correct: true },
  { confidence: 65, accuracy: 62, correct: true },
  { confidence: 70, accuracy: 68, correct: true },
  { confidence: 75, accuracy: 72, correct: false },
  { confidence: 80, accuracy: 78, correct: true },
  { confidence: 85, accuracy: 82, correct: true },
  { confidence: 90, accuracy: 88, correct: true },
  { confidence: 95, accuracy: 92, correct: true },
];

const correctPoints = calibrationData.filter((d) => d.correct);
const incorrectPoints = calibrationData.filter((d) => !d.correct);

// Ledger spine mock data
const ledgerEntries = [
  { id: 1, direction: "long", outcome: "correct", confidence: 72, asset: "BTC", sealed_at: "2025-01-14T18:32:00Z" },
  { id: 2, direction: "short", outcome: "incorrect", confidence: 58, asset: "ETH", sealed_at: "2025-01-14T15:11:00Z" },
  { id: 3, direction: "long", outcome: "correct", confidence: 81, asset: "SOL", sealed_at: "2025-01-14T12:05:00Z" },
  { id: 4, direction: "neutral", outcome: null, confidence: 45, asset: "BNB", sealed_at: "2025-01-13T22:47:00Z" },
  { id: 5, direction: "long", outcome: null, confidence: 91, asset: "WIF", sealed_at: "2025-01-14T09:23:00Z" },
  { id: 6, direction: "short", outcome: "correct", confidence: 67, asset: "DOGE", sealed_at: "2025-01-13T19:15:00Z" },
  { id: 7, direction: "long", outcome: "incorrect", confidence: 55, asset: "ARB", sealed_at: "2025-01-13T16:42:00Z" },
  { id: 8, direction: "short", outcome: "correct", confidence: 78, asset: "AVAX", sealed_at: "2025-01-13T14:08:00Z" },
  { id: 9, direction: "long", outcome: null, confidence: 63, asset: "LINK", sealed_at: "2025-01-13T11:30:00Z" },
  { id: 10, direction: "short", outcome: "correct", confidence: 84, asset: "MATIC", sealed_at: "2025-01-13T08:55:00Z" },
  { id: 11, direction: "long", outcome: "correct", confidence: 76, asset: "UNI", sealed_at: "2025-01-12T23:20:00Z" },
  { id: 12, direction: "short", outcome: "incorrect", confidence: 49, asset: "ATOM", sealed_at: "2025-01-12T20:45:00Z" },
  { id: 13, direction: "long", outcome: "correct", confidence: 88, asset: "NEAR", sealed_at: "2025-01-12T17:10:00Z" },
  { id: 14, direction: "neutral", outcome: null, confidence: 37, asset: "FTM", sealed_at: "2025-01-12T14:33:00Z" },
  { id: 15, direction: "long", outcome: "correct", confidence: 71, asset: "INJ", sealed_at: "2025-01-12T11:00:00Z" },
];

const TOKENS = ["ALL", "BTC", "ETH", "SOL", "BNB", "WIF", "DOGE", "ARB", "AVAX", "LINK", "MATIC", "UNI", "ATOM", "NEAR", "FTM", "INJ"];
const OUTCOMES = ["ALL", "CORRECT", "INCORRECT", "PENDING"];

function CustomTooltip({ active, payload }: { active?: boolean; payload?: Array<{ payload: typeof calibrationData[0] }> }) {
  if (active && payload && payload.length) {
    const data = payload[0].payload;
    return (
      <div className="bg-bg-surface border border-border-hairline rounded-md px-3 py-2 shadow-lg">
        <p className="text-xs text-text-primary" style={{ fontFamily: "var(--font-jetbrains-mono)" }}>
          Confidence: {data.confidence}%
        </p>
        <p className="text-xs text-text-primary" style={{ fontFamily: "var(--font-jetbrains-mono)" }}>
          Accuracy: {data.accuracy}%
        </p>
        <p
          className="text-xs mt-1"
          style={{
            fontFamily: "var(--font-jetbrains-mono)",
            color: data.correct ? "#4ADE80" : "#FF3D7E",
          }}
        >
          {data.correct ? "✓ Correct" : "✗ Incorrect"}
        </p>
      </div>
    );
  }
  return null;
}

export default function LedgerPage() {
  const [tokenFilter, setTokenFilter] = useState("ALL");
  const [outcomeFilter, setOutcomeFilter] = useState("ALL");
  const [dateRange, setDateRange] = useState("ALL");

  return (
    <div className="min-h-screen pb-24 lg:pb-0">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="mb-12"
      >
        <SectionLabel label="// THE LEDGER" className="mb-4 block" />
        <h1
          className="text-5xl md:text-6xl font-display font-bold text-text-primary mb-3 tracking-tight"
          style={{ fontFamily: "var(--font-space-grotesk)" }}
        >
          COMPLETE RECORD
        </h1>
        <p
          className="text-muted text-base"
          style={{ fontFamily: "var(--font-jetbrains-mono)" }}
        >
          Every prediction. Every outcome. Nothing erased.
        </p>
      </motion.div>

      {/* Calibration Chart Bento */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="mb-8"
      >
        <BentoCard className="p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2
                className="text-lg font-display font-semibold text-text-primary"
                style={{ fontFamily: "var(--font-space-grotesk)" }}
              >
                Calibration Chart
              </h2>
              <p
                className="text-xs text-muted mt-1"
                style={{ fontFamily: "var(--font-jetbrains-mono)" }}
              >
                Stated confidence vs. actual accuracy
              </p>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-success-calibrated" />
                <span className="text-[10px] text-muted" style={{ fontFamily: "var(--font-jetbrains-mono)" }}>
                  CORRECT
                </span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-pink-live" />
                <span className="text-[10px] text-muted" style={{ fontFamily: "var(--font-jetbrains-mono)" }}>
                  INCORRECT
                </span>
              </div>
            </div>
          </div>

          <div className="w-full h-[340px]">
            <ResponsiveContainer width="100%" height="100%">
              <ScatterChart margin={{ top: 16, right: 16, bottom: 16, left: 8 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#23232F" strokeOpacity={0.5} />
                <XAxis
                  type="number"
                  dataKey="confidence"
                  domain={[0, 100]}
                  tick={{ fill: "#8A8A9E", fontSize: 10, fontFamily: "var(--font-jetbrains-mono)" }}
                  axisLine={{ stroke: "#23232F" }}
                  tickLine={{ stroke: "#23232F" }}
                  label={{
                    value: "Stated Confidence (%)",
                    position: "bottom",
                    offset: 0,
                    style: { fill: "#8A8A9E", fontSize: 10, fontFamily: "var(--font-jetbrains-mono)" },
                  }}
                />
                <YAxis
                  type="number"
                  dataKey="accuracy"
                  domain={[0, 100]}
                  tick={{ fill: "#8A8A9E", fontSize: 10, fontFamily: "var(--font-jetbrains-mono)" }}
                  axisLine={{ stroke: "#23232F" }}
                  tickLine={{ stroke: "#23232F" }}
                  label={{
                    value: "Actual Accuracy (%)",
                    angle: -90,
                    position: "insideLeft",
                    offset: 10,
                    style: { fill: "#8A8A9E", fontSize: 10, fontFamily: "var(--font-jetbrains-mono)" },
                  }}
                />
                <ZAxis range={[60, 60]} />
                {/* Diagonal reference line */}
                <ReferenceLine
                  segment={[
                    { x: 0, y: 0 },
                    { x: 100, y: 100 },
                  ]}
                  stroke="#E8B854"
                  strokeDasharray="6 4"
                  strokeOpacity={0.4}
                />
                <Tooltip content={<CustomTooltip />} />
                <Scatter
                  data={correctPoints}
                  fill="#4ADE80"
                  fillOpacity={0.8}
                  shape="circle"
                />
                <Scatter
                  data={incorrectPoints}
                  fill="#FF3D7E"
                  fillOpacity={0.8}
                  shape="circle"
                />
              </ScatterChart>
            </ResponsiveContainer>
          </div>
        </BentoCard>
      </motion.div>

      {/* Filters row */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.4 }}
        className="flex flex-wrap items-center gap-3 mb-8"
      >
        {/* Token filter */}
        <div>
          <select
            value={tokenFilter}
            onChange={(e) => setTokenFilter(e.target.value)}
            className="bg-bg-surface border border-border-hairline rounded-md px-3 py-2 text-xs text-text-primary appearance-none cursor-pointer focus:outline-none focus:border-gold-verified/50 transition-colors"
            style={{ fontFamily: "var(--font-jetbrains-mono)" }}
          >
            {TOKENS.map((t) => (
              <option key={t} value={t}>
                {t === "ALL" ? "ALL TOKENS" : t}
              </option>
            ))}
          </select>
        </div>

        {/* Date range */}
        <div>
          <select
            value={dateRange}
            onChange={(e) => setDateRange(e.target.value)}
            className="bg-bg-surface border border-border-hairline rounded-md px-3 py-2 text-xs text-text-primary appearance-none cursor-pointer focus:outline-none focus:border-gold-verified/50 transition-colors"
            style={{ fontFamily: "var(--font-jetbrains-mono)" }}
          >
            <option value="ALL">ALL TIME</option>
            <option value="7D">LAST 7 DAYS</option>
            <option value="30D">LAST 30 DAYS</option>
            <option value="90D">LAST 90 DAYS</option>
          </select>
        </div>

        {/* Outcome filter */}
        <div>
          <select
            value={outcomeFilter}
            onChange={(e) => setOutcomeFilter(e.target.value)}
            className="bg-bg-surface border border-border-hairline rounded-md px-3 py-2 text-xs text-text-primary appearance-none cursor-pointer focus:outline-none focus:border-gold-verified/50 transition-colors"
            style={{ fontFamily: "var(--font-jetbrains-mono)" }}
          >
            {OUTCOMES.map((o) => (
              <option key={o} value={o}>
                {o === "ALL" ? "ALL OUTCOMES" : o}
              </option>
            ))}
          </select>
        </div>

        <div className="ml-auto">
          <span
            className="text-xs text-muted"
            style={{ fontFamily: "var(--font-jetbrains-mono)" }}
          >
            {ledgerEntries.length} ENTRIES
          </span>
        </div>
      </motion.div>

      {/* Ledger Spine */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.5 }}
      >
        <BentoCard className="p-6">
          <h2
            className="text-lg font-display font-semibold text-text-primary mb-6"
            style={{ fontFamily: "var(--font-space-grotesk)" }}
          >
            Transaction History
          </h2>
          <LedgerSpine entries={ledgerEntries} />
        </BentoCard>
      </motion.div>
    </div>
  );
}

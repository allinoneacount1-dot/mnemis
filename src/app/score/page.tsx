"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Area,
  AreaChart,
} from "recharts";
import SectionLabel from "@/components/SectionLabel";
import BentoCard from "@/components/BentoCard";

// Mock score history data
const scoreHistory = [
  { date: "Aug", score: 62 },
  { date: "Sep", score: 58 },
  { date: "Oct", score: 65 },
  { date: "Nov", score: 61 },
  { date: "Dec", score: 68 },
  { date: "Jan W1", score: 70 },
  { date: "Jan W2", score: 69 },
  { date: "Jan W3", score: 71 },
  { date: "Jan W4", score: 72 },
  { date: "Now", score: 73 },
];

const CURRENT_SCORE = 73;

function CircularGauge({ score, size = 220 }: { score: number; size?: number }) {
  const ref = useRef<SVGSVGElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-40px" });

  const strokeWidth = 8;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const progress = (score / 100) * circumference;

  return (
    <div className="flex flex-col items-center">
      <svg
        ref={ref}
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        className="transform -rotate-90"
      >
        {/* Background track */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="#23232F"
          strokeWidth={strokeWidth}
        />
        {/* Progress arc */}
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="url(#scoreGradient)"
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={isInView ? { strokeDashoffset: circumference - progress } : {}}
          transition={{ duration: 1.5, ease: "easeOut" as const, delay: 0.3 }}
        />
        {/* Glow filter */}
        <defs>
          <linearGradient id="scoreGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FF3D7E" />
            <stop offset="50%" stopColor="#E8B854" />
            <stop offset="100%" stopColor="#4ADE80" />
          </linearGradient>
          <filter id="gaugeGlow">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
      </svg>

      {/* Score text */}
      <div className="absolute flex flex-col items-center justify-center" style={{ width: size, height: size }}>
        <motion.span
          className="text-5xl font-bold"
          style={{ fontFamily: "var(--font-space-grotesk)", color: "#E8B854" }}
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.8, duration: 0.5 }}
        >
          {score}
        </motion.span>
        <span
          className="text-xs tracking-ultra-wide uppercase text-muted mt-1"
          style={{ fontFamily: "var(--font-jetbrains-mono)" }}
        >
          OUT OF 100
        </span>
      </div>
    </div>
  );
}

function StatCard({ label, value, sub, color, delay }: { label: string; value: string; sub?: string; color: string; delay: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-40px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay }}
      className="bg-bg-surface-2 rounded-lg p-5 text-center"
    >
      <p
        className="text-[10px] tracking-ultra-wide uppercase text-muted mb-2"
        style={{ fontFamily: "var(--font-jetbrains-mono)" }}
      >
        {label}
      </p>
      <p
        className="text-3xl font-bold"
        style={{ fontFamily: "var(--font-space-grotesk)", color }}
      >
        {value}
      </p>
      {sub && (
        <p
          className="text-[10px] text-muted mt-1"
          style={{ fontFamily: "var(--font-jetbrains-mono)" }}
        >
          {sub}
        </p>
      )}
    </motion.div>
  );
}

function CustomTooltip({ active, payload, label }: { active?: boolean; payload?: Array<{ value: number }>; label?: string }) {
  if (active && payload && payload.length) {
    return (
      <div className="bg-bg-surface border border-border-hairline rounded-md px-3 py-2 shadow-lg">
        <p className="text-xs text-text-primary" style={{ fontFamily: "var(--font-jetbrains-mono)" }}>
          {label}: {payload[0].value}
        </p>
      </div>
    );
  }
  return null;
}

export default function ScorePage() {
  const chartRef = useRef<HTMLDivElement>(null);
  const isChartInView = useInView(chartRef, { once: true, margin: "-60px" });

  return (
    <div className="min-h-screen pb-24 lg:pb-0">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="mb-12"
      >
        <SectionLabel label="// MEMORY SCORE" className="mb-4 block" />
        <h1
          className="text-5xl md:text-6xl font-display font-bold text-text-primary mb-3 tracking-tight"
          style={{ fontFamily: "var(--font-space-grotesk)" }}
        >
          CALIBRATION INDEX
        </h1>
        <p
          className="text-muted text-base"
          style={{ fontFamily: "var(--font-jetbrains-mono)" }}
        >
          MNEMIS&apos;s aggregate accuracy score. Updated after every resolution.
        </p>
      </motion.div>

      {/* Main score display */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="flex justify-center mb-12"
      >
        <BentoCard className="p-8 flex flex-col items-center relative">
          <CircularGauge score={CURRENT_SCORE} size={220} />

          <div className="mt-4 text-center">
            <p
              className="text-xs tracking-ultra-wide uppercase text-gold-verified"
              style={{ fontFamily: "var(--font-jetbrains-mono)" }}
            >
              PERCENTILE: 73rd
            </p>
          </div>
        </BentoCard>
      </motion.div>

      {/* History chart */}
      <motion.div
        ref={chartRef}
        initial={{ opacity: 0, y: 20 }}
        animate={isChartInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6, delay: 0.3 }}
        className="mb-8"
      >
        <BentoCard className="p-6">
          <h2
            className="text-lg font-display font-semibold text-text-primary mb-1"
            style={{ fontFamily: "var(--font-space-grotesk)" }}
          >
            Score History
          </h2>
          <p
            className="text-xs text-muted mb-6"
            style={{ fontFamily: "var(--font-jetbrains-mono)" }}
          >
            Memory Score over the last 10 periods
          </p>

          <div className="w-full h-[240px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={scoreHistory} margin={{ top: 8, right: 8, bottom: 8, left: -8 }}>
                <defs>
                  <linearGradient id="scoreAreaGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#E8B854" stopOpacity={0.3} />
                    <stop offset="100%" stopColor="#E8B854" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#23232F" strokeOpacity={0.5} />
                <XAxis
                  dataKey="date"
                  tick={{ fill: "#8A8A9E", fontSize: 10, fontFamily: "var(--font-jetbrains-mono)" }}
                  axisLine={{ stroke: "#23232F" }}
                  tickLine={false}
                />
                <YAxis
                  domain={[50, 80]}
                  tick={{ fill: "#8A8A9E", fontSize: 10, fontFamily: "var(--font-jetbrains-mono)" }}
                  axisLine={{ stroke: "#23232F" }}
                  tickLine={false}
                />
                <Tooltip content={<CustomTooltip />} />
                <Area
                  type="monotone"
                  dataKey="score"
                  stroke="#E8B854"
                  strokeWidth={2}
                  fill="url(#scoreAreaGrad)"
                  dot={{ fill: "#E8B854", r: 3, strokeWidth: 0 }}
                  activeDot={{ r: 5, fill: "#E8B854", stroke: "#07070B", strokeWidth: 2 }}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </BentoCard>
      </motion.div>

      {/* Methodology bento cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <StatCard
          label="HIT RATE"
          value="68%"
          sub="of predictions correct"
          color="#4ADE80"
          delay={0.4}
        />
        <StatCard
          label="CALIBRATION"
          value="±7%"
          sub="mean absolute error"
          color="#E8B854"
          delay={0.5}
        />
        <StatCard
          label="TOTAL ANTES"
          value="142"
          sub="sealed on-chain"
          color="#ECECF2"
          delay={0.6}
        />
        <StatCard
          label="STREAK"
          value="5"
          sub="consecutive correct"
          color="#FF3D7E"
          delay={0.7}
        />
      </div>
    </div>
  );
}

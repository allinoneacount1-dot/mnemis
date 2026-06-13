"use client";

import { useMemo } from "react";

interface AnteStampProps {
  hash: string;
  size?: number;
}

interface Point {
  x: number;
  y: number;
}

function hexToBytePairs(hash: string): number[] {
  // Remove any "0x" prefix and ensure we have at least 128 chars (64 byte pairs)
  const clean = hash.startsWith("0x") ? hash.slice(2) : hash;
  // Pad or truncate to 128 hex chars
  const padded = clean.padEnd(128, "0").slice(0, 128);

  const pairs: number[] = [];
  for (let i = 0; i < padded.length; i += 2) {
    const hex = padded.slice(i, i + 2);
    pairs.push(parseInt(hex, 16));
  }
  return pairs;
}

function generateSigilPoints(bytePairs: number[], center: number, minRadius: number, maxRadius: number): Point[] {
  return bytePairs.map((byte) => {
    const angle = (byte / 255) * Math.PI * 2;
    const radius = minRadius + (byte / 255) * (maxRadius - minRadius);
    return {
      x: center + Math.cos(angle) * radius,
      y: center + Math.sin(angle) * radius,
    };
  });
}

export default function AnteStamp({ hash, size = 100 }: AnteStampProps) {
  const points = useMemo(() => {
    const bytePairs = hexToBytePairs(hash);
    const center = 100;
    const minRadius = 25;
    const maxRadius = 80;
    return generateSigilPoints(bytePairs, center, minRadius, maxRadius);
  }, [hash]);

  // Build path data connecting consecutive points
  const pathData = useMemo(() => {
    if (points.length === 0) return "";
    const segments = points.map((p, i) => {
      if (i === 0) return `M ${p.x.toFixed(2)} ${p.y.toFixed(2)}`;
      return `L ${p.x.toFixed(2)} ${p.y.toFixed(2)}`;
    });
    // Close the loop back to the first point
    segments.push(`L ${points[0].x.toFixed(2)} ${points[0].y.toFixed(2)}`);
    return segments.join(" ");
  }, [points]);

  // Generate unique IDs for this instance
  const gradientId = useMemo(() => `ante-grad-${hash.slice(0, 12)}`, [hash]);
  const circleId = useMemo(() => `ante-circle-${hash.slice(0, 12)}`, [hash]);

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 200 200"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label={`Sigil for hash ${hash.slice(0, 8)}...`}
    >
      <defs>
        {/* Gold to pink gradient */}
        <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#E8B854" />
          <stop offset="100%" stopColor="#FF3D7E" />
        </linearGradient>
        {/* Subtle glow filter */}
        <filter id={`${gradientId}-glow`} x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="1.5" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Border circle */}
      <circle
        cx="100"
        cy="100"
        r="90"
        fill="none"
        stroke={`url(#${gradientId})`}
        strokeWidth="1"
        opacity="0.4"
        id={circleId}
      />

      {/* Inner decorative circle */}
      <circle
        cx="100"
        cy="100"
        r="20"
        fill="none"
        stroke={`url(#${gradientId})`}
        strokeWidth="0.5"
        opacity="0.25"
      />

      {/* Sigil path */}
      <path
        d={pathData}
        fill="none"
        stroke={`url(#${gradientId})`}
        strokeWidth="0.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.7"
        filter={`url(#${gradientId}-glow)`}
      />

      {/* Data points */}
      {points.map((p, i) => (
        <circle
          key={i}
          cx={p.x.toFixed(2)}
          cy={p.y.toFixed(2)}
          r="1"
          fill="#E8B854"
          opacity="0.6"
        />
      ))}
    </svg>
  );
}

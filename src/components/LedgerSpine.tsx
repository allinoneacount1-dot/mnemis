"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface LedgerEntry {
  id: number;
  direction: string;
  outcome: string | null;
  confidence: number;
  asset: string;
  sealed_at: string;
}

interface LedgerSpineProps {
  entries: LedgerEntry[];
}

const BATCH_SIZE = 20;

function getStatus(outcome: string | null): "correct" | "incorrect" | "pending" {
  if (outcome === null) return "pending";
  const lower = outcome.toLowerCase();
  if (lower === "correct" || lower === "win" || lower === "success" || lower === "resolved") {
    return "correct";
  }
  if (lower === "incorrect" || lower === "loss" || lower === "fail" || lower === "wrong") {
    return "incorrect";
  }
  return "pending";
}

function formatTimestamp(iso: string): string {
  try {
    const d = new Date(iso);
    return d.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  } catch {
    return iso;
  }
}

function NodeIcon({ status }: { status: "correct" | "incorrect" | "pending" }) {
  const config = {
    correct: { icon: "✓", color: "#4ADE80", label: "Correct" },
    incorrect: { icon: "✗", color: "#FF3D7E", label: "Incorrect" },
    pending: { icon: "—", color: "#E8B854", label: "Pending" },
  }[status];

  return (
    <span
      className="inline-flex items-center justify-center w-5 h-5 rounded-full text-xs font-bold shrink-0"
      style={{
        backgroundColor: `${config.color}20`,
        color: config.color,
        border: `1px solid ${config.color}50`,
      }}
      aria-label={config.label}
      title={config.label}
    >
      {config.icon}
    </span>
  );
}

export default function LedgerSpine({ entries }: LedgerSpineProps) {
  const [visibleCount, setVisibleCount] = useState(Math.min(BATCH_SIZE, entries.length));

  const visibleEntries = entries.slice(0, visibleCount);
  const hasMore = visibleCount < entries.length;

  const handleLoadMore = () => {
    setVisibleCount((prev) => Math.min(prev + BATCH_SIZE, entries.length));
  };

  if (entries.length === 0) {
    return (
      <div
        className="text-center py-8"
        style={{ color: "var(--text-muted, #8A8A9E)" }}
      >
        No ledger entries yet.
      </div>
    );
  }

  return (
    <div className="relative">
      {/* Vertical spine line */}
      <div
        className="absolute left-[23px] top-0 bottom-0 w-px"
        style={{
          background: "linear-gradient(to bottom, var(--border-hairline, #23232F), var(--gold-verified, #E8B854) 30%, var(--pink-live, #FF3D7E) 70%, var(--border-hairline, #23232F))",
          opacity: 0.4,
        }}
      />

      <AnimatePresence mode="popLayout">
        {visibleEntries.map((entry, index) => {
          const status = getStatus(entry.outcome);
          const isLast = index === visibleEntries.length - 1;

          return (
            <motion.div
              key={entry.id}
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 12 }}
              transition={{ duration: 0.3, delay: index * 0.03 }}
              className={`relative flex items-start gap-3 ${isLast ? "" : "pb-5"}`}
            >
              {/* Node circle on the spine */}
              <div className="relative z-10 flex items-center justify-center shrink-0">
                <motion.div
                  className="w-[47px] h-[47px] flex items-center justify-center rounded-full"
                  style={{
                    background: "var(--bg-surface, #11111A)",
                    border: "1px solid var(--border-hairline, #23232F)",
                  }}
                  whileHover={{
                    borderColor:
                      status === "correct"
                        ? "#4ADE80"
                        : status === "incorrect"
                          ? "#FF3D7E"
                          : "#E8B854",
                  }}
                >
                  <NodeIcon status={status} />
                </motion.div>
              </div>

              {/* Connecting segment to next node */}
              {!isLast && (
                <div
                  className="absolute left-[23px] top-[47px] w-px"
                  style={{
                    height: "20px",
                    background: "var(--border-hairline, #23232F)",
                    transform: "translateX(-0.5px)",
                  }}
                />
              )}

              {/* Entry content */}
              <div className="flex-1 min-w-0 pt-1">
                <div className="flex items-center gap-2 flex-wrap">
                  <span
                    className="text-sm font-medium"
                    style={{
                      color: "var(--text-primary, #ECECF2)",
                      fontFamily: "var(--font-jetbrains-mono), monospace",
                    }}
                  >
                    {entry.asset}
                  </span>
                  <span
                    className="text-xs px-1.5 py-0.5 rounded"
                    style={{
                      backgroundColor:
                        entry.direction === "long"
                          ? "#4ADE8015"
                          : "#FF3D7E15",
                      color: entry.direction === "long" ? "#4ADE80" : "#FF3D7E",
                      fontFamily: "var(--font-jetbrains-mono), monospace",
                      fontSize: "0.65rem",
                      letterSpacing: "0.1em",
                      textTransform: "uppercase",
                    }}
                  >
                    {entry.direction}
                  </span>
                  <span
                    className="text-xs ml-auto"
                    style={{
                      color: "var(--text-muted, #8A8A9E)",
                      fontFamily: "var(--font-jetbrains-mono), monospace",
                    }}
                  >
                    {formatTimestamp(entry.sealed_at)}
                  </span>
                </div>

                {/* Confidence bar */}
                <div className="mt-1.5 flex items-center gap-2">
                  <div
                    className="flex-1 h-1 rounded-full overflow-hidden"
                    style={{ backgroundColor: "var(--bg-surface-2, #1A1A26)" }}
                  >
                    <motion.div
                      className="h-full rounded-full"
                      style={{
                        background:
                          entry.confidence >= 70
                            ? "linear-gradient(90deg, #4ADE80, #E8B854)"
                            : entry.confidence >= 40
                              ? "linear-gradient(90deg, #E8B854, #FF3D7E)"
                              : "#FF3D7E",
                      }}
                      initial={{ width: 0 }}
                      animate={{ width: `${Math.min(100, entry.confidence)}%` }}
                      transition={{ duration: 0.6, delay: 0.2 + index * 0.03 }}
                    />
                  </div>
                  <span
                    className="text-xs w-8 text-right"
                    style={{
                      color:
                        entry.confidence >= 70
                          ? "#4ADE80"
                          : entry.confidence >= 40
                            ? "#E8B854"
                            : "#FF3D7E",
                      fontFamily: "var(--font-jetbrains-mono), monospace",
                    }}
                  >
                    {entry.confidence}%
                  </span>
                </div>
              </div>
            </motion.div>
          );
        })}
      </AnimatePresence>

      {/* Load more button */}
      {hasMore && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="flex justify-center mt-4"
        >
          <button
            onClick={handleLoadMore}
            className="px-4 py-2 text-xs rounded transition-colors cursor-pointer"
            style={{
              color: "var(--gold-verified, #E8B854)",
              border: "1px solid var(--border-hairline, #23232F)",
              backgroundColor: "var(--bg-surface, #11111A)",
              fontFamily: "var(--font-jetbrains-mono), monospace",
              letterSpacing: "0.1em",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = "var(--gold-verified, #E8B854)";
              e.currentTarget.style.backgroundColor = "var(--bg-surface-2, #1A1A26)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = "var(--border-hairline, #23232F)";
              e.currentTarget.style.backgroundColor = "var(--bg-surface, #11111A)";
            }}
          >
            LOAD MORE ({entries.length - visibleCount} REMAINING)
          </button>
        </motion.div>
      )}
    </div>
  );
}

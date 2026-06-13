"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface DecryptTextProps {
  text: string;
  className?: string;
  delay?: number;
}

const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*";

function randomGlyph(): string {
  return GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
}

interface CharacterState {
  char: string;
  resolved: boolean;
  finalChar: string;
}

export default function DecryptText({ text, className = "", delay = 0 }: DecryptTextProps) {
  const containerRef = useRef<HTMLSpanElement>(null);
  const [visible, setVisible] = useState(false);
  const [characters, setCharacters] = useState<CharacterState[]>(() =>
    text.split("").map((char) => ({
      char: randomGlyph(),
      resolved: false,
      finalChar: char,
    }))
  );
  const [started, setStarted] = useState(false);

  // Intersection Observer: trigger when scrolled into view
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !visible) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [visible]);

  // Start the decrypt animation once visible
  useEffect(() => {
    if (!visible) return;

    const startTimeout = setTimeout(() => {
      setStarted(true);
    }, delay);

    return () => clearTimeout(startTimeout);
  }, [visible, delay]);

  // Resolve each character with stagger
  useEffect(() => {
    if (!started) return;

    const staggerMin = 20;
    const staggerMax = 40;

    // Calculate stagger delays for each character
    let cumulativeDelay = 0;
    const charDelays: number[] = text.split("").map((_, i) => {
      if (i === 0) {
        cumulativeDelay = 0;
      } else {
        cumulativeDelay += staggerMin + Math.random() * (staggerMax - staggerMin);
      }
      return cumulativeDelay;
    });

    // Resolve each character at its stagger time
    const timers: NodeJS.Timeout[] = [];
    text.split("").forEach((_, charIndex) => {
      const timer = setTimeout(() => {
        setCharacters((prev) =>
          prev.map((c, i) =>
            i === charIndex ? { ...c, resolved: true, char: c.finalChar } : c
          )
        );
      }, charDelays[charIndex]);
      timers.push(timer);
    });

    return () => timers.forEach(clearTimeout);
  }, [started, text]);

  // Random glyph flickering for unresolved characters
  const [, setTick] = useState(0);

  useEffect(() => {
    if (!started) return;

    const interval = setInterval(() => {
      setCharacters((prev) => {
        const allResolved = prev.every((c) => c.resolved);
        if (allResolved) {
          clearInterval(interval);
          return prev;
        }
        setTick((t) => t + 1);
        return prev.map((c) =>
          c.resolved ? c : { ...c, char: randomGlyph() }
        );
      });
    }, 50);

    return () => clearInterval(interval);
  }, [started]);

  const renderChars = useCallback(() => {
    return characters.map((c, i) => (
      <motion.span
        key={i}
        initial={false}
        animate={
          c.resolved
            ? { opacity: 1, color: "var(--text-primary, #ECECF2)" }
            : { opacity: 0.85 }
        }
        transition={{ duration: 0.1 }}
        className={c.resolved ? "" : "text-[var(--gold-verified,#E8B854)]"}
        style={{ fontFamily: "var(--font-jetbrains-mono), monospace" }}
      >
        {c.char}
      </motion.span>
    ));
  }, [characters]);

  return (
    <span
      ref={containerRef}
      className={`inline-block ${className}`}
      style={{ fontFamily: "var(--font-jetbrains-mono), monospace" }}
    >
      <AnimatePresence>
        {renderChars()}
      </AnimatePresence>
      {!started && (
        <motion.span
          animate={{ opacity: [1, 0, 1] }}
          transition={{ duration: 0.6, repeat: Infinity }}
          className="text-[var(--gold-verified,#E8B854)]"
          style={{ fontFamily: "var(--font-jetbrains-mono), monospace" }}
        >
          █
        </motion.span>
      )}
    </span>
  );
}

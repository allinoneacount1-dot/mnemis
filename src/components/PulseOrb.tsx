"use client";

import { useRef, useEffect, useCallback } from "react";

interface PulseOrbProps {
  confidence: number;
  size?: number;
}

interface Particle {
  // Spherical coordinates
  theta: number;
  phi: number;
  // 3D position after rotation
  x: number;
  y: number;
  z: number;
  // Jitter offsets
  jx: number;
  jy: number;
  jz: number;
  // Base size
  r: number;
  // Phase offset for breathing
  phase: number;
}

const GOLD = { r: 232, g: 184, b: 84 }; // #E8B854
const PINK = { r: 255, g: 61, b: 126 }; // #FF3D7E;

function lerpColor(
  a: { r: number; g: number; b: number },
  b: { r: number; g: number; b: number },
  t: number
) {
  return {
    r: Math.round(a.r + (b.r - a.r) * t),
    g: Math.round(a.g + (b.g - a.g) * t),
    b: Math.round(a.b + (b.b - a.b) * t),
  };
}

function fibonacciSphere(index: number, total: number): { theta: number; phi: number } {
  const goldenRatio = (1 + Math.sqrt(5)) / 2;
  const i = index + 0.5;
  const phi = Math.acos(1 - (2 * i) / total);
  const theta = (2 * Math.PI * i) / goldenRatio;
  return { theta, phi };
}

export default function PulseOrb({ confidence, size = 200 }: PulseOrbProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particlesRef = useRef<Particle[]>([]);
  const animFrameRef = useRef<number>(0);
  const timeRef = useRef<number>(0);

  const PARTICLE_COUNT = 300;
  const BASE_RADIUS = size * 0.35;

  // Normalize confidence to 0-1
  const t = Math.max(0, Math.min(100, confidence)) / 100;

  const initParticles = useCallback(() => {
    const particles: Particle[] = [];
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const { theta, phi } = fibonacciSphere(i, PARTICLE_COUNT);
      particles.push({
        theta,
        phi,
        x: 0,
        y: 0,
        z: 0,
        jx: 0,
        jy: 0,
        jz: 0,
        r: 1 + Math.random() * 1.5,
        phase: Math.random() * Math.PI * 2,
      });
    }
    particlesRef.current = particles;
  }, []);

  useEffect(() => {
    initParticles();
  }, [initParticles]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = typeof window !== "undefined" ? window.devicePixelRatio || 1 : 1;
    canvas.width = size * dpr;
    canvas.height = size * dpr;
    ctx.scale(dpr, dpr);

    const cx = size / 2;
    const cy = size / 2;

    let lastTime = performance.now();

    const animate = (now: number) => {
      const dt = (now - lastTime) / 1000;
      lastTime = now;
      timeRef.current += dt;
      const time = timeRef.current;

      ctx.clearRect(0, 0, size, size);

      // Breathing parameters - slow pulse
      const breatheSpeed = 0.8;
      const breatheAmount = 0.08 + (1 - t) * 0.04; // Low confidence breathes more erratically
      const breathe = 1 + Math.sin(time * breatheSpeed) * breatheAmount;

      // Rotation angles
      const rotY = time * 0.3;
      const rotX = Math.sin(time * 0.15) * 0.3;

      const cosRY = Math.cos(rotY);
      const sinRY = Math.sin(rotY);
      const cosRX = Math.cos(rotX);
      const sinRX = Math.sin(rotX);

      const currentRadius = BASE_RADIUS * breathe;

      // Jitter parameters - low confidence = more chaotic
      const jitterIntensity = (1 - t) * 12;
      const spreadFactor = 1 + (1 - t) * 0.4; // Low confidence = wider spread

      // Update particle positions with jitter
      for (let i = 0; i < particlesRef.current.length; i++) {
        const p = particlesRef.current[i];

        // Spherical to Cartesian
        const r = currentRadius * spreadFactor;
        const baseX = r * Math.sin(p.phi) * Math.cos(p.theta);
        const baseY = r * Math.cos(p.phi);
        const baseZ = r * Math.sin(p.phi) * Math.sin(p.theta);

        // Perlin-like jitter using sin/cos combinations
        if (jitterIntensity > 0) {
          const jSeed = i * 0.1;
          p.jx =
            Math.sin(time * 3.7 + jSeed) * jitterIntensity +
            Math.sin(time * 7.1 + jSeed * 2) * jitterIntensity * 0.5;
          p.jy =
            Math.cos(time * 4.1 + jSeed) * jitterIntensity +
            Math.cos(time * 6.3 + jSeed * 2) * jitterIntensity * 0.5;
          p.jz =
            Math.sin(time * 5.3 + jSeed) * jitterIntensity * 0.5;
        } else {
          p.jx *= 0.95;
          p.jy *= 0.95;
          p.jz *= 0.95;
        }

        // Apply jitter
        const jx = baseX + p.jx;
        const jy = baseY + p.jy;
        const jz = baseZ + p.jz;

        // Rotate around Y axis
        const rx = jx * cosRY + jz * sinRY;
        const rz = -jx * sinRY + jz * cosRY;

        // Rotate around X axis
        const ry = jy * cosRX - rz * sinRX;
        const finalZ = jy * sinRX + rz * cosRX;

        p.x = rx;
        p.y = ry;
        p.z = finalZ;
      }

      // Sort by z for depth rendering (back to front)
      const sorted = [...particlesRef.current].sort((a, b) => a.z - b.z);

      for (let i = 0; i < sorted.length; i++) {
        const p = sorted[i];

        // Depth factor for opacity and size
        const depthNorm = (p.z + currentRadius) / (2 * currentRadius); // 0-1
        const depthAlpha = 0.3 + depthNorm * 0.7;
        const depthScale = 0.5 + depthNorm * 0.5;

        // Breathing phase per particle
        const phaseBreath = Math.sin(time * 1.2 + p.phase) * 0.15;

        // Color interpolation based on confidence
        const color = lerpColor(PINK, GOLD, t);

        // Jitter adds a slight color variation
        const jitterColorShift = (1 - t) * 0.3;
        const jFactor =
          (Math.sin(time * 5 + p.phase) * 0.5 + 0.5) * jitterColorShift;
        const finalColor = lerpColor(color, PINK, jFactor);

        const alpha = depthAlpha * (0.6 + t * 0.4);
        const pr = p.r * depthScale * (1 + phaseBreath) * (0.8 + t * 0.2);

        ctx.beginPath();
        ctx.arc(cx + p.x, cy + p.y, Math.max(0.5, pr), 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${finalColor.r}, ${finalColor.g}, ${finalColor.b}, ${alpha})`;
        ctx.fill();

        // Glow for high-confidence front particles
        if (t > 0.6 && depthNorm > 0.7) {
          const glowAlpha = (t - 0.6) * 0.5 * (depthNorm - 0.7) * 3;
          ctx.beginPath();
          ctx.arc(cx + p.x, cy + p.y, pr * 3, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${finalColor.r}, ${finalColor.g}, ${finalColor.b}, ${glowAlpha})`;
          ctx.fill();
        }
      }

      animFrameRef.current = requestAnimationFrame(animate);
    };

    animFrameRef.current = requestAnimationFrame(animate);

    return () => {
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [canvasRef, particlesRef, animFrameRef, timeRef, confidence, size, t, BASE_RADIUS, GOLD, PINK, lerpColor, initParticles]);

  return (
    <canvas
      ref={canvasRef}
      style={{
        width: size,
        height: size,
        display: "block",
      }}
      aria-label={`Confidence orb showing ${confidence}% confidence`}
      role="img"
    />
  );
}

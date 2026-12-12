"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  color: string;
}

const PARTICLE_COLORS = ["#58E6FF", "#527BFF", "#9B70FF", "#FF806B", "#F5F5F7"];

export function BackgroundGrid() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId = 0;
    let width = 0;
    let height = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    const count = width < 768 ? 22 : 42;
    const particles: Particle[] = Array.from({ length: count }, (_, idx) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.22,
      vy: (Math.random() - 0.5) * 0.18 - 0.04,
      size: Math.random() * 1.6 + 0.7,
      alpha: Math.random() * 0.45 + 0.15,
      color: PARTICLE_COLORS[idx % PARTICLE_COLORS.length],
    }));

    const render = () => {
      if (document.hidden) {
        animationFrameId = window.requestAnimationFrame(render);
        return;
      }

      ctx.clearRect(0, 0, width, height);

      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < -10) p.x = width + 10;
        if (p.x > width + 10) p.x = -10;
        if (p.y < -10) p.y = height + 10;
        if (p.y > height + 10) p.y = -10;

        ctx.globalAlpha = p.alpha;
        ctx.fillStyle = p.color;
        ctx.fillRect(p.x, p.y, p.size, p.size);
      }

      animationFrameId = window.requestAnimationFrame(render);
    };

    animationFrameId = window.requestAnimationFrame(render);
    window.addEventListener("resize", resize);

    return () => {
      window.cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", resize);
    };
  }, [reducedMotion]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden bg-[#08090D]"
    >
      {/* Primary architectural grid */}
      <div className="tech-grid-bg absolute inset-0 opacity-85" />

      {/* Subtle ambient studio lighting pools */}
      <div
        className="animate-pulse-slow absolute top-[18%] left-1/2 h-[540px] w-[540px] -translate-x-1/2 rounded-full blur-[130px] sm:h-[680px] sm:w-[680px]"
        style={{
          background:
            "radial-gradient(circle, rgba(82,123,255,0.22) 0%, rgba(88,230,255,0.12) 38%, rgba(155,112,255,0.08) 65%, transparent 78%)",
        }}
      />

      <div
        className="absolute top-[22%] right-[12%] h-[340px] w-[340px] rounded-full blur-[120px]"
        style={{
          background:
            "radial-gradient(circle, rgba(155,112,255,0.16) 0%, transparent 72%)",
        }}
      />

      <div
        className="absolute bottom-[12%] left-[8%] h-[320px] w-[320px] rounded-full blur-[120px]"
        style={{
          background:
            "radial-gradient(circle, rgba(255,128,107,0.09) 0%, transparent 72%)",
        }}
      />

      {/* Structural vertical & horizontal HUD guide rails */}
      <div className="absolute inset-y-0 left-6 hidden w-px bg-white/[0.06] lg:block" />
      <div className="absolute inset-y-0 right-6 hidden w-px bg-white/[0.06] lg:block" />
      <div className="absolute inset-x-0 top-[72px] h-px bg-white/[0.06]" />
      <div className="absolute inset-x-0 bottom-0 h-px bg-white/[0.08]" />

      {/* Corner calibration brackets */}
      <div className="absolute top-22 left-6 hidden h-6 w-6 border-t border-l border-[#58E6FF]/45 lg:block" />
      <div className="absolute top-22 right-6 hidden h-6 w-6 border-t border-r border-[#9B70FF]/45 lg:block" />
      <div className="absolute bottom-6 left-6 hidden h-6 w-6 border-b border-l border-[#FF806B]/40 lg:block" />
      <div className="absolute right-6 bottom-6 hidden h-6 w-6 border-r border-b border-[#58E6FF]/45 lg:block" />

      {/* Lightweight particle canvas */}
      {!reducedMotion ? (
        <canvas
          ref={canvasRef}
          className="absolute inset-0 h-full w-full opacity-75"
        />
      ) : null}

      {/* Vignette edge framing */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at 50% 42%, transparent 35%, rgba(8,9,13,0.72) 85%, #08090D 100%)",
        }}
      />
    </div>
  );
}

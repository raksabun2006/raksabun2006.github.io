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

const PARTICLE_COLORS = ["#0284C7", "#2563EB", "#7C3AED", "#EA580C", "#0B0E17"];

export function BackgroundGrid() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const spotlightRef = useRef<HTMLDivElement | null>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion) return;

    const handlePointerMove = (e: PointerEvent) => {
      if (!spotlightRef.current) return;
      spotlightRef.current.style.setProperty("--mx", `${e.clientX}px`);
      spotlightRef.current.style.setProperty("--my", `${e.clientY}px`);
    };

    window.addEventListener("pointermove", handlePointerMove, {
      passive: true,
    });
    return () => window.removeEventListener("pointermove", handlePointerMove);
  }, [reducedMotion]);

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

    const count = width < 768 ? 18 : 34;
    const particles: Particle[] = Array.from({ length: count }, (_, idx) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.2,
      vy: (Math.random() - 0.5) * 0.16 - 0.04,
      size: Math.random() * 1.8 + 0.8,
      alpha: Math.random() * 0.35 + 0.12,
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
      className="pointer-events-none absolute inset-0 overflow-hidden bg-[#F8FAFC]"
    >
      {/* Primary architectural blueprint grid */}
      <div className="tech-grid-bg absolute inset-0 opacity-90" />

      {/* Interactive mouse-reactive iridescent studio spotlight */}
      {!reducedMotion ? (
        <div
          ref={spotlightRef}
          className="absolute inset-0 transition-opacity duration-300"
          style={{
            background:
              "radial-gradient(520px circle at var(--mx, 50%) var(--my, 45%), rgba(14,165,233,0.11), rgba(124,58,237,0.06) 40%, transparent 72%)",
          }}
        />
      ) : null}

      {/* Central luminous halo framing the 3D sculpture */}
      <div
        className="animate-pulse-slow absolute top-[14%] left-1/2 h-[500px] w-[500px] -translate-x-1/2 rounded-full blur-[100px] sm:h-[620px] sm:w-[620px]"
        style={{
          background:
            "radial-gradient(circle, rgba(14,165,233,0.16) 0%, rgba(37,99,235,0.09) 42%, rgba(124,58,237,0.08) 68%, transparent 80%)",
        }}
      />

      <div
        className="absolute top-[20%] right-[10%] h-[340px] w-[340px] rounded-full blur-[110px]"
        style={{
          background:
            "radial-gradient(circle, rgba(124,58,237,0.11) 0%, transparent 72%)",
        }}
      />

      <div
        className="absolute bottom-[10%] left-[8%] h-[320px] w-[320px] rounded-full blur-[110px]"
        style={{
          background:
            "radial-gradient(circle, rgba(234,88,12,0.07) 0%, transparent 72%)",
        }}
      />

      {/* Structural vertical & horizontal HUD guide rails */}
      <div className="absolute inset-y-0 left-6 hidden w-px bg-slate-900/[0.08] lg:block" />
      <div className="absolute inset-y-0 right-6 hidden w-px bg-slate-900/[0.08] lg:block" />
      <div className="absolute inset-x-0 top-[72px] h-px bg-slate-900/[0.07]" />
      <div className="absolute inset-x-0 bottom-0 h-px bg-slate-900/[0.09]" />

      {/* Corner calibration brackets */}
      <div className="absolute top-22 left-6 hidden h-6 w-6 border-t-2 border-l-2 border-[#0284C7]/60 lg:block" />
      <div className="absolute top-22 right-6 hidden h-6 w-6 border-t-2 border-r-2 border-[#7C3AED]/60 lg:block" />
      <div className="absolute bottom-6 left-6 hidden h-6 w-6 border-b-2 border-l-2 border-[#EA580C]/55 lg:block" />
      <div className="absolute right-6 bottom-6 hidden h-6 w-6 border-r-2 border-b-2 border-[#0284C7]/60 lg:block" />

      {/* Lightweight particle canvas */}
      {!reducedMotion ? (
        <canvas
          ref={canvasRef}
          className="absolute inset-0 h-full w-full opacity-75"
        />
      ) : null}

      {/* Soft white studio vignette edge framing */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at 50% 44%, transparent 38%, rgba(248,250,252,0.72) 86%, #F8FAFC 100%)",
        }}
      />
    </div>
  );
}

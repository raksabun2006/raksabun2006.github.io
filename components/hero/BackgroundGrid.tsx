"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";

interface MeshNode {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
}

const NODE_COLORS = ["#0284C7", "#2563EB", "#7C3AED", "#EA580C", "#0B0E17"];

export function BackgroundGrid() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const spotlightRef = useRef<HTMLDivElement | null>(null);
  const coordRef = useRef<HTMLSpanElement | null>(null);
  const pointerRef = useRef({ x: -9999, y: -9999, active: false });
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion) return;

    const handlePointerMove = (e: PointerEvent) => {
      pointerRef.current.x = e.clientX;
      pointerRef.current.y = e.clientY;
      pointerRef.current.active = true;

      if (spotlightRef.current) {
        spotlightRef.current.style.setProperty("--mx", `${e.clientX}px`);
        spotlightRef.current.style.setProperty("--my", `${e.clientY}px`);
      }
      if (coordRef.current) {
        const rx = String(Math.round(e.clientX)).padStart(4, "0");
        const ry = String(Math.round(e.clientY)).padStart(4, "0");
        coordRef.current.textContent = `X:${rx} // Y:${ry}`;
      }
    };

    const handlePointerLeave = () => {
      pointerRef.current.active = false;
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("pointerleave", handlePointerLeave);
    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerleave", handlePointerLeave);
    };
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

    const count = width < 768 ? 22 : 44;
    const nodes: MeshNode[] = Array.from({ length: count }, (_, idx) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.24,
      vy: (Math.random() - 0.5) * 0.2 - 0.03,
      size: Math.random() * 1.8 + 1.1,
      color: NODE_COLORS[idx % NODE_COLORS.length],
    }));

    const render = () => {
      if (document.hidden) {
        animationFrameId = window.requestAnimationFrame(render);
        return;
      }

      ctx.clearRect(0, 0, width, height);

      const rect = canvas.getBoundingClientRect();
      const px = pointerRef.current.x - rect.left;
      const py = pointerRef.current.y - rect.top;
      const pointerActive =
        pointerRef.current.active && py >= -40 && py <= height + 40;

      // Update nodes & draw subtle cursor-reactive microservice constellation
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        n.x += n.vx;
        n.y += n.vy;

        if (n.x < -12) n.x = width + 12;
        if (n.x > width + 12) n.x = -12;
        if (n.y < -12) n.y = height + 12;
        if (n.y > height + 12) n.y = -12;

        // Subtle node-to-node links near cursor
        if (pointerActive) {
          const dMouse = Math.hypot(n.x - px, n.y - py);
          if (dMouse < 185) {
            const alpha = (1 - dMouse / 185) * 0.28;
            ctx.strokeStyle = `rgba(2, 132, 199, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(px, py);
            ctx.stroke();

            // Connect nearby sibling nodes inside the cursor aura
            for (let j = i + 1; j < nodes.length; j++) {
              const m = nodes[j];
              const dPair = Math.hypot(n.x - m.x, n.y - m.y);
              if (dPair < 130) {
                const pairAlpha = (1 - dPair / 130) * (1 - dMouse / 185) * 0.26;
                ctx.strokeStyle = `rgba(124, 58, 237, ${pairAlpha.toFixed(3)})`;
                ctx.beginPath();
                ctx.moveTo(n.x, n.y);
                ctx.lineTo(m.x, m.y);
                ctx.stroke();
              }
            }
          }
        }

        // Crisp square node glyph
        ctx.globalAlpha = 0.42;
        ctx.fillStyle = n.color;
        ctx.fillRect(n.x - n.size / 2, n.y - n.size / 2, n.size, n.size);
        ctx.globalAlpha = 1;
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
              "radial-gradient(540px circle at var(--mx, 50%) var(--my, 45%), rgba(14,165,233,0.12), rgba(124,58,237,0.06) 42%, transparent 72%)",
          }}
        />
      ) : null}

      {/* Central luminous studio bloom framing the 3D sculpture */}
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

      {/* Live cursor spatial telemetry coordinate in bottom-left margin */}
      {!reducedMotion ? (
        <span
          ref={coordRef}
          className="absolute bottom-2.5 left-10 hidden font-mono text-[9px] tracking-[0.24em] text-[#94A3B8] lg:block"
        >
          X:0000 // Y:0000
        </span>
      ) : null}

      {/* Interactive constellation canvas */}
      {!reducedMotion ? (
        <canvas
          ref={canvasRef}
          className="absolute inset-0 h-full w-full opacity-90"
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

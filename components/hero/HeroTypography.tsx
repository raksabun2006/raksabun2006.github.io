"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { SITE_PROFILE, type HeroPillar } from "@/data/profile";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { MOTION_EASE } from "@/lib/animations";
import { cn } from "@/lib/utils";

const ACCENT_CONFIG: Record<
  HeroPillar["accent"],
  {
    dot: string;
    bar: string;
    tag: string;
    period: string;
    strokeClass: string;
    fillGradient: string;
  }
> = {
  cyan: {
    dot: "bg-[#0284C7]",
    bar: "bg-[#0284C7]",
    tag: "text-[#0284C7] border-[#0284C7]/25 bg-[#0284C7]/[0.06]",
    period: "text-[#0284C7]",
    strokeClass: "text-[#0B0E17]",
    fillGradient: "from-[#0B0E17] to-[#0284C7]",
  },
  blue: {
    dot: "bg-[#2563EB]",
    bar: "bg-[#2563EB]",
    tag: "text-[#2563EB] border-[#2563EB]/25 bg-[#2563EB]/[0.06]",
    period: "text-[#2563EB]",
    strokeClass: "text-stroke-cyan",
    fillGradient: "from-[#0284C7] via-[#2563EB] to-[#0B0E17]",
  },
  purple: {
    dot: "bg-[#7C3AED]",
    bar: "bg-[#7C3AED]",
    tag: "text-[#7C3AED] border-[#7C3AED]/25 bg-[#7C3AED]/[0.06]",
    period: "text-[#7C3AED]",
    strokeClass: "text-stroke-purple",
    fillGradient: "from-[#7C3AED] via-[#2563EB] to-[#0B0E17]",
  },
};

export function HeroTypography() {
  const { subHeadline, headlinePillars } = SITE_PROFILE.hero;
  const reducedMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const currentIndex = hoveredIndex ?? activeIndex;
  const currentPillar = headlinePillars[currentIndex];
  const currentStyle = ACCENT_CONFIG[currentPillar.accent];

  useEffect(() => {
    if (reducedMotion || hoveredIndex !== null) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % headlinePillars.length);
    }, 3800);
    return () => window.clearInterval(timer);
  }, [reducedMotion, hoveredIndex, headlinePillars.length]);

  return (
    <div
      data-hero-typography
      className="pointer-events-auto relative max-w-[540px] select-none"
    >
      {/* Top Manifesto Eyebrow with Live Index */}
      <div className="mb-3 flex items-center gap-3">
        <span
          aria-hidden="true"
          className="h-[1.5px] w-8 bg-gradient-to-r from-[#0284C7] via-[#7C3AED] to-transparent sm:w-10"
        />
        <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.3em] text-[#475569] sm:text-[11px]">
          {subHeadline}
        </p>
        <span className="hidden font-mono text-[10px] tracking-[0.2em] text-[#94A3B8] sm:inline">
          {`[ ${currentPillar.code} / 03 ]`}
        </span>
      </div>

      {/* Interactive Stair-Step Architectural Display Headline */}
      <div
        role="group"
        aria-label="Engineering manifesto: Code, Scale, Impact"
        className="flex flex-col gap-0.5 leading-[0.9] tracking-[-0.045em]"
      >
        {headlinePillars.map((pillar, idx) => {
          const isActive = idx === currentIndex;
          const style = ACCENT_CONFIG[pillar.accent];

          return (
            <button
              key={pillar.code}
              type="button"
              onMouseEnter={() => setHoveredIndex(idx)}
              onMouseLeave={() => setHoveredIndex(null)}
              onFocus={() => setHoveredIndex(idx)}
              onBlur={() => setHoveredIndex(null)}
              onClick={() => setActiveIndex(idx)}
              data-hero-word
              className="group flex items-baseline gap-3 text-left transition-transform duration-300 ease-out hover:translate-x-1.5 focus-visible:translate-x-1.5 cursor-pointer"
            >
              {/* Index tick beside word */}
              <span
                className={cn(
                  "hidden w-6 shrink-0 font-mono text-[10px] font-semibold tracking-[0.18em] transition-colors duration-300 sm:inline-block",
                  isActive ? "text-[#0B0E17]" : "text-[#94A3B8]"
                )}
              >
                {pillar.code}
              </span>

              {/* Sculptural Display Word with crisp fill / architectural outline */}
              <span className="relative inline-block text-[2.95rem] font-extrabold uppercase sm:text-[4rem] lg:text-[4.6rem] xl:text-[5.25rem]">
                {idx === 0 ? (
                  <span
                    className={cn(
                      "transition-colors duration-300",
                      isActive
                        ? "text-[#0B0E17]"
                        : "text-[#0B0E17]/80 group-hover:text-[#0B0E17]"
                    )}
                  >
                    {pillar.word}
                    <span className={style.period}>.</span>
                  </span>
                ) : (
                  <span className="relative inline-block">
                    {/* Crisp razor-sharp outline base */}
                    <span
                      className={cn(
                        "block transition-opacity duration-300",
                        style.strokeClass,
                        isActive ? "opacity-20" : "opacity-90"
                      )}
                    >
                      {pillar.word}.
                    </span>

                    {/* Smooth architectural ink fill overlay when active/hovered */}
                    <span
                      aria-hidden="true"
                      className={cn(
                        "pointer-events-none absolute inset-0 overflow-hidden bg-gradient-to-r bg-clip-text text-transparent transition-all duration-500 ease-out",
                        style.fillGradient
                      )}
                      style={{
                        clipPath: isActive
                          ? "inset(0 0% 0 0)"
                          : "inset(0 100% 0 0)",
                      }}
                    >
                      {pillar.word}.
                    </span>
                  </span>
                )}
              </span>

              {/* Inline micro-tag on larger screens */}
              <span
                className={cn(
                  "hidden shrink-0 border px-2 py-0.5 font-mono text-[9px] font-semibold uppercase tracking-[0.2em] transition-all duration-300 md:inline-block",
                  isActive
                    ? cn(style.tag, "translate-y-[-0.45rem] opacity-100")
                    : "translate-y-[-0.2rem] border-transparent text-[#94A3B8] opacity-55 group-hover:opacity-90"
                )}
              >
                {pillar.tag}
              </span>
            </button>
          );
        })}
      </div>

      {/* Live Manifesto Meaning Readout Strip */}
      <div className="mt-4 max-w-[440px] border-t border-slate-900/[0.1] pt-3">
        <div className="flex items-start gap-3">
          <span
            aria-hidden="true"
            className={cn(
              "mt-1.5 h-2 w-2 shrink-0 transition-colors duration-300",
              currentStyle.dot
            )}
          />
          <div className="min-h-[2.5rem] flex-1">
            <AnimatePresence mode="wait">
              <motion.p
                key={currentPillar.code}
                initial={reducedMotion ? false : { opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reducedMotion ? undefined : { opacity: 0, y: -6 }}
                transition={{ duration: 0.28, ease: MOTION_EASE }}
                className="text-xs leading-relaxed font-medium text-[#334155] sm:text-[13px]"
              >
                <span className="mr-2 font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-[#0B0E17]">
                  {currentPillar.tag} —
                </span>
                {currentPillar.meaning}
              </motion.p>
            </AnimatePresence>
          </div>
        </div>

        {/* Interactive pillar progress bars */}
        <div className="mt-3 flex items-center gap-2">
          {headlinePillars.map((pillar, idx) => {
            const isActive = idx === currentIndex;
            const style = ACCENT_CONFIG[pillar.accent];
            return (
              <button
                key={pillar.code}
                type="button"
                aria-label={`Highlight ${pillar.word}: ${pillar.tag}`}
                onClick={() => setActiveIndex(idx)}
                className={cn(
                  "h-[3px] transition-all duration-300 cursor-pointer",
                  isActive ? cn("w-14", style.bar) : "w-5 bg-slate-900/15 hover:bg-slate-900/35"
                )}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
}

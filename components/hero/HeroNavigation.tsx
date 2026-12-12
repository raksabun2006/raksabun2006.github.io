"use client";

import { ArrowDown } from "lucide-react";
import { scrollToHash } from "@/lib/animations";

/**
 * Compact telemetry strip & scroll cue positioned along the hero perimeter.
 */
export function HeroNavigation() {
  return (
    <div
      data-hero-scroll-cue
      className="pointer-events-auto flex items-center justify-between gap-4 border-t border-slate-900/[0.08] pt-4 lg:border-t-0 lg:pt-0"
    >
      <div className="hidden items-center gap-3 font-mono text-[10px] font-medium uppercase tracking-[0.22em] text-[#64748B] sm:flex lg:hidden">
        <span className="h-1.5 w-1.5 bg-[#0284C7]" />
        <span>INTERACTIVE 3D STAGE</span>
      </div>

      <button
        type="button"
        onClick={() => scrollToHash("#about")}
        aria-label="Scroll down to About section"
        className="group ml-auto inline-flex items-center gap-2.5 border border-slate-900/12 bg-white/90 px-3.5 py-2 font-mono text-[10px] font-medium uppercase tracking-[0.24em] text-[#475569] shadow-xs backdrop-blur-md transition-all duration-300 hover:border-[#0284C7] hover:text-[#0B0E17] cursor-pointer"
      >
        <span>SCROLL TO EXPLORE</span>
        <ArrowDown className="h-3.5 w-3.5 text-[#0284C7] transition-transform duration-300 group-hover:translate-y-0.5" />
      </button>
    </div>
  );
}

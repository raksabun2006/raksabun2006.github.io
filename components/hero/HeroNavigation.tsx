"use client";

import { ArrowDown } from "lucide-react";
import { scrollToHash } from "@/lib/animations";

/**
 * Compact telemetry strip & scroll cue positioned along the hero perimeter.
 * Complements the sticky top Navbar without duplicating primary nav controls.
 */
export function HeroNavigation() {
  return (
    <div
      data-hero-scroll-cue
      className="pointer-events-auto flex items-center justify-between gap-4 border-t border-white/[0.08] pt-4 lg:border-t-0 lg:pt-0"
    >
      <div className="hidden items-center gap-3 font-mono text-[10px] uppercase tracking-[0.22em] text-[#666C7C] sm:flex lg:hidden">
        <span className="h-1.5 w-1.5 bg-[#58E6FF]" />
        <span>INTERACTIVE 3D STAGE</span>
      </div>

      <button
        type="button"
        onClick={() => scrollToHash("#about")}
        aria-label="Scroll down to About section"
        className="group ml-auto inline-flex items-center gap-2.5 border border-white/10 bg-[#111319]/80 px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.24em] text-[#A1A6B4] backdrop-blur-md transition-all duration-300 hover:border-[#58E6FF]/60 hover:text-[#F5F5F7] cursor-pointer"
      >
        <span>SCROLL TO EXPLORE</span>
        <ArrowDown className="h-3.5 w-3.5 text-[#58E6FF] transition-transform duration-300 group-hover:translate-y-0.5" />
      </button>
    </div>
  );
}

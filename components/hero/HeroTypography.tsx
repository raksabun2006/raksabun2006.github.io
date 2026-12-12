"use client";

import { SITE_PROFILE } from "@/data/profile";

export function HeroTypography() {
  const { subHeadline, headlineLines } = SITE_PROFILE.hero;

  return (
    <div data-hero-typography className="pointer-events-none select-none">
      {/* Geometric sub-label */}
      <div className="mb-3 flex items-center gap-3">
        <span
          aria-hidden="true"
          className="h-[1.5px] w-8 bg-gradient-to-r from-[#0284C7] to-transparent sm:w-12"
        />
        <p className="font-mono text-[10px] font-medium uppercase tracking-[0.3em] text-[#475569] sm:text-xs">
          {subHeadline}
        </p>
      </div>

      {/* Oversized architectural headline */}
      <div className="flex flex-col leading-[0.88] tracking-[-0.04em]">
        <span
          data-hero-word
          className="block text-[3.1rem] font-bold uppercase text-[#0B0E17] sm:text-[4.2rem] lg:text-[4.8rem] xl:text-[5.5rem]"
        >
          {headlineLines[0]}
        </span>
        <span
          data-hero-word
          className="text-stroke-cyan block text-[3.1rem] font-bold uppercase sm:text-[4.2rem] lg:text-[4.8rem] xl:text-[5.5rem]"
        >
          {headlineLines[1]}
        </span>
        <span
          data-hero-word
          className="text-stroke-purple block text-[3.1rem] font-bold uppercase sm:text-[4.2rem] lg:text-[4.8rem] xl:text-[5.5rem]"
        >
          {headlineLines[2]}
        </span>
      </div>

      {/* Decorative architectural accent bar */}
      <div className="mt-4 flex items-center gap-2">
        <span className="h-[2.5px] w-16 bg-[#0284C7]" />
        <span className="h-[2.5px] w-6 bg-[#2563EB]" />
        <span className="h-[2.5px] w-3 bg-[#7C3AED]" />
        <span className="h-[2.5px] w-1.5 bg-[#EA580C]" />
      </div>
    </div>
  );
}

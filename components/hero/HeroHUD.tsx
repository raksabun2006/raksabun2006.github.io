"use client";

import { MapPin, ArrowUpRight, Terminal } from "lucide-react";
import { GitHubIcon } from "@/components/ui/GitHubIcon";
import { SITE_PROFILE, type HeroFocusArea } from "@/data/profile";
import { TechButton } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

const ACCENT_DOT: Record<HeroFocusArea["accent"], string> = {
  cyan: "bg-[#58E6FF] shadow-[0_0_10px_#58E6FF]",
  blue: "bg-[#527BFF] shadow-[0_0_10px_#527BFF]",
  purple: "bg-[#9B70FF] shadow-[0_0_10px_#9B70FF]",
  orange: "bg-[#FF806B] shadow-[0_0_10px_#FF806B]",
};

const ACCENT_HOVER_BORDER: Record<HeroFocusArea["accent"], string> = {
  cyan: "hover:border-[#58E6FF]/50",
  blue: "hover:border-[#527BFF]/50",
  purple: "hover:border-[#9B70FF]/50",
  orange: "hover:border-[#FF806B]/50",
};

export function HeroIntroPanel() {
  const { hero, githubUrl, githubHandle, location, availabilityStatus } =
    SITE_PROFILE;

  return (
    <div
      data-hero-intro
      className="hud-panel pointer-events-auto w-full max-w-[400px] p-5 sm:p-6"
    >
      {/* Top technical eyebrow */}
      <div className="mb-3 flex items-center justify-between border-b border-white/[0.07] pb-2.5">
        <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.26em] text-[#58E6FF]">
          <Terminal className="h-3.5 w-3.5 text-[#58E6FF]" />
          <span>{hero.eyebrow}</span>
        </div>
        <span className="font-mono text-[10px] tracking-[0.2em] text-[#666C7C]">
          ID // 01
        </span>
      </div>

      {/* Main identity */}
      <h1 className="text-2xl font-semibold tracking-[-0.025em] text-[#F5F5F7] sm:text-[1.95rem] sm:leading-tight">
        {hero.greeting}
      </h1>

      <div className="mt-1.5 inline-flex items-center gap-2 border border-[#58E6FF]/30 bg-[#58E6FF]/[0.08] px-2.5 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.24em] text-[#58E6FF]">
        <span className="h-1.5 w-1.5 bg-[#58E6FF]" />
        <span>{hero.role}</span>
      </div>

      {/* Summary */}
      <p className="mt-4 text-sm leading-relaxed text-[#A1A6B4]">
        {hero.summary}
      </p>

      {/* Primary Action Buttons */}
      <div className="mt-5 flex flex-wrap items-center gap-2.5">
        <TechButton href="#projects" variant="primary" size="sm">
          <span>EXPLORE MY WORK</span>
        </TechButton>
        <TechButton href="#contact" variant="secondary" size="sm">
          <span>CONTACT ME</span>
        </TechButton>
      </div>

      {/* Metadata strip */}
      <div className="mt-5 flex flex-col gap-2 border-t border-white/[0.07] pt-3.5 font-mono text-[11px] text-[#A1A6B4]">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <a
            href={githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-1.5 text-[#A1A6B4] transition-colors hover:text-[#58E6FF]"
          >
            <GitHubIcon className="h-3.5 w-3.5 text-[#58E6FF]" />
            <span>github.com/{githubHandle}</span>
            <ArrowUpRight className="h-3 w-3 opacity-60 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 text-[#666C7C]">
          <span className="inline-flex items-center gap-1.5">
            <MapPin className="h-3.5 w-3.5 text-[#9B70FF]" />
            <span>{location}</span>
          </span>

          {availabilityStatus ? (
            <span className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.18em] text-[#58E6FF]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#58E6FF] shadow-[0_0_8px_#58E6FF]" />
              {availabilityStatus}
            </span>
          ) : null}
        </div>
      </div>
    </div>
  );
}

export function HeroTechPanel() {
  const { focusAreas } = SITE_PROFILE.hero;

  return (
    <aside
      data-hero-tech
      aria-label="Core technical focus areas"
      className="hud-panel pointer-events-auto w-full lg:w-[300px]"
    >
      <div className="flex items-center justify-between border-b border-white/[0.08] px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.24em] text-[#666C7C]">
        <span>SYSTEM CAPABILITIES</span>
        <span className="text-[#58E6FF]">04 MODULES</span>
      </div>

      <div className="grid grid-cols-1 divide-y divide-white/[0.07] sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-1 lg:divide-y">
        {focusAreas.map((area, index) => (
          <div
            key={area.id}
            data-hero-tech-item
            className={cn(
              "group relative border-l-2 border-l-transparent px-4 py-3.5 transition-all duration-300 hover:bg-white/[0.03]",
              ACCENT_HOVER_BORDER[area.accent],
              index % 2 === 1 && "sm:border-l sm:border-l-white/[0.07] lg:border-l-2 lg:border-l-transparent"
            )}
          >
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span
                  aria-hidden="true"
                  className={cn(
                    "h-1.5 w-1.5 transition-transform duration-300 group-hover:scale-125",
                    ACCENT_DOT[area.accent]
                  )}
                />
                <span className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-[#F5F5F7] transition-colors group-hover:text-[#58E6FF]">
                  {area.label}
                </span>
              </div>
              <span className="font-mono text-[9px] text-[#666C7C]">
                0{index + 1}
              </span>
            </div>

            <p className="mt-1.5 pl-3.5 font-mono text-[10px] uppercase tracking-[0.16em] text-[#A1A6B4] transition-colors group-hover:text-[#F5F5F7]">
              {area.technologies}
            </p>
          </div>
        ))}
      </div>
    </aside>
  );
}

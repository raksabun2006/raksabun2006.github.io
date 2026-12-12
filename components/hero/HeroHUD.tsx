"use client";

import { MapPin, ArrowUpRight, Terminal } from "lucide-react";
import { GitHubIcon } from "@/components/ui/GitHubIcon";
import { SITE_PROFILE, type HeroFocusArea } from "@/data/profile";
import { TechButton } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

const ACCENT_DOT: Record<HeroFocusArea["accent"], string> = {
  cyan: "bg-[#0284C7] shadow-[0_0_8px_rgba(2,132,199,0.55)]",
  blue: "bg-[#2563EB] shadow-[0_0_8px_rgba(37,99,235,0.55)]",
  purple: "bg-[#7C3AED] shadow-[0_0_8px_rgba(124,58,237,0.55)]",
  orange: "bg-[#EA580C] shadow-[0_0_8px_rgba(234,88,12,0.55)]",
};

const ACCENT_HOVER_BORDER: Record<HeroFocusArea["accent"], string> = {
  cyan: "hover:border-l-[#0284C7]",
  blue: "hover:border-l-[#2563EB]",
  purple: "hover:border-l-[#7C3AED]",
  orange: "hover:border-l-[#EA580C]",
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
      <div className="mb-3 flex items-center justify-between border-b border-slate-900/[0.08] pb-2.5">
        <div className="flex items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-[0.26em] text-[#0284C7]">
          <Terminal className="h-3.5 w-3.5 text-[#0284C7]" />
          <span>{hero.eyebrow}</span>
        </div>
        <span className="font-mono text-[10px] tracking-[0.2em] text-[#64748B]">
          ID // 01
        </span>
      </div>

      {/* Main identity */}
      <h1 className="text-2xl font-semibold tracking-[-0.025em] text-[#0B0E17] sm:text-[1.95rem] sm:leading-tight">
        {hero.greeting}
      </h1>

      <div className="mt-1.5 inline-flex items-center gap-2 border border-[#0284C7]/25 bg-[#0284C7]/[0.07] px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.24em] text-[#0284C7]">
        <span className="h-1.5 w-1.5 bg-[#0284C7]" />
        <span>{hero.role}</span>
      </div>

      {/* Summary */}
      <p className="mt-4 text-sm leading-relaxed text-[#475569]">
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
      <div className="mt-5 flex flex-col gap-2 border-t border-slate-900/[0.08] pt-3.5 font-mono text-[11px] text-[#475569]">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <a
            href={githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-1.5 text-[#334155] transition-colors hover:text-[#0284C7]"
          >
            <GitHubIcon className="h-3.5 w-3.5 text-[#0284C7]" />
            <span>github.com/{githubHandle}</span>
            <ArrowUpRight className="h-3 w-3 opacity-60 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 text-[#64748B]">
          <span className="inline-flex items-center gap-1.5">
            <MapPin className="h-3.5 w-3.5 text-[#7C3AED]" />
            <span>{location}</span>
          </span>

          {availabilityStatus ? (
            <span className="inline-flex items-center gap-1.5 text-[10px] font-medium uppercase tracking-[0.18em] text-[#0284C7]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#0284C7]" />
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
      <div className="flex items-center justify-between border-b border-slate-900/[0.08] px-4 py-2.5 font-mono text-[10px] font-medium uppercase tracking-[0.24em] text-[#64748B]">
        <span>SYSTEM CAPABILITIES</span>
        <span className="text-[#0284C7]">04 MODULES</span>
      </div>

      <div className="grid grid-cols-1 divide-y divide-slate-900/[0.07] sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-1 lg:divide-y">
        {focusAreas.map((area, index) => (
          <div
            key={area.id}
            data-hero-tech-item
            className={cn(
              "group relative border-l-2 border-l-transparent px-4 py-3.5 transition-all duration-300 hover:bg-slate-900/[0.025]",
              ACCENT_HOVER_BORDER[area.accent],
              index % 2 === 1 &&
                "sm:border-l sm:border-l-slate-900/[0.07] lg:border-l-2 lg:border-l-transparent"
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
                <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#0B0E17] transition-colors group-hover:text-[#0284C7]">
                  {area.label}
                </span>
              </div>
              <span className="font-mono text-[9px] text-[#64748B]">
                0{index + 1}
              </span>
            </div>

            <p className="mt-1.5 pl-3.5 font-mono text-[10px] uppercase tracking-[0.16em] text-[#475569] transition-colors group-hover:text-[#0B0E17]">
              {area.technologies}
            </p>
          </div>
        ))}
      </div>
    </aside>
  );
}

"use client";

import Link from "next/link";
import { ArrowUp, Globe, MapPin } from "lucide-react";
import { GitHubIcon } from "@/components/ui/GitHubIcon";
import { NAV_ITEMS, SITE_PROFILE } from "@/data/profile";
import { scrollToHash } from "@/lib/animations";

export function Footer() {
  return (
    <footer className="relative border-t border-white/[0.08] bg-[#08090D]/95">
      <div className="mx-auto max-w-[1440px] px-4 py-12 sm:px-6 lg:px-10">
        <div className="grid gap-10 md:grid-cols-12 md:items-center">
          {/* Brand */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <span className="flex h-6 w-6 items-center justify-center border border-[#58E6FF]/50 bg-[#111319]">
                <span className="h-1.5 w-1.5 bg-[#58E6FF]" />
              </span>
              <span className="font-mono text-sm font-semibold tracking-[0.24em] text-[#F5F5F7]">
                {SITE_PROFILE.brand}
              </span>
            </div>
            <p className="mt-3 max-w-sm text-xs leading-relaxed text-[#A1A6B4]">
              {SITE_PROFILE.fullName} — {SITE_PROFILE.title}. Building reliable
              backend architectures, scalable APIs, and modern digital systems.
            </p>
            <div className="mt-4 flex items-center gap-2 font-mono text-[11px] text-[#666C7C]">
              <MapPin className="h-3.5 w-3.5 text-[#58E6FF]" />
              <span>{SITE_PROFILE.location}</span>
            </div>
          </div>

          {/* Navigation */}
          <div className="flex flex-wrap gap-x-6 gap-y-2 md:col-span-4 md:justify-center">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.id}
                href={`/${item.href}`}
                className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#A1A6B4] transition-colors hover:text-[#58E6FF]"
              >
                {item.label}
              </Link>
            ))}
          </div>

          {/* External Links & Back to top */}
          <div className="flex items-center gap-3 md:col-span-3 md:justify-end">
            <a
              href={SITE_PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="flex h-9 w-9 items-center justify-center border border-white/10 bg-[#111319] text-[#A1A6B4] transition-colors hover:border-[#58E6FF]/60 hover:text-[#58E6FF]"
            >
              <GitHubIcon className="h-4 w-4" />
            </a>
            <a
              href={SITE_PROFILE.portfolioUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Portfolio domain"
              className="flex h-9 w-9 items-center justify-center border border-white/10 bg-[#111319] text-[#A1A6B4] transition-colors hover:border-[#9B70FF]/60 hover:text-[#9B70FF]"
            >
              <Globe className="h-4 w-4" />
            </a>
            <button
              type="button"
              onClick={() => scrollToHash("#home")}
              aria-label="Back to top"
              className="flex h-9 items-center gap-1.5 border border-white/10 bg-[#111319] px-3 font-mono text-[10px] uppercase tracking-[0.2em] text-[#A1A6B4] transition-colors hover:border-[#58E6FF]/60 hover:text-[#F5F5F7] cursor-pointer"
            >
              <ArrowUp className="h-3.5 w-3.5 text-[#58E6FF]" />
              <span>Top</span>
            </button>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-white/[0.06] pt-6 font-mono text-[10px] uppercase tracking-[0.2em] text-[#666C7C] sm:flex-row sm:items-center">
          <span>
            &copy; {new Date().getFullYear()} {SITE_PROFILE.fullName}
            {" // "}
            {SITE_PROFILE.brand}
          </span>
          <span>BUILD. CREATE. INNOVATE.</span>
        </div>
      </div>
    </footer>
  );
}

"use client";

import Link from "next/link";
import { ArrowUp, Code2, Globe, MapPin } from "lucide-react";
import { GitHubIcon } from "@/components/ui/GitHubIcon";
import { NAV_ITEMS, SITE_PROFILE } from "@/data/profile";
import { scrollToHash } from "@/lib/animations";

export function Footer() {
  return (
    <footer className="relative border-t border-slate-900/[0.09] bg-white">
      <div className="mx-auto max-w-[1440px] px-4 py-12 sm:px-6 lg:px-10">
        <div className="grid gap-10 md:grid-cols-12 md:items-center">
          {/* Brand */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <span className="relative flex h-7 w-7 items-center justify-center border border-[#0284C7]/50 bg-[#F8FAFC]">
                <Code2 strokeWidth={2.2} className="h-3.5 w-3.5 text-[#0284C7]" />
                <span
                  aria-hidden="true"
                  className="absolute -top-px -right-px h-1.5 w-1.5 border-t border-r border-[#7C3AED]"
                />
              </span>
              <span className="font-mono text-sm font-semibold tracking-[0.24em] text-[#0B0E17]">
                {SITE_PROFILE.brand}
              </span>
            </div>
            <p className="mt-3 max-w-sm text-xs leading-relaxed text-[#475569]">
              {SITE_PROFILE.fullName} — {SITE_PROFILE.title}. Building reliable
              backend architectures, scalable APIs, and modern digital systems.
            </p>
            <div className="mt-4 flex items-center gap-2 font-mono text-[11px] text-[#64748B]">
              <MapPin className="h-3.5 w-3.5 text-[#0284C7]" />
              <span>{SITE_PROFILE.location}</span>
            </div>
          </div>

          {/* Navigation */}
          <div className="flex flex-wrap gap-x-6 gap-y-2 md:col-span-4 md:justify-center">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.id}
                href={`/${item.href}`}
                className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-[#475569] transition-colors hover:text-[#0284C7]"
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
              className="flex h-9 w-9 items-center justify-center border border-slate-900/12 bg-[#F8FAFC] text-[#475569] transition-colors hover:border-[#0284C7] hover:text-[#0284C7]"
            >
              <GitHubIcon className="h-4 w-4" />
            </a>
            <a
              href={SITE_PROFILE.portfolioUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Portfolio domain"
              className="flex h-9 w-9 items-center justify-center border border-slate-900/12 bg-[#F8FAFC] text-[#475569] transition-colors hover:border-[#7C3AED] hover:text-[#7C3AED]"
            >
              <Globe className="h-4 w-4" />
            </a>
            <button
              type="button"
              onClick={() => scrollToHash("#home")}
              aria-label="Back to top"
              className="flex h-9 items-center gap-1.5 border border-slate-900/12 bg-[#F8FAFC] px-3 font-mono text-[10px] font-medium uppercase tracking-[0.2em] text-[#475569] transition-colors hover:border-[#0284C7] hover:text-[#0B0E17] cursor-pointer"
            >
              <ArrowUp className="h-3.5 w-3.5 text-[#0284C7]" />
              <span>Top</span>
            </button>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-slate-900/[0.08] pt-6 font-mono text-[10px] uppercase tracking-[0.2em] text-[#64748B] sm:flex-row sm:items-center">
          <span>
            &copy; {new Date().getFullYear()} {SITE_PROFILE.fullName}
            {" // "}
            {SITE_PROFILE.brand}
          </span>
          <span>CODE. SCALE. IMPACT.</span>
        </div>
      </div>
    </footer>
  );
}

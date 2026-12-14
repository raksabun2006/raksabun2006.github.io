"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowUpRight, Code2 } from "lucide-react";
import { GitHubIcon } from "@/components/ui/GitHubIcon";
import { AnimatePresence, motion } from "motion/react";
import { NAV_ITEMS, SITE_PROFILE } from "@/data/profile";
import { TechButton } from "@/components/ui/Button";
import { MOTION_EASE, scrollToHash } from "@/lib/animations";
import { cn } from "@/lib/utils";

export function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/" || pathname === "";
  const [scrolled, setScrolled] = useState(false);
  const [scrollPct, setScrollPct] = useState(0);
  const [activeSection, setActiveSection] = useState("home");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      setScrollPct(
        docHeight > 0 ? Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100)) : 0
      );

      if (!isHome) return;
      const mid = window.scrollY + window.innerHeight * 0.3;
      let current = "home";
      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id);
        if (el && el.offsetTop <= mid) {
          current = item.id;
        }
      }
      setActiveSection(current);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [isHome]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    if (isHome && href.startsWith("#")) {
      e.preventDefault();
      scrollToHash(href);
      setMobileOpen(false);
    } else {
      setMobileOpen(false);
    }
  };

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled
          ? "border-b border-slate-900/[0.09] bg-white/88 shadow-[0_8px_30px_-18px_rgba(15,23,42,0.16)] backdrop-blur-xl"
          : "border-b border-slate-900/[0.06] bg-[#F8FAFC]/75 backdrop-blur-md"
      )}
    >
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-4 sm:px-6 lg:h-[72px] lg:px-10">
        {/* Left: Brand mark */}
        <Link
          href="/"
          aria-label="RAKSA.DEV Home"
          className="group flex items-center gap-3"
        >
          <span className="relative flex h-8 w-8 items-center justify-center border border-[#0284C7]/45 bg-white shadow-xs transition-all duration-200 group-hover:border-[#0284C7] group-hover:shadow-[0_6px_16px_-6px_rgba(2,132,199,0.4)]">
            <Code2
              strokeWidth={2.2}
              className="h-4 w-4 text-[#0284C7] transition-transform duration-200 group-hover:scale-110"
            />
            <span
              aria-hidden="true"
              className="absolute -top-px -right-px h-1.5 w-1.5 border-t border-r border-[#7C3AED]"
            />
          </span>
          <div className="flex flex-col">
            <span className="font-mono text-sm font-semibold tracking-[0.22em] text-[#0B0E17] transition-colors group-hover:text-[#0284C7]">
              {SITE_PROFILE.brand}
            </span>
            <span className="hidden font-mono text-[9px] tracking-[0.24em] text-[#64748B] sm:block">
              BACKEND // ARCHITECTURE
            </span>
          </div>
        </Link>

        {/* Center: Primary Navigation */}
        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-1 border border-slate-900/[0.08] bg-white/80 px-2 py-1 shadow-xs lg:flex"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = isHome && activeSection === item.id;
            const resolvedHref = isHome ? item.href : `/${item.href}`;
            return (
              <a
                key={item.id}
                href={resolvedHref}
                onClick={(e) => handleNavClick(e, item.href)}
                className={cn(
                  "relative px-4 py-1.5 font-mono text-[11px] font-medium uppercase tracking-[0.2em] transition-colors",
                  isActive
                    ? "text-[#0284C7]"
                    : "text-[#475569] hover:text-[#0B0E17]"
                )}
              >
                {isActive ? (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-2 -bottom-1 h-[2px] bg-[#0284C7]"
                  />
                ) : null}
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Right: GitHub + Contact CTA */}
        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={SITE_PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Bun Raksa on GitHub"
            className="flex h-10 w-10 items-center justify-center border border-slate-900/12 bg-white text-[#475569] transition-all duration-200 hover:border-[#0284C7] hover:text-[#0284C7] hover:shadow-[0_6px_18px_-8px_rgba(2,132,199,0.35)]"
          >
            <GitHubIcon className="h-4 w-4" />
          </a>

          <TechButton
            href={isHome ? "#contact" : "/#contact"}
            variant="primary"
            size="sm"
          >
            <span>Contact</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </TechButton>
        </div>

        {/* Mobile menu toggle */}
        <div className="flex items-center gap-2 lg:hidden">
          <a
            href={SITE_PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Bun Raksa on GitHub"
            className="flex h-9 w-9 items-center justify-center border border-slate-900/12 bg-white text-[#475569] hover:border-[#0284C7] hover:text-[#0284C7]"
          >
            <GitHubIcon className="h-4 w-4" />
          </a>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className="flex h-9 w-9 items-center justify-center border border-slate-900/15 bg-white text-[#0B0E17] transition-colors hover:border-[#0284C7]"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen ? (
          <motion.nav
            id="mobile-navigation-drawer"
            aria-label="Mobile Navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: MOTION_EASE }}
            className="overflow-hidden border-t border-slate-900/[0.08] bg-white/96 backdrop-blur-xl lg:hidden"
          >
            <div className="mx-auto flex max-w-[1440px] flex-col gap-1 px-4 py-5 sm:px-6">
              {NAV_ITEMS.map((item, idx) => {
                const isActive = isHome && activeSection === item.id;
                const resolvedHref = isHome ? item.href : `/${item.href}`;
                return (
                  <a
                    key={item.id}
                    href={resolvedHref}
                    onClick={(e) => handleNavClick(e, item.href)}
                    className={cn(
                      "flex items-center justify-between border-b border-slate-900/[0.06] px-2 py-3 font-mono text-xs font-medium uppercase tracking-[0.22em] transition-colors",
                      isActive
                        ? "text-[#0284C7]"
                        : "text-[#475569] hover:text-[#0B0E17]"
                    )}
                  >
                    <span>{item.label}</span>
                    <span className="text-[10px] text-[#64748B]">0{idx}</span>
                  </a>
                );
              })}

              <div className="mt-4 flex items-center gap-3">
                <TechButton
                  href={isHome ? "#contact" : "/#contact"}
                  variant="primary"
                  size="md"
                  className="w-full"
                  onClick={() => setMobileOpen(false)}
                >
                  <span>Contact Me</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </TechButton>
              </div>
            </div>
          </motion.nav>
        ) : null}
      </AnimatePresence>
      {/* Iridescent top scroll-progress hairline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] bg-transparent"
      >
        <div
          className="h-full bg-gradient-to-r from-[#0284C7] via-[#2563EB] to-[#7C3AED] transition-[width] duration-100 ease-out"
          style={{ width: `${scrollPct}%` }}
        />
      </div>
    </header>
  );
}

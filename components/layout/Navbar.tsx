"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowUpRight } from "lucide-react";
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
  const [activeSection, setActiveSection] = useState("home");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);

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
          ? "border-b border-white/[0.09] bg-[#08090D]/85 backdrop-blur-xl"
          : "border-b border-white/[0.05] bg-[#08090D]/45 backdrop-blur-md"
      )}
    >
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-4 sm:px-6 lg:h-[72px] lg:px-10">
        {/* Left: Brand mark */}
        <Link
          href="/"
          aria-label="RAKSA.DEV Home"
          className="group flex items-center gap-3"
        >
          <span className="relative flex h-7 w-7 items-center justify-center border border-[#58E6FF]/50 bg-[#111319] transition-colors group-hover:border-[#58E6FF]">
            <span className="h-2 w-2 bg-[#58E6FF] shadow-[0_0_12px_#58E6FF]" />
            <span
              aria-hidden="true"
              className="absolute -top-px -right-px h-1.5 w-1.5 border-t border-r border-[#9B70FF]"
            />
          </span>
          <div className="flex flex-col">
            <span className="font-mono text-sm font-semibold tracking-[0.22em] text-[#F5F5F7] transition-colors group-hover:text-[#58E6FF]">
              {SITE_PROFILE.brand}
            </span>
            <span className="hidden font-mono text-[9px] tracking-[0.24em] text-[#666C7C] sm:block">
              BACKEND // ARCHITECTURE
            </span>
          </div>
        </Link>

        {/* Center: Primary Navigation */}
        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-1 border border-white/[0.07] bg-[#101116]/70 px-2 py-1 lg:flex"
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
                  "relative px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.2em] transition-colors",
                  isActive
                    ? "text-[#58E6FF]"
                    : "text-[#A1A6B4] hover:text-[#F5F5F7]"
                )}
              >
                {isActive ? (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-2 -bottom-1 h-[1.5px] bg-[#58E6FF] shadow-[0_0_10px_#58E6FF]"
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
            className="flex h-10 w-10 items-center justify-center border border-white/10 bg-[#111319]/80 text-[#A1A6B4] transition-all duration-200 hover:border-[#58E6FF]/70 hover:text-[#58E6FF] hover:shadow-[0_0_16px_rgba(88,230,255,0.2)]"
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
            className="flex h-9 w-9 items-center justify-center border border-white/10 bg-[#111319]/80 text-[#A1A6B4] hover:border-[#58E6FF]/70 hover:text-[#58E6FF]"
          >
            <GitHubIcon className="h-4 w-4" />
          </a>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className="flex h-9 w-9 items-center justify-center border border-white/15 bg-[#111319]/90 text-[#F5F5F7] transition-colors hover:border-[#58E6FF]/70"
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
            className="overflow-hidden border-t border-white/[0.08] bg-[#08090D]/96 backdrop-blur-xl lg:hidden"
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
                      "flex items-center justify-between border-b border-white/[0.05] px-2 py-3 font-mono text-xs uppercase tracking-[0.22em] transition-colors",
                      isActive
                        ? "text-[#58E6FF]"
                        : "text-[#A1A6B4] hover:text-[#F5F5F7]"
                    )}
                  >
                    <span>{item.label}</span>
                    <span className="text-[10px] text-[#666C7C]">
                      0{idx}
                    </span>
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
    </header>
  );
}

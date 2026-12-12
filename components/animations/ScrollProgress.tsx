"use client";

import { useEffect, useState } from "react";
import { ArrowDown } from "lucide-react";
import { scrollToHash } from "@/lib/animations";
import { cn } from "@/lib/utils";

const SECTIONS = [
  { id: "home", label: "00 // HERO", next: "#about" },
  { id: "about", label: "01 // ABOUT", next: "#skills" },
  { id: "skills", label: "02 // STACK", next: "#projects" },
  { id: "projects", label: "03 // WORKS", next: "#education" },
  { id: "education", label: "04 // EDU", next: "#contact" },
  { id: "contact", label: "05 // LINK", next: "#home" },
] as const;

export function ScrollProgress() {
  const [progress, setProgress] = useState(0);
  const [activeId, setActiveId] = useState<string>("home");

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const pct =
        docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0;
      setProgress(pct);

      const viewportMid = window.scrollY + window.innerHeight * 0.35;
      let current: string = "home";
      for (const sec of SECTIONS) {
        const el = document.getElementById(sec.id);
        if (el && el.offsetTop <= viewportMid) {
          current = sec.id;
        }
      }
      setActiveId(current);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  const activeSection =
    SECTIONS.find((sec) => sec.id === activeId) ?? SECTIONS[0];

  return (
    <aside
      aria-label="Section scroll progress"
      className="pointer-events-none fixed right-4 bottom-8 z-40 hidden flex-col items-center gap-4 xl:flex"
    >
      {/* Active section vertical readout */}
      <div className="font-mono text-[10px] font-medium tracking-[0.26em] text-[#64748B] [writing-mode:vertical-rl]">
        {activeSection.label}
      </div>

      {/* Section indicator dots + vertical track */}
      <div className="pointer-events-auto relative flex flex-col items-center gap-2.5 py-2">
        <div className="absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-slate-900/12">
          <div
            className="w-full bg-gradient-to-b from-[#0284C7] via-[#2563EB] to-[#7C3AED] transition-all duration-150"
            style={{ height: `${Math.round(progress * 100)}%` }}
          />
        </div>

        {SECTIONS.map((sec) => {
          const isActive = sec.id === activeId;
          return (
            <button
              key={sec.id}
              type="button"
              onClick={() => scrollToHash(`#${sec.id}`)}
              aria-label={`Jump to ${sec.id}`}
              title={sec.label}
              className={cn(
                "relative z-10 h-2 w-2 border transition-all duration-200 cursor-pointer",
                isActive
                  ? "scale-125 border-[#0284C7] bg-[#0284C7] shadow-[0_0_8px_rgba(2,132,199,0.55)]"
                  : "border-slate-900/25 bg-white hover:border-[#0284C7]"
              )}
            />
          );
        })}
      </div>

      {/* Scroll to next section button */}
      <button
        type="button"
        onClick={() => scrollToHash(activeSection.next)}
        aria-label={
          activeId === "contact"
            ? "Scroll back to top"
            : "Scroll to next section"
        }
        className="pointer-events-auto group flex flex-col items-center gap-2 border border-slate-900/12 bg-white/90 px-2 py-2.5 shadow-sm backdrop-blur-md transition-colors hover:border-[#0284C7] cursor-pointer"
      >
        <span className="font-mono text-[9px] font-medium tracking-[0.26em] text-[#475569] transition-colors group-hover:text-[#0284C7] [writing-mode:vertical-rl]">
          {activeId === "contact" ? "TOP" : "SCROLL"}
        </span>
        <ArrowDown
          className={cn(
            "h-3.5 w-3.5 text-[#0284C7] transition-transform duration-300",
            activeId === "contact"
              ? "rotate-180 group-hover:-translate-y-0.5"
              : "animate-bounce group-hover:translate-y-0.5"
          )}
        />
      </button>
    </aside>
  );
}

"use client";

import { useEffect, useState } from "react";
import { ArrowDown } from "lucide-react";
import { scrollToHash } from "@/lib/animations";
import { cn } from "@/lib/utils";

const SECTIONS = [
  { id: "home", label: "00 // HERO", next: "#about" },
  { id: "about", label: "01 // ABOUT", next: "#skills" },
  { id: "skills", label: "02 // STACK", next: "#projects" },
  { id: "projects", label: "03 // WORKS", next: "#experience" },
  { id: "experience", label: "04 // EXP", next: "#education" },
  { id: "education", label: "05 // EDU", next: "#contact" },
  { id: "contact", label: "06 // LINK", next: "#home" },
] as const;

export function ScrollProgress() {
  const [progress, setProgress] = useState(0);
  const [activeId, setActiveId] = useState<string>("home");

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0;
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
      <div className="font-mono text-[10px] tracking-[0.26em] text-[#A1A6B4] [writing-mode:vertical-rl]">
        {activeSection.label}
      </div>

      {/* Section indicator dots + vertical track */}
      <div className="pointer-events-auto relative flex flex-col items-center gap-2.5 py-2">
        <div className="absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-white/10">
          <div
            className="w-full bg-gradient-to-b from-[#58E6FF] via-[#527BFF] to-[#9B70FF] transition-all duration-150"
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
                  ? "scale-125 border-[#58E6FF] bg-[#58E6FF] shadow-[0_0_10px_#58E6FF]"
                  : "border-white/25 bg-[#08090D] hover:border-[#58E6FF]/70"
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
        className="pointer-events-auto group flex flex-col items-center gap-2 border border-white/10 bg-[#111319]/80 px-2 py-2.5 backdrop-blur-md transition-colors hover:border-[#58E6FF]/60 cursor-pointer"
      >
        <span className="font-mono text-[9px] tracking-[0.26em] text-[#A1A6B4] transition-colors group-hover:text-[#58E6FF] [writing-mode:vertical-rl]">
          {activeId === "contact" ? "TOP" : "SCROLL"}
        </span>
        <ArrowDown
          className={cn(
            "h-3.5 w-3.5 text-[#58E6FF] transition-transform duration-300",
            activeId === "contact"
              ? "rotate-180 group-hover:-translate-y-0.5"
              : "animate-bounce group-hover:translate-y-0.5"
          )}
        />
      </button>
    </aside>
  );
}

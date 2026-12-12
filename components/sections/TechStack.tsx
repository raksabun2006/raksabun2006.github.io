"use client";

import { useState } from "react";
import { motion } from "motion/react";
import {
  Server,
  Database,
  Layout,
  Smartphone,
  CloudCog,
  Layers,
} from "lucide-react";
import { SKILL_CATEGORIES, type SkillAccent } from "@/data/skills";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/animations/Reveal";
import { MOTION_EASE } from "@/lib/animations";
import { cn } from "@/lib/utils";

const CATEGORY_ICONS = {
  backend: Server,
  database: Database,
  frontend: Layout,
  mobile: Smartphone,
  infrastructure: CloudCog,
} as const;

const ACCENT_STYLES: Record<
  SkillAccent,
  { border: string; text: string; badge: string; dot: string }
> = {
  cyan: {
    border: "hover:border-[#58E6FF]/55",
    text: "text-[#58E6FF]",
    badge: "border-[#58E6FF]/30 bg-[#58E6FF]/[0.07] text-[#58E6FF]",
    dot: "bg-[#58E6FF] shadow-[0_0_8px_#58E6FF]",
  },
  blue: {
    border: "hover:border-[#527BFF]/55",
    text: "text-[#527BFF]",
    badge: "border-[#527BFF]/30 bg-[#527BFF]/[0.07] text-[#527BFF]",
    dot: "bg-[#527BFF] shadow-[0_0_8px_#527BFF]",
  },
  purple: {
    border: "hover:border-[#9B70FF]/55",
    text: "text-[#9B70FF]",
    badge: "border-[#9B70FF]/30 bg-[#9B70FF]/[0.07] text-[#9B70FF]",
    dot: "bg-[#9B70FF] shadow-[0_0_8px_#9B70FF]",
  },
  orange: {
    border: "hover:border-[#FF806B]/55",
    text: "text-[#FF806B]",
    badge: "border-[#FF806B]/30 bg-[#FF806B]/[0.07] text-[#FF806B]",
    dot: "bg-[#FF806B] shadow-[0_0_8px_#FF806B]",
  },
};

export function TechStack() {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  const visibleCategories =
    selectedCategory === "all"
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.id === selectedCategory);

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="relative border-t border-white/[0.06] bg-[#0A0B10] py-24 sm:py-28 lg:py-32"
    >
      <div className="relative z-10 mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <Reveal>
          <SectionHeading
            headingId="skills-heading"
            eyebrow="02 // TECHNICAL STACK"
            title="MY TECHNOLOGY ECOSYSTEM"
            description="Production technologies across backend architecture, relational and in-memory data stores, modern web frontends, mobile clients, and cloud infrastructure."
            rightSlot={
              <div
                role="tablist"
                aria-label="Filter technology categories"
                className="flex flex-wrap items-center gap-1.5"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={selectedCategory === "all"}
                  onClick={() => setSelectedCategory("all")}
                  className={cn(
                    "border px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.2em] transition-colors cursor-pointer",
                    selectedCategory === "all"
                      ? "border-[#58E6FF] bg-[#58E6FF]/15 text-[#F5F5F7]"
                      : "border-white/10 bg-[#111319] text-[#A1A6B4] hover:border-white/25 hover:text-[#F5F5F7]"
                  )}
                >
                  All
                </button>
                {SKILL_CATEGORIES.map((category) => (
                  <button
                    key={category.id}
                    type="button"
                    role="tab"
                    aria-selected={selectedCategory === category.id}
                    onClick={() => setSelectedCategory(category.id)}
                    className={cn(
                      "border px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.2em] transition-colors cursor-pointer",
                      selectedCategory === category.id
                        ? "border-[#58E6FF] bg-[#58E6FF]/15 text-[#F5F5F7]"
                        : "border-white/10 bg-[#111319] text-[#A1A6B4] hover:border-white/25 hover:text-[#F5F5F7]"
                    )}
                  >
                    {category.title}
                  </button>
                ))}
              </div>
            }
          />
        </Reveal>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {visibleCategories.map((category, idx) => {
            const Icon =
              CATEGORY_ICONS[category.id as keyof typeof CATEGORY_ICONS] ??
              Layers;
            const style = ACCENT_STYLES[category.accent];

            return (
              <motion.div
                key={category.id}
                layout
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.5,
                  delay: idx * 0.05,
                  ease: MOTION_EASE,
                }}
                className={cn(
                  "hud-panel flex flex-col justify-between p-6 transition-colors duration-300",
                  style.border,
                  category.id === "infrastructure" &&
                    selectedCategory === "all" &&
                    "md:col-span-2 xl:col-span-2"
                )}
              >
                <div>
                  {/* Category Header */}
                  <div className="flex items-start justify-between gap-4 border-b border-white/[0.08] pb-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center border border-white/10 bg-[#08090D]">
                        <Icon className={cn("h-4.5 w-4.5", style.text)} />
                      </div>
                      <div>
                        <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#666C7C]">
                          {category.code}
                        </span>
                        <h3 className="text-lg font-semibold tracking-tight text-[#F5F5F7]">
                          {category.title}
                        </h3>
                      </div>
                    </div>

                    <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#666C7C]">
                      {category.items.length} TOOLS
                    </span>
                  </div>

                  <p className="mt-4 text-xs leading-relaxed text-[#A1A6B4]">
                    {category.description}
                  </p>

                  {/* Technology Items */}
                  <div
                    className={cn(
                      "mt-5 grid gap-2.5",
                      category.id === "infrastructure" &&
                        selectedCategory === "all"
                        ? "sm:grid-cols-2 lg:grid-cols-3"
                        : "grid-cols-1"
                    )}
                  >
                    {category.items.map((item) => (
                      <div
                        key={item.name}
                        className="group flex items-center justify-between gap-3 border border-white/[0.07] bg-[#08090D]/80 px-3.5 py-2.5 transition-all duration-200 hover:-translate-y-0.5 hover:border-white/20 hover:bg-[#111319]"
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <span
                            aria-hidden="true"
                            className={cn(
                              "h-1.5 w-1.5 shrink-0 transition-transform duration-200 group-hover:scale-125",
                              style.dot
                            )}
                          />
                          <div className="min-w-0">
                            <p className="truncate text-sm font-medium text-[#F5F5F7]">
                              {item.name}
                            </p>
                            <p className="truncate text-[11px] text-[#666C7C]">
                              {item.role}
                            </p>
                          </div>
                        </div>

                        <span
                          className={cn(
                            "shrink-0 border px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.18em]",
                            style.badge
                          )}
                        >
                          {item.tag}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

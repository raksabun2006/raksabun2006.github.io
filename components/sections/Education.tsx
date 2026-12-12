import { GraduationCap, MapPin } from "lucide-react";
import { EDUCATION } from "@/data/experience";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/animations/Reveal";
import { cn } from "@/lib/utils";

export function Education() {
  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="relative border-t border-white/[0.06] bg-[#08090D] py-24 sm:py-28 lg:py-32"
    >
      <div className="tech-grid-fine pointer-events-none absolute inset-0 opacity-35" />

      <div className="relative z-10 mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <Reveal>
          <SectionHeading
            headingId="education-heading"
            eyebrow="05 // FOUNDATIONS"
            title="EDUCATION & LEARNING"
            description="Computer science fundamentals paired with intensive enterprise software engineering training."
          />
        </Reveal>

        {/* Futuristic Vertical Timeline */}
        <div className="relative pl-6 sm:pl-10">
          {/* Glowing vertical axis */}
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-2 w-px bg-gradient-to-b from-[#58E6FF] via-[#527BFF]/60 to-[#9B70FF] sm:left-3.5"
          />

          <div className="space-y-8">
            {EDUCATION.map((item, idx) => {
              const isCyan = item.accent === "cyan";
              return (
                <Reveal key={item.id} delay={idx * 0.1}>
                  <div className="relative">
                    {/* Timeline Node */}
                    <span
                      aria-hidden="true"
                      className={cn(
                        "absolute top-7 -left-[22px] flex h-3.5 w-3.5 items-center justify-center border bg-[#08090D] sm:-left-[33px]",
                        isCyan
                          ? "border-[#58E6FF] shadow-[0_0_12px_rgba(88,230,255,0.75)]"
                          : "border-[#9B70FF] shadow-[0_0_12px_rgba(155,112,255,0.75)]"
                      )}
                    >
                      <span
                        className={cn(
                          "h-1.5 w-1.5",
                          isCyan ? "bg-[#58E6FF]" : "bg-[#9B70FF]"
                        )}
                      />
                    </span>

                    <div className="hud-panel p-6 sm:p-8">
                      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-white/[0.08] pb-4">
                        <div>
                          <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.24em] text-[#666C7C]">
                            <GraduationCap
                              className={cn(
                                "h-3.5 w-3.5",
                                isCyan ? "text-[#58E6FF]" : "text-[#9B70FF]"
                              )}
                            />
                            <span>{item.code}</span>
                          </div>
                          <h3 className="mt-2 text-xl font-semibold tracking-tight text-[#F5F5F7] sm:text-2xl">
                            {item.institution}
                          </h3>
                          <p
                            className={cn(
                              "mt-1 font-mono text-xs uppercase tracking-[0.2em]",
                              isCyan ? "text-[#58E6FF]" : "text-[#9B70FF]"
                            )}
                          >
                            {item.program}
                          </p>
                        </div>

                        <div className="inline-flex items-center gap-1.5 border border-white/[0.08] bg-[#08090D]/90 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-[#A1A6B4]">
                          <MapPin className="h-3 w-3 text-[#58E6FF]" />
                          <span>{item.location}</span>
                        </div>
                      </div>

                      <p className="mt-4 text-sm leading-relaxed text-[#C8CDD9]">
                        {item.focus}
                      </p>

                      <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
                        {item.highlights.map((highlight) => (
                          <li
                            key={highlight}
                            className="flex items-start gap-2.5 border border-white/[0.06] bg-[#08090D]/70 px-3.5 py-2.5 text-xs text-[#A1A6B4]"
                          >
                            <span
                              aria-hidden="true"
                              className={cn(
                                "mt-1.5 h-1.5 w-1.5 shrink-0",
                                isCyan ? "bg-[#58E6FF]" : "bg-[#9B70FF]"
                              )}
                            />
                            <span>{highlight}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

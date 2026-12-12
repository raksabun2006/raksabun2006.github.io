import { Briefcase, MapPin, CheckSquare } from "lucide-react";
import { EXPERIENCES } from "@/data/experience";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/animations/Reveal";

export function Experience() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="relative border-t border-white/[0.06] bg-[#0A0B10] py-24 sm:py-28 lg:py-32"
    >
      <div className="relative z-10 mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <Reveal>
          <SectionHeading
            headingId="experience-heading"
            eyebrow="04 // PRACTICAL IMPLEMENTATION"
            title="PROFESSIONAL EXPERIENCE"
            description="Hands-on software engineering focused on backend architecture, application delivery, and reliable internal digital systems."
          />
        </Reveal>

        <div className="space-y-6">
          {EXPERIENCES.map((exp, idx) => (
            <Reveal key={exp.id} delay={idx * 0.08}>
              <div className="hud-panel p-6 sm:p-8 lg:p-10">
                <div className="grid gap-8 lg:grid-cols-12">
                  {/* Organization Identity */}
                  <div className="lg:col-span-4 lg:border-r lg:border-white/[0.08] lg:pr-8">
                    <div className="inline-flex items-center gap-2 border border-[#58E6FF]/35 bg-[#58E6FF]/[0.08] px-3 py-1 font-mono text-[10px] uppercase tracking-[0.24em] text-[#58E6FF]">
                      <Briefcase className="h-3.5 w-3.5" />
                      <span>{exp.organization}</span>
                    </div>

                    <h3 className="mt-4 text-2xl font-semibold tracking-tight text-[#F5F5F7]">
                      {exp.role}
                    </h3>

                    <p className="mt-1.5 text-sm text-[#A1A6B4]">
                      {exp.organizationFull}
                    </p>

                    <div className="mt-4 flex items-center gap-2 font-mono text-[11px] text-[#666C7C]">
                      <MapPin className="h-3.5 w-3.5 text-[#9B70FF]" />
                      <span>{exp.location}</span>
                    </div>

                    <div className="mt-6 flex flex-wrap gap-1.5 border-t border-white/[0.07] pt-5">
                      {exp.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="border border-white/[0.09] bg-[#08090D] px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[#C8CDD9]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Responsibilities & Engineering Focus */}
                  <div className="lg:col-span-8">
                    <p className="text-base leading-relaxed text-[#D8DCE6]">
                      {exp.summary}
                    </p>

                    <div className="mt-6 border-t border-white/[0.07] pt-6">
                      <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#666C7C]">
                        KEY ENGINEERING AREAS
                      </span>

                      <div className="mt-4 grid gap-3.5 sm:grid-cols-2">
                        {exp.focusAreas.map((area) => (
                          <div
                            key={area}
                            className="flex items-start gap-3 border border-white/[0.07] bg-[#08090D]/80 p-4"
                          >
                            <CheckSquare className="mt-0.5 h-4 w-4 shrink-0 text-[#58E6FF]" />
                            <p className="text-xs leading-relaxed text-[#C8CDD9]">
                              {area}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

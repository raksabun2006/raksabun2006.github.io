import { PROJECTS } from "@/data/projects";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { Reveal } from "@/components/animations/Reveal";

export function Projects() {
  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="relative border-t border-white/[0.06] bg-[#08090D] py-24 sm:py-28 lg:py-32"
    >
      <div className="tech-grid-bg pointer-events-none absolute inset-0 opacity-35" />

      <div className="relative z-10 mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <Reveal>
          <SectionHeading
            headingId="projects-heading"
            eyebrow="03 // ENGINEERING ARCHIVE"
            title="SELECTED WORKS"
            description="Backend systems, full-stack enterprise platforms, institutional workflow applications, and mobile clients engineered for practical production use."
            rightSlot={
              <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#666C7C]">
                INDEX //{" "}
                <span className="text-[#58E6FF]">
                  0{PROJECTS.length} SYSTEMS
                </span>
              </div>
            }
          />
        </Reveal>

        <div className="grid gap-6 lg:grid-cols-2">
          {PROJECTS.map((project, index) => (
            <Reveal
              key={project.id}
              delay={index * 0.06}
              className={index === 0 ? "lg:col-span-2" : undefined}
            >
              <ProjectCard project={project} featured={index === 0} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

import { PROJECTS } from "@/data/projects";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { Reveal } from "@/components/animations/Reveal";

export function Projects() {
  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="relative border-t border-slate-900/[0.07] bg-white py-24 sm:py-28 lg:py-32"
    >
      <div className="tech-grid-bg pointer-events-none absolute inset-0 opacity-45" />

      <div className="relative z-10 mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <Reveal>
          <SectionHeading
            headingId="projects-heading"
            eyebrow="03 // ENGINEERING ARCHIVE"
            title="SELECTED WORKS"
            description="Backend systems, full-stack business platforms, cybersecurity tools, and mobile ecommerce applications."
            rightSlot={
              <div className="font-mono text-[11px] font-medium uppercase tracking-[0.22em] text-[#64748B]">
                INDEX{" // "}
                <span className="text-[#0284C7]">
                  0{PROJECTS.length} PROJECTS
                </span>
              </div>
            }
          />
        </Reveal>

        <div className="grid gap-6 lg:grid-cols-2">
          {PROJECTS.map((project, index) => (
            <Reveal key={project.id} delay={index * 0.06}>
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

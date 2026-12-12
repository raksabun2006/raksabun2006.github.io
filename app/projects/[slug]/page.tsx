import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowUpRight,
  CheckSquare,
  Cpu,
  ExternalLink,
  Layers,
} from "lucide-react";
import { GitHubIcon } from "@/components/ui/GitHubIcon";
import { PROJECTS, getProjectBySlug } from "@/data/projects";
import { TechButton } from "@/components/ui/Button";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return PROJECTS.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) {
    return { title: "Project Not Found" };
  }

  return {
    title: `${project.title} — ${project.subtitle}`,
    description: project.summary,
  };
}

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const currentIndex = PROJECTS.findIndex((item) => item.slug === project.slug);
  const nextProject = PROJECTS[(currentIndex + 1) % PROJECTS.length];

  return (
    <main className="relative min-h-screen bg-[#08090D] pt-28 pb-24">
      <div className="tech-grid-bg pointer-events-none absolute inset-0 opacity-35" />

      <div className="relative z-10 mx-auto max-w-[1160px] px-4 sm:px-6 lg:px-10">
        {/* Back navigation */}
        <div className="mb-8 flex items-center justify-between gap-4 border-b border-white/[0.08] pb-5">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-[#A1A6B4] transition-colors hover:text-[#58E6FF]"
          >
            <ArrowLeft className="h-4 w-4 text-[#58E6FF]" />
            <span>Back to Selected Works</span>
          </Link>

          <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#58E6FF]">
            {`PROJECT ${project.number} // ${project.category}`}
          </span>
        </div>

        {/* Project Hero Header */}
        <section className="hud-panel p-7 sm:p-10 lg:p-12">
          <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] uppercase tracking-[0.24em] text-[#58E6FF]">
            <Layers className="h-4 w-4" />
            <span>SYSTEM BRIEF</span>
          </div>

          <h1 className="mt-4 text-3xl font-bold tracking-[-0.03em] text-[#F5F5F7] sm:text-5xl">
            {project.title}
          </h1>

          <p className="mt-2 font-mono text-xs uppercase tracking-[0.2em] text-[#9B70FF] sm:text-sm">
            {project.subtitle}
          </p>

          <p className="mt-6 max-w-3xl text-base leading-relaxed text-[#D8DCE6]">
            {project.description}
          </p>

          {/* Tech Stack */}
          <div className="mt-8 border-t border-white/[0.08] pt-6">
            <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#666C7C]">
              TECHNOLOGY STACK
            </span>
            <div className="mt-3 flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="border border-[#58E6FF]/30 bg-[#58E6FF]/[0.07] px-3 py-1.5 font-mono text-xs uppercase tracking-[0.14em] text-[#F5F5F7]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Real configured external links only */}
          {project.githubUrl || project.liveUrl ? (
            <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-white/[0.08] pt-6">
              {project.githubUrl ? (
                <TechButton
                  href={project.githubUrl}
                  external
                  variant="primary"
                  size="md"
                >
                  <GitHubIcon className="h-4 w-4" />
                  <span>View Repository</span>
                  <ArrowUpRight className="h-4 w-4" />
                </TechButton>
              ) : null}

              {project.liveUrl ? (
                <TechButton
                  href={project.liveUrl}
                  external
                  variant="secondary"
                  size="md"
                >
                  <ExternalLink className="h-4 w-4" />
                  <span>Open Live System</span>
                  <ArrowUpRight className="h-4 w-4" />
                </TechButton>
              ) : null}
            </div>
          ) : null}
        </section>

        {/* Highlights + Architecture Notes */}
        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <section className="hud-panel p-6 sm:p-8">
            <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.24em] text-[#58E6FF]">
              <CheckSquare className="h-4 w-4" />
              <span>{project.highlightsLabel}</span>
            </div>

            <ul className="mt-5 space-y-3.5">
              {project.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 border border-white/[0.06] bg-[#08090D]/80 p-3.5 text-sm leading-relaxed text-[#D0D4E0]"
                >
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#58E6FF]"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="hud-panel p-6 sm:p-8">
            <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.24em] text-[#9B70FF]">
              <Cpu className="h-4 w-4" />
              <span>ARCHITECTURE NOTES</span>
            </div>

            <ul className="mt-5 space-y-3.5">
              {project.architectureNotes.map((note, idx) => (
                <li
                  key={note}
                  className="flex items-start gap-3 border border-white/[0.06] bg-[#08090D]/80 p-3.5 text-sm leading-relaxed text-[#D0D4E0]"
                >
                  <span className="font-mono text-xs text-[#9B70FF]">
                    0{idx + 1}
                  </span>
                  <span>{note}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>

        {/* Next Project Navigation */}
        {nextProject ? (
          <div className="mt-10 flex flex-col items-start justify-between gap-4 border border-white/[0.08] bg-[#101116]/85 p-6 sm:flex-row sm:items-center">
            <div>
              <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#666C7C]">
                NEXT PROJECT // {nextProject.number}
              </span>
              <p className="mt-1 text-lg font-semibold text-[#F5F5F7]">
                {nextProject.title}
              </p>
            </div>
            <TechButton
              href={`/projects/${nextProject.slug}/`}
              variant="secondary"
              size="sm"
            >
              <span>Inspect Next</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </TechButton>
          </div>
        ) : null}
      </div>
    </main>
  );
}

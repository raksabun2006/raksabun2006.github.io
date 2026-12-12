"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, ExternalLink, Layers } from "lucide-react";
import { GitHubIcon } from "@/components/ui/GitHubIcon";
import type { ProjectAccent, ProjectItem, ProjectVisualType } from "@/data/projects";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";

const ACCENT_HEX: Record<ProjectAccent, string> = {
  cyan: "#58E6FF",
  blue: "#527BFF",
  purple: "#9B70FF",
  orange: "#FF806B",
};

const ACCENT_BORDER: Record<ProjectAccent, string> = {
  cyan: "group-hover:border-[#58E6FF]/55",
  blue: "group-hover:border-[#527BFF]/55",
  purple: "group-hover:border-[#9B70FF]/55",
  orange: "group-hover:border-[#FF806B]/55",
};

const ACCENT_TEXT: Record<ProjectAccent, string> = {
  cyan: "text-[#58E6FF]",
  blue: "text-[#527BFF]",
  purple: "text-[#9B70FF]",
  orange: "text-[#FF806B]",
};

function ProjectSchematicPreview({
  type,
  accent,
}: {
  type: ProjectVisualType;
  accent: ProjectAccent;
}) {
  const color = ACCENT_HEX[accent];

  if (type === "engineerbiz") {
    return (
      <svg
        viewBox="0 0 420 210"
        className="h-full w-full"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <rect width="420" height="210" fill="#090B11" />
        <path
          d="M0 42H420 M0 84H420 M0 126H420 M0 168H420 M70 0V210 M140 0V210 M210 0V210 M280 0V210 M350 0V210"
          stroke="rgba(245,245,247,0.04)"
        />
        {/* Top bar */}
        <rect
          x="22"
          y="20"
          width="376"
          height="26"
          fill="#111319"
          stroke="rgba(245,245,247,0.1)"
        />
        <circle cx="36" cy="33" r="3" fill={color} />
        <rect x="48" y="30" width="96" height="6" fill="rgba(245,245,247,0.22)" />
        <rect x="330" y="29" width="54" height="8" fill={color} fillOpacity="0.25" />

        {/* Left nav rail */}
        <rect
          x="22"
          y="54"
          width="88"
          height="136"
          fill="#101219"
          stroke="rgba(245,245,247,0.08)"
        />
        <rect x="34" y="68" width="60" height="6" fill={color} fillOpacity="0.8" />
        <rect x="34" y="86" width="52" height="5" fill="rgba(245,245,247,0.16)" />
        <rect x="34" y="102" width="58" height="5" fill="rgba(245,245,247,0.16)" />
        <rect x="34" y="118" width="44" height="5" fill="rgba(245,245,247,0.16)" />

        {/* Operational modules */}
        <rect
          x="120"
          y="54"
          width="132"
          height="62"
          fill="#111520"
          stroke={color}
          strokeOpacity="0.45"
        />
        <text x="132" y="74" fill={color} fontSize="8" fontFamily="monospace">
          SPRING BOOT API
        </text>
        <rect x="132" y="84" width="96" height="4" fill="rgba(245,245,247,0.25)" />
        <rect x="132" y="95" width="72" height="4" fill="rgba(88,230,255,0.4)" />

        <rect
          x="262"
          y="54"
          width="136"
          height="62"
          fill="#111319"
          stroke="rgba(155,112,255,0.45)"
        />
        <text x="274" y="74" fill="#9B70FF" fontSize="8" fontFamily="monospace">
          POSTGRESQL DATA
        </text>
        <rect x="274" y="84" width="108" height="4" fill="rgba(245,245,247,0.22)" />
        <rect x="274" y="95" width="82" height="4" fill="rgba(155,112,255,0.45)" />

        {/* Workflow table panel */}
        <rect
          x="120"
          y="126"
          width="278"
          height="64"
          fill="#101219"
          stroke="rgba(245,245,247,0.09)"
        />
        <path
          d="M134 146H384 M134 162H384 M134 178H384"
          stroke="rgba(245,245,247,0.08)"
        />
        <rect x="134" y="136" width="84" height="5" fill={color} fillOpacity="0.55" />
        <rect x="134" y="152" width="142" height="4" fill="rgba(245,245,247,0.18)" />
        <rect x="134" y="168" width="118" height="4" fill="rgba(245,245,247,0.18)" />
      </svg>
    );
  }

  if (type === "devsolve") {
    return (
      <svg
        viewBox="0 0 420 210"
        className="h-full w-full"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <rect width="420" height="210" fill="#090B11" />
        <path
          d="M0 35H420 M0 70H420 M0 105H420 M0 140H420 M0 175H420"
          stroke="rgba(245,245,247,0.035)"
        />
        {/* Shield & Identity Core */}
        <polygon
          points="210,32 254,50 254,104 210,132 166,104 166,50"
          fill="#131624"
          stroke={color}
          strokeWidth="1.5"
        />
        <text
          x="210"
          y="78"
          textAnchor="middle"
          fill={color}
          fontSize="8.5"
          fontFamily="monospace"
        >
          KEYCLOAK
        </text>
        <text
          x="210"
          y="93"
          textAnchor="middle"
          fill="#F5F5F7"
          fontSize="8"
          fontFamily="monospace"
        >
          RBAC AUTH
        </text>

        {/* Left & Right Org/Permission nodes */}
        <path
          d="M116 74 L166 74 M254 74 L304 74 M210 132 L210 156"
          stroke={color}
          strokeOpacity="0.65"
          strokeWidth="1.4"
        />

        <rect
          x="26"
          y="50"
          width="90"
          height="48"
          fill="#111319"
          stroke="rgba(88,230,255,0.5)"
        />
        <text x="71" y="72" textAnchor="middle" fill="#58E6FF" fontSize="8" fontFamily="monospace">
          ORG ADMIN
        </text>
        <text x="71" y="85" textAnchor="middle" fill="#A1A6B4" fontSize="7" fontFamily="monospace">
          NEXT.JS UI
        </text>

        <rect
          x="304"
          y="50"
          width="90"
          height="48"
          fill="#111319"
          stroke="rgba(155,112,255,0.55)"
        />
        <text x="349" y="72" textAnchor="middle" fill="#9B70FF" fontSize="8" fontFamily="monospace">
          PERMISSIONS
        </text>
        <text x="349" y="85" textAnchor="middle" fill="#A1A6B4" fontSize="7" fontFamily="monospace">
          ROLE APIS
        </text>

        <rect
          x="130"
          y="156"
          width="160"
          height="32"
          fill="#111319"
          stroke="rgba(245,245,247,0.14)"
        />
        <text
          x="210"
          y="176"
          textAnchor="middle"
          fill="#F5F5F7"
          fontSize="8"
          fontFamily="monospace"
        >
          SPRING BOOT // POSTGRESQL
        </text>
      </svg>
    );
  }

  if (type === "letter-management") {
    return (
      <svg
        viewBox="0 0 420 210"
        className="h-full w-full"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <rect width="420" height="210" fill="#090B11" />
        {/* Incoming / Outgoing Pipeline */}
        <rect
          x="26"
          y="40"
          width="104"
          height="52"
          fill="#111319"
          stroke={color}
          strokeOpacity="0.6"
        />
        <text x="78" y="62" textAnchor="middle" fill={color} fontSize="8" fontFamily="monospace">
          INCOMING
        </text>
        <text x="78" y="76" textAnchor="middle" fill="#A1A6B4" fontSize="7" fontFamily="monospace">
          LETTERS
        </text>

        <rect
          x="26"
          y="118"
          width="104"
          height="52"
          fill="#111319"
          stroke="rgba(88,230,255,0.45)"
        />
        <text x="78" y="140" textAnchor="middle" fill="#58E6FF" fontSize="8" fontFamily="monospace">
          OUTGOING
        </text>
        <text x="78" y="154" textAnchor="middle" fill="#A1A6B4" fontSize="7" fontFamily="monospace">
          DISPATCH
        </text>

        <path
          d="M130 66 H166 V105 H182 M130 144 H166 V105 H182 M268 105 H300"
          stroke={color}
          strokeOpacity="0.7"
          strokeWidth="1.4"
        />

        <rect
          x="182"
          y="64"
          width="86"
          height="82"
          fill="#131726"
          stroke={color}
          strokeWidth="1.4"
        />
        <text x="225" y="96" textAnchor="middle" fill="#F5F5F7" fontSize="8.5" fontFamily="monospace">
          LARAVEL
        </text>
        <text x="225" y="111" textAnchor="middle" fill={color} fontSize="7.5" fontFamily="monospace">
          RBAC CORE
        </text>
        <text x="225" y="125" textAnchor="middle" fill="#A1A6B4" fontSize="7" fontFamily="monospace">
          MYSQL
        </text>

        <rect
          x="300"
          y="58"
          width="94"
          height="94"
          fill="#111319"
          stroke="rgba(255,128,107,0.55)"
        />
        <text x="347" y="92" textAnchor="middle" fill="#FF806B" fontSize="8.5" fontFamily="monospace">
          AWS S3
        </text>
        <text x="347" y="108" textAnchor="middle" fill="#F5F5F7" fontSize="7.5" fontFamily="monospace">
          PRIVATE
        </text>
        <text x="347" y="122" textAnchor="middle" fill="#A1A6B4" fontSize="7" fontFamily="monospace">
          ATTACHMENTS
        </text>
      </svg>
    );
  }

  if (type === "maff-schedule") {
    return (
      <svg
        viewBox="0 0 420 210"
        className="h-full w-full"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <rect width="420" height="210" fill="#090B11" />
        {/* Schedule Queue Panel */}
        <rect
          x="26"
          y="30"
          width="196"
          height="150"
          fill="#111319"
          stroke="rgba(245,245,247,0.1)"
        />
        <text x="42" y="52" fill={color} fontSize="8.5" fontFamily="monospace">
          SCHEDULE DISPATCHER
        </text>
        <rect x="42" y="66" width="164" height="24" fill="#171A26" stroke={color} strokeOpacity="0.5" />
        <rect x="52" y="75" width="96" height="5" fill="rgba(245,245,247,0.75)" />
        <circle cx="192" cy="78" r="3.5" fill={color} />

        <rect x="42" y="100" width="164" height="24" fill="#131621" stroke="rgba(245,245,247,0.09)" />
        <rect x="52" y="109" width="110" height="5" fill="rgba(245,245,247,0.35)" />

        <rect x="42" y="134" width="164" height="24" fill="#131621" stroke="rgba(245,245,247,0.09)" />
        <rect x="52" y="143" width="84" height="5" fill="rgba(245,245,247,0.28)" />

        {/* Dispatch line to Telegram Bot */}
        <path d="M222 105 H272" stroke={color} strokeWidth="1.5" strokeDasharray="4 3" />
        <rect
          x="272"
          y="58"
          width="122"
          height="94"
          fill="#121622"
          stroke="#58E6FF"
          strokeOpacity="0.6"
        />
        <text x="333" y="92" textAnchor="middle" fill="#58E6FF" fontSize="8.5" fontFamily="monospace">
          TELEGRAM BOT
        </text>
        <text x="333" y="109" textAnchor="middle" fill="#F5F5F7" fontSize="8" fontFamily="monospace">
          REALTIME ALERT
        </text>
        <text x="333" y="125" textAnchor="middle" fill="#A1A6B4" fontSize="7" fontFamily="monospace">
          LARAVEL + MYSQL
        </text>
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 420 210"
      className="h-full w-full"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <rect width="420" height="210" fill="#090B11" />
      {/* Mobile Device Mockup + REST API stream */}
      <rect
        x="62"
        y="22"
        width="108"
        height="166"
        rx="8"
        fill="#111319"
        stroke={color}
        strokeWidth="1.4"
      />
      <rect x="96" y="30" width="40" height="4" rx="2" fill="rgba(245,245,247,0.22)" />
      <rect x="74" y="44" width="84" height="48" fill="#171C2B" stroke={color} strokeOpacity="0.4" />
      <rect x="74" y="102" width="38" height="36" fill="#151824" stroke="rgba(245,245,247,0.12)" />
      <rect x="120" y="102" width="38" height="36" fill="#151824" stroke="rgba(155,112,255,0.4)" />
      <rect x="74" y="148" width="84" height="24" fill={color} fillOpacity="0.18" stroke={color} strokeOpacity="0.6" />
      <text x="116" y="163" textAnchor="middle" fill="#F5F5F7" fontSize="7.5" fontFamily="monospace">
        FLUTTER UI
      </text>

      <path d="M170 105 H232" stroke={color} strokeWidth="1.4" />
      <rect
        x="232"
        y="52"
        width="148"
        height="106"
        fill="#111319"
        stroke="rgba(155,112,255,0.5)"
      />
      <text x="306" y="84" textAnchor="middle" fill="#58E6FF" fontSize="8.5" fontFamily="monospace">
        DIO HTTP CLIENT
      </text>
      <text x="306" y="104" textAnchor="middle" fill="#F5F5F7" fontSize="8" fontFamily="monospace">
        REST API GATEWAY
      </text>
      <rect x="254" y="118" width="104" height="5" fill="rgba(88,230,255,0.45)" />
      <rect x="254" y="130" width="76" height="5" fill="rgba(155,112,255,0.45)" />
    </svg>
  );
}

interface ProjectCardProps {
  project: ProjectItem;
  featured?: boolean;
}

export function ProjectCard({ project, featured = false }: ProjectCardProps) {
  const cardRef = useRef<HTMLElement | null>(null);
  const reducedMotion = useReducedMotion();
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (reducedMotion || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rotateX: -y * 5.5,
      rotateY: x * 5.5,
    });
  };

  const handleMouseLeave = () => {
    setTilt({ rotateX: 0, rotateY: 0 });
  };

  return (
    <article
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={
        reducedMotion
          ? undefined
          : {
              transform: `perspective(1100px) rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
              transition: "transform 0.22s ease-out",
            }
      }
      className={cn(
        "group hud-panel flex flex-col overflow-hidden transition-colors duration-300",
        ACCENT_BORDER[project.accent],
        featured && "lg:col-span-2 lg:grid lg:grid-cols-12"
      )}
    >
      {/* Visual Preview Panel */}
      <div
        className={cn(
          "relative overflow-hidden border-b border-white/[0.08] bg-[#090B11]",
          featured ? "lg:col-span-5 lg:border-r lg:border-b-0" : "aspect-[16/9]"
        )}
      >
        <div className="h-full w-full transition-transform duration-500 group-hover:scale-[1.03]">
          <ProjectSchematicPreview
            type={project.visualType}
            accent={project.accent}
          />
        </div>

        {/* Project Index Overlay */}
        <div className="absolute top-3 left-3 flex items-center gap-2 border border-white/10 bg-[#08090D]/90 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.22em] text-[#F5F5F7]">
          <span className={ACCENT_TEXT[project.accent]}>
            PROJECT {project.number}
          </span>
        </div>

        <div className="absolute right-3 bottom-3 border border-white/10 bg-[#08090D]/85 px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.2em] text-[#A1A6B4]">
          {project.category}
        </div>
      </div>

      {/* Content Panel */}
      <div
        className={cn(
          "flex flex-1 flex-col justify-between p-6 sm:p-7",
          featured && "lg:col-span-7"
        )}
      >
        <div>
          <div className="flex items-start justify-between gap-4">
            <div>
              <h3 className="text-xl font-semibold tracking-tight text-[#F5F5F7] transition-colors group-hover:text-[#58E6FF] sm:text-2xl">
                {project.title}
              </h3>
              <p className="mt-1 font-mono text-xs uppercase tracking-[0.14em] text-[#A1A6B4]">
                {project.subtitle}
              </p>
            </div>
            <Layers
              className={cn(
                "h-4.5 w-4.5 shrink-0 opacity-60 transition-opacity group-hover:opacity-100",
                ACCENT_TEXT[project.accent]
              )}
            />
          </div>

          <p className="mt-4 text-sm leading-relaxed text-[#A1A6B4]">
            {project.summary}
          </p>

          {/* Key Highlights */}
          <div className="mt-5 border-t border-white/[0.07] pt-4">
            <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#666C7C]">
              {project.highlightsLabel}
            </span>
            <ul className="mt-2.5 space-y-1.5">
              {project.highlights.slice(0, featured ? 4 : 3).map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-xs leading-relaxed text-[#D0D4E0]"
                >
                  <span
                    aria-hidden="true"
                    className="mt-1.5 h-1 w-1 shrink-0 bg-[#58E6FF]"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Footer: Tech tags + Actions */}
        <div className="mt-6 border-t border-white/[0.07] pt-5">
          <div className="flex flex-wrap gap-1.5">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="border border-white/[0.09] bg-[#08090D]/90 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[#C8CDD9]"
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
            <Link
              href={`/projects/${project.slug}/`}
              className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-[#58E6FF] transition-colors hover:text-[#F5F5F7]"
            >
              <span>Inspect Project</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>

            <div className="flex items-center gap-2">
              {project.githubUrl ? (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`View ${project.title} on GitHub`}
                  className="inline-flex items-center gap-1.5 border border-white/10 bg-[#08090D] px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-[#A1A6B4] transition-colors hover:border-[#58E6FF]/60 hover:text-[#58E6FF]"
                >
                  <GitHubIcon className="h-3.5 w-3.5" />
                  <span>Repo</span>
                </a>
              ) : null}

              {project.liveUrl ? (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Open live demo for ${project.title}`}
                  className="inline-flex items-center gap-1.5 border border-white/10 bg-[#08090D] px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-[#A1A6B4] transition-colors hover:border-[#9B70FF]/60 hover:text-[#9B70FF]"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  <span>Live</span>
                </a>
              ) : null}
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}

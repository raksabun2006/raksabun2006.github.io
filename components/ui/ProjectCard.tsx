"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, ExternalLink, Layers } from "lucide-react";
import { GitHubIcon } from "@/components/ui/GitHubIcon";
import type {
  ProjectAccent,
  ProjectItem,
  ProjectVisualType,
} from "@/data/projects";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";

const ACCENT_HEX: Record<ProjectAccent, string> = {
  cyan: "#0284C7",
  blue: "#2563EB",
  purple: "#7C3AED",
  orange: "#EA580C",
};

const ACCENT_BORDER: Record<ProjectAccent, string> = {
  cyan: "group-hover:border-[#0284C7]/60",
  blue: "group-hover:border-[#2563EB]/60",
  purple: "group-hover:border-[#7C3AED]/60",
  orange: "group-hover:border-[#EA580C]/60",
};

const ACCENT_TEXT: Record<ProjectAccent, string> = {
  cyan: "text-[#0284C7]",
  blue: "text-[#2563EB]",
  purple: "text-[#7C3AED]",
  orange: "text-[#EA580C]",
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
        <rect width="420" height="210" fill="#F8FAFC" />
        <path
          d="M0 42H420 M0 84H420 M0 126H420 M0 168H420 M70 0V210 M140 0V210 M210 0V210 M280 0V210 M350 0V210"
          stroke="rgba(15,23,42,0.05)"
        />
        {/* Top bar */}
        <rect
          x="22"
          y="20"
          width="376"
          height="26"
          fill="#FFFFFF"
          stroke="rgba(15,23,42,0.12)"
        />
        <circle cx="36" cy="33" r="3" fill={color} />
        <rect x="48" y="30" width="96" height="6" fill="rgba(15,23,42,0.16)" />
        <rect x="330" y="29" width="54" height="8" fill={color} fillOpacity="0.2" />

        {/* Left nav rail */}
        <rect
          x="22"
          y="54"
          width="88"
          height="136"
          fill="#FFFFFF"
          stroke="rgba(15,23,42,0.1)"
        />
        <rect x="34" y="68" width="60" height="6" fill={color} fillOpacity="0.85" />
        <rect x="34" y="86" width="52" height="5" fill="rgba(15,23,42,0.14)" />
        <rect x="34" y="102" width="58" height="5" fill="rgba(15,23,42,0.14)" />
        <rect x="34" y="118" width="44" height="5" fill="rgba(15,23,42,0.14)" />

        {/* Operational modules */}
        <rect
          x="120"
          y="54"
          width="132"
          height="62"
          fill="#FFFFFF"
          stroke={color}
          strokeOpacity="0.55"
        />
        <text
          x="132"
          y="74"
          fill={color}
          fontSize="8"
          fontFamily="monospace"
          fontWeight="600"
        >
          SPRING BOOT API
        </text>
        <rect x="132" y="84" width="96" height="4" fill="rgba(15,23,42,0.18)" />
        <rect x="132" y="95" width="72" height="4" fill={color} fillOpacity="0.45" />

        <rect
          x="262"
          y="54"
          width="136"
          height="62"
          fill="#FFFFFF"
          stroke="#7C3AED"
          strokeOpacity="0.5"
        />
        <text
          x="274"
          y="74"
          fill="#7C3AED"
          fontSize="8"
          fontFamily="monospace"
          fontWeight="600"
        >
          POSTGRESQL DATA
        </text>
        <rect x="274" y="84" width="108" height="4" fill="rgba(15,23,42,0.16)" />
        <rect x="274" y="95" width="82" height="4" fill="#7C3AED" fillOpacity="0.45" />

        {/* Workflow table panel */}
        <rect
          x="120"
          y="126"
          width="278"
          height="64"
          fill="#FFFFFF"
          stroke="rgba(15,23,42,0.1)"
        />
        <path
          d="M134 146H384 M134 162H384 M134 178H384"
          stroke="rgba(15,23,42,0.08)"
        />
        <rect x="134" y="136" width="84" height="5" fill={color} fillOpacity="0.65" />
        <rect x="134" y="152" width="142" height="4" fill="rgba(15,23,42,0.16)" />
        <rect x="134" y="168" width="118" height="4" fill="rgba(15,23,42,0.16)" />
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
        <rect width="420" height="210" fill="#F8FAFC" />
        <path
          d="M0 35H420 M0 70H420 M0 105H420 M0 140H420 M0 175H420"
          stroke="rgba(15,23,42,0.05)"
        />
        {/* Shield & Identity Core */}
        <polygon
          points="210,32 254,50 254,104 210,132 166,104 166,50"
          fill="#FFFFFF"
          stroke={color}
          strokeWidth="1.6"
        />
        <text
          x="210"
          y="78"
          textAnchor="middle"
          fill={color}
          fontSize="8.5"
          fontFamily="monospace"
          fontWeight="700"
        >
          KEYCLOAK
        </text>
        <text
          x="210"
          y="93"
          textAnchor="middle"
          fill="#0B0E17"
          fontSize="8"
          fontFamily="monospace"
          fontWeight="600"
        >
          RBAC AUTH
        </text>

        <path
          d="M116 74 L166 74 M254 74 L304 74 M210 132 L210 156"
          stroke={color}
          strokeOpacity="0.7"
          strokeWidth="1.5"
        />

        <rect
          x="26"
          y="50"
          width="90"
          height="48"
          fill="#FFFFFF"
          stroke="#0284C7"
          strokeOpacity="0.6"
        />
        <text
          x="71"
          y="72"
          textAnchor="middle"
          fill="#0284C7"
          fontSize="8"
          fontFamily="monospace"
          fontWeight="600"
        >
          ORG ADMIN
        </text>
        <text
          x="71"
          y="85"
          textAnchor="middle"
          fill="#475569"
          fontSize="7"
          fontFamily="monospace"
        >
          NEXT.JS UI
        </text>

        <rect
          x="304"
          y="50"
          width="90"
          height="48"
          fill="#FFFFFF"
          stroke="#7C3AED"
          strokeOpacity="0.6"
        />
        <text
          x="349"
          y="72"
          textAnchor="middle"
          fill="#7C3AED"
          fontSize="8"
          fontFamily="monospace"
          fontWeight="600"
        >
          PERMISSIONS
        </text>
        <text
          x="349"
          y="85"
          textAnchor="middle"
          fill="#475569"
          fontSize="7"
          fontFamily="monospace"
        >
          ROLE APIS
        </text>

        <rect
          x="130"
          y="156"
          width="160"
          height="32"
          fill="#FFFFFF"
          stroke="rgba(15,23,42,0.16)"
        />
        <text
          x="210"
          y="176"
          textAnchor="middle"
          fill="#0B0E17"
          fontSize="8"
          fontFamily="monospace"
          fontWeight="600"
        >
          SPRING BOOT // POSTGRESQL
        </text>
      </svg>
    );
  }

  if (type === "mart-system") {
    return (
      <svg
        viewBox="0 0 420 210"
        className="h-full w-full"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <rect width="420" height="210" fill="#F8FAFC" />
        <path
          d="M0 42H420 M0 84H420 M0 126H420 M0 168H420 M84 0V210 M168 0V210 M252 0V210 M336 0V210"
          stroke="rgba(15,23,42,0.05)"
        />
        {/* Next.js Client Layer */}
        <rect
          x="24"
          y="46"
          width="102"
          height="118"
          fill="#FFFFFF"
          stroke="#0284C7"
          strokeOpacity="0.6"
        />
        <text
          x="75"
          y="76"
          textAnchor="middle"
          fill="#0284C7"
          fontSize="8"
          fontFamily="monospace"
          fontWeight="600"
        >
          NEXT.JS
        </text>
        <text
          x="75"
          y="92"
          textAnchor="middle"
          fill="#0B0E17"
          fontSize="7.5"
          fontFamily="monospace"
          fontWeight="600"
        >
          ECOMMERCE
        </text>
        <text
          x="75"
          y="106"
          textAnchor="middle"
          fill="#475569"
          fontSize="7"
          fontFamily="monospace"
        >
          &amp; BUSINESS UI
        </text>
        <rect x="40" y="124" width="70" height="6" fill="#0284C7" fillOpacity="0.3" />
        <rect x="40" y="138" width="54" height="5" fill="rgba(15,23,42,0.14)" />

        {/* Connectors */}
        <path
          d="M126 105 H162 M260 105 H292 M260 105 L276 105 L276 62 L292 62 M260 105 L276 105 L276 148 L292 148"
          stroke={color}
          strokeOpacity="0.75"
          strokeWidth="1.5"
        />

        {/* Spring Boot REST API Core */}
        <rect
          x="162"
          y="58"
          width="98"
          height="94"
          fill="#FFFFFF"
          stroke={color}
          strokeWidth="1.6"
        />
        <text
          x="211"
          y="92"
          textAnchor="middle"
          fill="#0B0E17"
          fontSize="8.5"
          fontFamily="monospace"
          fontWeight="700"
        >
          SPRING BOOT
        </text>
        <text
          x="211"
          y="108"
          textAnchor="middle"
          fill={color}
          fontSize="7.5"
          fontFamily="monospace"
          fontWeight="600"
        >
          REST API
        </text>
        <text
          x="211"
          y="124"
          textAnchor="middle"
          fill="#475569"
          fontSize="7"
          fontFamily="monospace"
        >
          JAVA CORE
        </text>

        {/* PostgreSQL + AWS Infrastructure */}
        <rect
          x="292"
          y="36"
          width="104"
          height="52"
          fill="#FFFFFF"
          stroke={color}
          strokeOpacity="0.65"
        />
        <text
          x="344"
          y="59"
          textAnchor="middle"
          fill="#0B0E17"
          fontSize="8"
          fontFamily="monospace"
          fontWeight="600"
        >
          POSTGRESQL
        </text>
        <text
          x="344"
          y="73"
          textAnchor="middle"
          fill={color}
          fontSize="7"
          fontFamily="monospace"
        >
          DATABASE
        </text>

        <rect
          x="292"
          y="122"
          width="104"
          height="52"
          fill="#FFFFFF"
          stroke="#EA580C"
          strokeOpacity="0.65"
        />
        <text
          x="344"
          y="145"
          textAnchor="middle"
          fill="#EA580C"
          fontSize="8.5"
          fontFamily="monospace"
          fontWeight="700"
        >
          AWS
        </text>
        <text
          x="344"
          y="159"
          textAnchor="middle"
          fill="#475569"
          fontSize="7"
          fontFamily="monospace"
        >
          INFRASTRUCTURE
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
      <rect width="420" height="210" fill="#F8FAFC" />
      <rect
        x="62"
        y="22"
        width="108"
        height="166"
        rx="8"
        fill="#FFFFFF"
        stroke={color}
        strokeWidth="1.6"
      />
      <rect
        x="96"
        y="30"
        width="40"
        height="4"
        rx="2"
        fill="rgba(15,23,42,0.18)"
      />
      <rect
        x="74"
        y="44"
        width="84"
        height="48"
        fill="#F8FAFC"
        stroke={color}
        strokeOpacity="0.45"
      />
      <rect
        x="74"
        y="102"
        width="38"
        height="36"
        fill="#F8FAFC"
        stroke="rgba(15,23,42,0.14)"
      />
      <rect
        x="120"
        y="102"
        width="38"
        height="36"
        fill="#F8FAFC"
        stroke="#7C3AED"
        strokeOpacity="0.45"
      />
      <rect
        x="74"
        y="148"
        width="84"
        height="24"
        fill={color}
        fillOpacity="0.14"
        stroke={color}
        strokeOpacity="0.65"
      />
      <text
        x="116"
        y="163"
        textAnchor="middle"
        fill="#0B0E17"
        fontSize="7.5"
        fontFamily="monospace"
        fontWeight="600"
      >
        FLUTTER UI
      </text>

      <path d="M170 105 H232" stroke={color} strokeWidth="1.5" />
      <rect
        x="232"
        y="52"
        width="148"
        height="106"
        fill="#FFFFFF"
        stroke="#7C3AED"
        strokeOpacity="0.55"
      />
      <text
        x="306"
        y="84"
        textAnchor="middle"
        fill="#0284C7"
        fontSize="8.5"
        fontFamily="monospace"
        fontWeight="700"
      >
        DIO HTTP CLIENT
      </text>
      <text
        x="306"
        y="104"
        textAnchor="middle"
        fill="#0B0E17"
        fontSize="8"
        fontFamily="monospace"
        fontWeight="600"
      >
        REST API GATEWAY
      </text>
      <rect x="254" y="118" width="104" height="5" fill="#0284C7" fillOpacity="0.45" />
      <rect x="254" y="130" width="76" height="5" fill="#7C3AED" fillOpacity="0.45" />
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
        "group hud-panel flex flex-col overflow-hidden transition-all duration-300 hover:shadow-[0_22px_48px_-20px_rgba(15,23,42,0.16)]",
        ACCENT_BORDER[project.accent],
        featured && "lg:col-span-2 lg:grid lg:grid-cols-12"
      )}
    >
      {/* Visual Preview Panel */}
      <div
        className={cn(
          "relative overflow-hidden border-b border-slate-900/[0.08] bg-[#F8FAFC]",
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
        <div className="absolute top-3 left-3 flex items-center gap-2 border border-slate-900/12 bg-white/95 px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-[#0B0E17] shadow-2xs">
          <span className={ACCENT_TEXT[project.accent]}>
            PROJECT {project.number}
          </span>
        </div>

        <div className="absolute right-3 bottom-3 border border-slate-900/10 bg-white/90 px-2.5 py-1 font-mono text-[9px] font-medium uppercase tracking-[0.2em] text-[#475569]">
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
              <h3 className="text-xl font-semibold tracking-tight text-[#0B0E17] transition-colors group-hover:text-[#0284C7] sm:text-2xl">
                {project.title}
              </h3>
              <p className="mt-1 font-mono text-xs uppercase tracking-[0.14em] text-[#475569]">
                {project.subtitle}
              </p>
            </div>
            <Layers
              className={cn(
                "h-4.5 w-4.5 shrink-0 opacity-75 transition-opacity group-hover:opacity-100",
                ACCENT_TEXT[project.accent]
              )}
            />
          </div>

          <p className="mt-4 text-sm leading-relaxed text-[#475569]">
            {project.summary}
          </p>

          {/* Key Highlights */}
          <div className="mt-5 border-t border-slate-900/[0.08] pt-4">
            <span className="font-mono text-[10px] font-medium uppercase tracking-[0.22em] text-[#64748B]">
              {project.highlightsLabel}
            </span>
            <ul className="mt-2.5 space-y-1.5">
              {project.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-xs leading-relaxed text-[#1E293B]"
                >
                  <span
                    aria-hidden="true"
                    className="mt-1.5 h-1 w-1 shrink-0 bg-[#0284C7]"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Footer: Tech tags + Actions */}
        <div className="mt-6 border-t border-slate-900/[0.08] pt-5">
          <div className="flex flex-wrap gap-1.5">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="border border-slate-900/10 bg-[#F8FAFC] px-2.5 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-[#334155]"
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
            <Link
              href={`/projects/${project.slug}/`}
              className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#0284C7] transition-colors hover:text-[#0B0E17]"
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
                  className="inline-flex items-center gap-1.5 border border-slate-900/12 bg-white px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-[#475569] transition-colors hover:border-[#0284C7] hover:text-[#0284C7]"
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
                  className="inline-flex items-center gap-1.5 border border-slate-900/12 bg-white px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-[#475569] transition-colors hover:border-[#7C3AED] hover:text-[#7C3AED]"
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

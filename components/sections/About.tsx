"use client";

import { Cpu, Database, Lock, Cloud, GraduationCap, Compass } from "lucide-react";
import { SITE_PROFILE } from "@/data/profile";
import { EDUCATION } from "@/data/education";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/animations/Reveal";

const INTEREST_ICONS = [Cpu, Lock, Database, Cloud];

export function About() {
  const { about } = SITE_PROFILE;

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative border-t border-slate-900/[0.07] bg-white py-24 sm:py-28 lg:py-32"
    >
      <div className="tech-grid-fine pointer-events-none absolute inset-0 opacity-65" />

      <div className="relative z-10 mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <Reveal>
          <SectionHeading
            headingId="about-heading"
            eyebrow={about.eyebrow}
            title={about.title}
            rightSlot={
              <div className="flex items-center gap-3 border border-slate-900/[0.09] bg-[#F8FAFC] px-4 py-2 font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-[#475569]">
                <span className="h-1.5 w-1.5 bg-[#0284C7] shadow-[0_0_8px_rgba(2,132,199,0.5)]" />
                <span>{SITE_PROFILE.location}</span>
              </div>
            }
          />
        </Reveal>

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Left Column: Narrative + Interests + Career Focus */}
          <div className="flex flex-col gap-6 lg:col-span-7">
            <Reveal delay={0.05}>
              <div className="hud-panel p-6 sm:p-8">
                <div className="mb-4 flex items-center justify-between font-mono text-[10px] font-medium uppercase tracking-[0.24em] text-[#64748B]">
                  <span>BIO // OVERVIEW</span>
                  <span className="text-[#0284C7]">{SITE_PROFILE.brand}</span>
                </div>

                <div className="space-y-4 text-base leading-relaxed text-[#1E293B] sm:text-[1.06rem]">
                  {about.paragraphs.map((paragraph, index) => (
                    <p key={index}>{paragraph}</p>
                  ))}
                </div>

                <div className="mt-6 border-t border-slate-900/[0.08] pt-5">
                  <div className="mb-2 flex items-center gap-2 font-mono text-[10px] font-semibold uppercase tracking-[0.24em] text-[#7C3AED]">
                    <Compass className="h-3.5 w-3.5" />
                    <span>CAREER FOCUS</span>
                  </div>
                  <p className="text-sm leading-relaxed text-[#475569]">
                    {about.careerFocus}
                  </p>
                </div>
              </div>
            </Reveal>

            {/* Development Interests Grid */}
            <Reveal delay={0.12}>
              <div className="grid gap-4 sm:grid-cols-2">
                {about.interests.map((interest, idx) => {
                  const Icon = INTEREST_ICONS[idx % INTEREST_ICONS.length];
                  return (
                    <div
                      key={interest}
                      className="group relative border border-slate-900/[0.09] bg-[#F8FAFC] p-5 transition-all duration-300 hover:border-[#0284C7]/50 hover:bg-white hover:shadow-[0_12px_28px_-14px_rgba(2,132,199,0.22)]"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex h-9 w-9 items-center justify-center border border-slate-900/10 bg-white text-[#0284C7] shadow-2xs transition-transform duration-300 group-hover:scale-105 group-hover:border-[#0284C7]/60">
                          <Icon className="h-4 w-4" />
                        </div>
                        <span className="font-mono text-[10px] text-[#64748B]">
                          0{idx + 1}
                        </span>
                      </div>
                      <p className="mt-4 font-mono text-xs font-medium uppercase tracking-[0.14em] text-[#0B0E17]">
                        {interest}
                      </p>
                    </div>
                  );
                })}
              </div>
            </Reveal>
          </div>

          {/* Right Column: Bright Blueprint Architecture Schematic + Education Snapshot */}
          <div className="flex flex-col gap-6 lg:col-span-5">
            <Reveal delay={0.1}>
              <div className="hud-panel overflow-hidden p-6">
                <div className="mb-4 flex items-center justify-between border-b border-slate-900/[0.08] pb-3 font-mono text-[10px] font-medium uppercase tracking-[0.24em] text-[#64748B]">
                  <span>ARCHITECTURE // TOPOLOGY</span>
                  <span className="text-[#0284C7]">REST &amp; CLOUD</span>
                </div>

                {/* Architectural Light Blueprint Schematic */}
                <div className="relative border border-slate-900/[0.08] bg-[#F8FAFC] p-4">
                  <svg
                    viewBox="0 0 380 230"
                    className="h-auto w-full"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    role="img"
                    aria-label="Backend system architecture schematic showing client, API security gateway, Spring Boot services, databases, and cloud infrastructure"
                  >
                    <path
                      d="M0 46H380 M0 115H380 M0 184H380 M95 0V230 M190 0V230 M285 0V230"
                      stroke="rgba(15,23,42,0.06)"
                      strokeWidth="1"
                    />
                    {/* Connector traces with live animated request packets */}
                    <path
                      id="trace-web"
                      d="M90 52 L145 52 L145 115 L155 115"
                      stroke="#0284C7"
                      strokeOpacity="0.7"
                      strokeWidth="1.5"
                    />
                    <path
                      id="trace-mobile"
                      d="M90 178 L145 178 L145 115 L155 115"
                      stroke="#7C3AED"
                      strokeOpacity="0.7"
                      strokeWidth="1.5"
                    />
                    <path
                      id="trace-db"
                      d="M235 115 L268 115 L268 52 L285 52"
                      stroke="#2563EB"
                      strokeOpacity="0.75"
                      strokeWidth="1.5"
                    />
                    <path
                      id="trace-cache"
                      d="M235 115 L285 115"
                      stroke="#0284C7"
                      strokeOpacity="0.8"
                      strokeWidth="1.5"
                    />
                    <path
                      id="trace-cloud"
                      d="M235 115 L268 115 L268 178 L285 178"
                      stroke="#EA580C"
                      strokeOpacity="0.7"
                      strokeWidth="1.5"
                    />

                    {/* Animated live data packets traversing the backend graph */}
                    <circle r="3" fill="#0284C7">
                      <animateMotion dur="2.4s" repeatCount="indefinite">
                        <mpath href="#trace-web" />
                      </animateMotion>
                    </circle>
                    <circle r="3" fill="#7C3AED">
                      <animateMotion dur="2.8s" begin="0.8s" repeatCount="indefinite">
                        <mpath href="#trace-mobile" />
                      </animateMotion>
                    </circle>
                    <circle r="3" fill="#2563EB">
                      <animateMotion dur="2.2s" begin="0.4s" repeatCount="indefinite">
                        <mpath href="#trace-db" />
                      </animateMotion>
                    </circle>
                    <circle r="3" fill="#0284C7">
                      <animateMotion dur="1.8s" begin="1.1s" repeatCount="indefinite">
                        <mpath href="#trace-cache" />
                      </animateMotion>
                    </circle>
                    <circle r="3" fill="#EA580C">
                      <animateMotion dur="2.6s" begin="0.6s" repeatCount="indefinite">
                        <mpath href="#trace-cloud" />
                      </animateMotion>
                    </circle>

                    {/* Left nodes: Clients */}
                    <rect
                      x="14"
                      y="32"
                      width="76"
                      height="40"
                      fill="#FFFFFF"
                      stroke="#0284C7"
                      strokeOpacity="0.6"
                    />
                    <text
                      x="52"
                      y="50"
                      textAnchor="middle"
                      fill="#0B0E17"
                      fontSize="8"
                      fontFamily="monospace"
                      fontWeight="600"
                    >
                      NEXT.JS
                    </text>
                    <text
                      x="52"
                      y="62"
                      textAnchor="middle"
                      fill="#0284C7"
                      fontSize="7"
                      fontFamily="monospace"
                    >
                      WEB UI
                    </text>

                    <rect
                      x="14"
                      y="158"
                      width="76"
                      height="40"
                      fill="#FFFFFF"
                      stroke="#7C3AED"
                      strokeOpacity="0.6"
                    />
                    <text
                      x="52"
                      y="176"
                      textAnchor="middle"
                      fill="#0B0E17"
                      fontSize="8"
                      fontFamily="monospace"
                      fontWeight="600"
                    >
                      FLUTTER
                    </text>
                    <text
                      x="52"
                      y="188"
                      textAnchor="middle"
                      fill="#7C3AED"
                      fontSize="7"
                      fontFamily="monospace"
                    >
                      MOBILE
                    </text>

                    {/* Center core: API & Security */}
                    <rect
                      x="155"
                      y="78"
                      width="80"
                      height="74"
                      fill="#FFFFFF"
                      stroke="#0284C7"
                      strokeWidth="1.6"
                    />
                    <text
                      x="195"
                      y="104"
                      textAnchor="middle"
                      fill="#0284C7"
                      fontSize="7.5"
                      fontFamily="monospace"
                      fontWeight="600"
                    >
                      CORE API
                    </text>
                    <text
                      x="195"
                      y="120"
                      textAnchor="middle"
                      fill="#0B0E17"
                      fontSize="8.5"
                      fontFamily="monospace"
                      fontWeight="700"
                    >
                      SPRING
                    </text>
                    <text
                      x="195"
                      y="134"
                      textAnchor="middle"
                      fill="#475569"
                      fontSize="7"
                      fontFamily="monospace"
                    >
                      SECURITY
                    </text>

                    {/* Right nodes: Storage & Cloud */}
                    <rect
                      x="285"
                      y="32"
                      width="80"
                      height="40"
                      fill="#FFFFFF"
                      stroke="#2563EB"
                      strokeOpacity="0.6"
                    />
                    <text
                      x="325"
                      y="50"
                      textAnchor="middle"
                      fill="#0B0E17"
                      fontSize="8"
                      fontFamily="monospace"
                      fontWeight="600"
                    >
                      POSTGRES
                    </text>
                    <text
                      x="325"
                      y="62"
                      textAnchor="middle"
                      fill="#2563EB"
                      fontSize="7"
                      fontFamily="monospace"
                    >
                      MYSQL
                    </text>

                    <rect
                      x="285"
                      y="95"
                      width="80"
                      height="40"
                      fill="#FFFFFF"
                      stroke="#0284C7"
                      strokeOpacity="0.6"
                    />
                    <text
                      x="325"
                      y="113"
                      textAnchor="middle"
                      fill="#0B0E17"
                      fontSize="8"
                      fontFamily="monospace"
                      fontWeight="600"
                    >
                      REDIS
                    </text>
                    <text
                      x="325"
                      y="125"
                      textAnchor="middle"
                      fill="#0284C7"
                      fontSize="7"
                      fontFamily="monospace"
                    >
                      CACHE
                    </text>

                    <rect
                      x="285"
                      y="158"
                      width="80"
                      height="40"
                      fill="#FFFFFF"
                      stroke="#EA580C"
                      strokeOpacity="0.6"
                    />
                    <text
                      x="325"
                      y="176"
                      textAnchor="middle"
                      fill="#0B0E17"
                      fontSize="8"
                      fontFamily="monospace"
                      fontWeight="600"
                    >
                      AWS / S3
                    </text>
                    <text
                      x="325"
                      y="188"
                      textAnchor="middle"
                      fill="#EA580C"
                      fontSize="7"
                      fontFamily="monospace"
                    >
                      DOCKER
                    </text>
                  </svg>
                </div>

                {/* Education quick reference */}
                <div className="mt-5 border-t border-slate-900/[0.08] pt-5">
                  <div className="mb-3 flex items-center gap-2 font-mono text-[10px] font-semibold uppercase tracking-[0.24em] text-[#0284C7]">
                    <GraduationCap className="h-3.5 w-3.5" />
                    <span>ACADEMIC &amp; SPECIALIZED TRAINING</span>
                  </div>
                  <div className="space-y-3">
                    {EDUCATION.map((edu) => (
                      <div
                        key={edu.id}
                        className="flex items-center justify-between border border-slate-900/[0.08] bg-[#F8FAFC] px-3.5 py-2.5"
                      >
                        <div>
                          <p className="text-xs font-semibold text-[#0B0E17]">
                            {edu.institution}
                          </p>
                          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#475569]">
                            {edu.program}
                          </p>
                        </div>
                        <span className="font-mono text-[10px] text-[#64748B]">
                          {edu.code}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

"use client";

import { Cpu, Database, Lock, Cloud, GraduationCap, Compass } from "lucide-react";
import { SITE_PROFILE } from "@/data/profile";
import { EDUCATION } from "@/data/experience";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/animations/Reveal";

const INTEREST_ICONS = [Cpu, Lock, Database, Cloud];

export function About() {
  const { about } = SITE_PROFILE;

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative border-t border-white/[0.06] bg-[#08090D] py-24 sm:py-28 lg:py-32"
    >
      <div className="tech-grid-fine pointer-events-none absolute inset-0 opacity-40" />

      <div className="relative z-10 mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <Reveal>
          <SectionHeading
            headingId="about-heading"
            eyebrow={about.eyebrow}
            title={about.title}
            rightSlot={
              <div className="flex items-center gap-3 border border-white/[0.08] bg-[#111319]/80 px-4 py-2 font-mono text-[11px] uppercase tracking-[0.2em] text-[#A1A6B4]">
                <span className="h-1.5 w-1.5 bg-[#58E6FF] shadow-[0_0_8px_#58E6FF]" />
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
                <div className="mb-4 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.24em] text-[#666C7C]">
                  <span>BIO // OVERVIEW</span>
                  <span className="text-[#58E6FF]">{SITE_PROFILE.brand}</span>
                </div>

                <div className="space-y-4 text-base leading-relaxed text-[#D8DCE6] sm:text-[1.06rem]">
                  {about.paragraphs.map((paragraph, index) => (
                    <p key={index}>{paragraph}</p>
                  ))}
                </div>

                <div className="mt-6 border-t border-white/[0.08] pt-5">
                  <div className="mb-2 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.24em] text-[#9B70FF]">
                    <Compass className="h-3.5 w-3.5" />
                    <span>CAREER FOCUS</span>
                  </div>
                  <p className="text-sm leading-relaxed text-[#A1A6B4]">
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
                      className="group relative border border-white/[0.08] bg-[#101116]/90 p-5 transition-all duration-300 hover:border-[#58E6FF]/45 hover:bg-[#111319]"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex h-9 w-9 items-center justify-center border border-white/10 bg-[#08090D] text-[#58E6FF] transition-transform duration-300 group-hover:scale-105 group-hover:border-[#58E6FF]/60">
                          <Icon className="h-4 w-4" />
                        </div>
                        <span className="font-mono text-[10px] text-[#666C7C]">
                          0{idx + 1}
                        </span>
                      </div>
                      <p className="mt-4 font-mono text-xs uppercase tracking-[0.14em] text-[#F5F5F7]">
                        {interest}
                      </p>
                    </div>
                  );
                })}
              </div>
            </Reveal>
          </div>

          {/* Right Column: Live System Architecture Schematic + Education Snapshot */}
          <div className="flex flex-col gap-6 lg:col-span-5">
            <Reveal delay={0.1}>
              <div className="hud-panel overflow-hidden p-6">
                <div className="mb-4 flex items-center justify-between border-b border-white/[0.07] pb-3 font-mono text-[10px] uppercase tracking-[0.24em] text-[#666C7C]">
                  <span>ARCHITECTURE // TOPOLOGY</span>
                  <span className="text-[#58E6FF]">REST &amp; CLOUD</span>
                </div>

                {/* Animated technical system schematic */}
                <div className="relative bg-[#08090D]/90 p-4 border border-white/[0.06]">
                  <svg
                    viewBox="0 0 380 230"
                    className="h-auto w-full"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    role="img"
                    aria-label="Backend system architecture schematic showing client, API security gateway, Spring Boot services, databases, and cloud infrastructure"
                  >
                    {/* Grid lines */}
                    <path
                      d="M0 46H380 M0 115H380 M0 184H380 M95 0V230 M190 0V230 M285 0V230"
                      stroke="rgba(245,245,247,0.05)"
                      strokeWidth="1"
                    />
                    {/* Connector traces */}
                    <path
                      d="M90 52 L145 52 L145 115 L155 115"
                      stroke="#58E6FF"
                      strokeOpacity="0.65"
                      strokeWidth="1.4"
                    />
                    <path
                      d="M90 178 L145 178 L145 115 L155 115"
                      stroke="#9B70FF"
                      strokeOpacity="0.65"
                      strokeWidth="1.4"
                    />
                    <path
                      d="M235 115 L268 115 L268 52 L285 52"
                      stroke="#527BFF"
                      strokeOpacity="0.7"
                      strokeWidth="1.4"
                    />
                    <path
                      d="M235 115 L285 115"
                      stroke="#58E6FF"
                      strokeOpacity="0.75"
                      strokeWidth="1.4"
                    />
                    <path
                      d="M235 115 L268 115 L268 178 L285 178"
                      stroke="#FF806B"
                      strokeOpacity="0.65"
                      strokeWidth="1.4"
                    />

                    {/* Left nodes: Clients */}
                    <rect
                      x="14"
                      y="32"
                      width="76"
                      height="40"
                      fill="#111319"
                      stroke="#58E6FF"
                      strokeOpacity="0.55"
                    />
                    <text
                      x="52"
                      y="50"
                      textAnchor="middle"
                      fill="#F5F5F7"
                      fontSize="8"
                      fontFamily="monospace"
                    >
                      NEXT.JS
                    </text>
                    <text
                      x="52"
                      y="62"
                      textAnchor="middle"
                      fill="#58E6FF"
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
                      fill="#111319"
                      stroke="#9B70FF"
                      strokeOpacity="0.55"
                    />
                    <text
                      x="52"
                      y="176"
                      textAnchor="middle"
                      fill="#F5F5F7"
                      fontSize="8"
                      fontFamily="monospace"
                    >
                      FLUTTER
                    </text>
                    <text
                      x="52"
                      y="188"
                      textAnchor="middle"
                      fill="#9B70FF"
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
                      fill="#141824"
                      stroke="#58E6FF"
                      strokeWidth="1.4"
                    />
                    <text
                      x="195"
                      y="104"
                      textAnchor="middle"
                      fill="#58E6FF"
                      fontSize="7.5"
                      fontFamily="monospace"
                    >
                      CORE API
                    </text>
                    <text
                      x="195"
                      y="120"
                      textAnchor="middle"
                      fill="#F5F5F7"
                      fontSize="8.5"
                      fontFamily="monospace"
                    >
                      SPRING
                    </text>
                    <text
                      x="195"
                      y="134"
                      textAnchor="middle"
                      fill="#A1A6B4"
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
                      fill="#111319"
                      stroke="#527BFF"
                      strokeOpacity="0.6"
                    />
                    <text
                      x="325"
                      y="50"
                      textAnchor="middle"
                      fill="#F5F5F7"
                      fontSize="8"
                      fontFamily="monospace"
                    >
                      POSTGRES
                    </text>
                    <text
                      x="325"
                      y="62"
                      textAnchor="middle"
                      fill="#527BFF"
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
                      fill="#111319"
                      stroke="#58E6FF"
                      strokeOpacity="0.55"
                    />
                    <text
                      x="325"
                      y="113"
                      textAnchor="middle"
                      fill="#F5F5F7"
                      fontSize="8"
                      fontFamily="monospace"
                    >
                      REDIS
                    </text>
                    <text
                      x="325"
                      y="125"
                      textAnchor="middle"
                      fill="#58E6FF"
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
                      fill="#111319"
                      stroke="#FF806B"
                      strokeOpacity="0.55"
                    />
                    <text
                      x="325"
                      y="176"
                      textAnchor="middle"
                      fill="#F5F5F7"
                      fontSize="8"
                      fontFamily="monospace"
                    >
                      AWS / S3
                    </text>
                    <text
                      x="325"
                      y="188"
                      textAnchor="middle"
                      fill="#FF806B"
                      fontSize="7"
                      fontFamily="monospace"
                    >
                      DOCKER
                    </text>
                  </svg>
                </div>

                {/* Education quick reference */}
                <div className="mt-5 border-t border-white/[0.08] pt-5">
                  <div className="mb-3 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.24em] text-[#58E6FF]">
                    <GraduationCap className="h-3.5 w-3.5" />
                    <span>ACADEMIC &amp; SPECIALIZED TRAINING</span>
                  </div>
                  <div className="space-y-3">
                    {EDUCATION.map((edu) => (
                      <div
                        key={edu.id}
                        className="flex items-center justify-between border border-white/[0.07] bg-[#08090D]/80 px-3.5 py-2.5"
                      >
                        <div>
                          <p className="text-xs font-medium text-[#F5F5F7]">
                            {edu.institution}
                          </p>
                          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#A1A6B4]">
                            {edu.program}
                          </p>
                        </div>
                        <span className="font-mono text-[10px] text-[#666C7C]">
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

import { Globe, Mail, MapPin, ArrowUpRight } from "lucide-react";
import { GitHubIcon } from "@/components/ui/GitHubIcon";
import { SITE_PROFILE } from "@/data/profile";
import { TechButton } from "@/components/ui/Button";
import { Reveal } from "@/components/animations/Reveal";

export function Contact() {
  const { contact, githubUrl, githubHandle, portfolioUrl, portfolioDisplay, email, location } =
    SITE_PROFILE;

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative overflow-hidden border-t border-white/[0.06] bg-[#08090D] py-24 sm:py-28 lg:py-36"
    >
      {/* Subtle architectural glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-[420px] w-[620px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[130px]"
        style={{
          background:
            "radial-gradient(circle, rgba(88,230,255,0.14) 0%, rgba(155,112,255,0.12) 48%, transparent 75%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <Reveal>
          <div className="hud-panel p-8 sm:p-12 lg:p-16">
            <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
              {/* Left: Call to action headline */}
              <div className="lg:col-span-7">
                <div className="mb-4 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.26em] text-[#58E6FF]">
                  <span className="h-1.5 w-1.5 bg-[#58E6FF] shadow-[0_0_10px_#58E6FF]" />
                  <span>{contact.eyebrow}</span>
                </div>

                <h2
                  id="contact-heading"
                  className="text-3xl font-bold tracking-[-0.03em] text-[#F5F5F7] sm:text-5xl lg:text-[3.4rem] lg:leading-[1.02]"
                >
                  {contact.title}
                </h2>

                <p className="mt-5 max-w-xl text-base leading-relaxed text-[#A1A6B4]">
                  {contact.description}
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <TechButton
                    href={githubUrl}
                    external
                    variant="primary"
                    size="lg"
                  >
                    <GitHubIcon className="h-4 w-4" />
                    <span>Connect on GitHub</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </TechButton>

                  <TechButton
                    href={portfolioUrl}
                    external
                    variant="secondary"
                    size="lg"
                  >
                    <Globe className="h-4 w-4" />
                    <span>{portfolioDisplay}</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </TechButton>

                  {email ? (
                    <TechButton
                      href={`mailto:${email}`}
                      external
                      variant="secondary"
                      size="lg"
                    >
                      <Mail className="h-4 w-4" />
                      <span>Email Me</span>
                    </TechButton>
                  ) : null}
                </div>
              </div>

              {/* Right: Direct Verified Channels */}
              <div className="space-y-3 lg:col-span-5">
                <a
                  href={githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between border border-white/[0.08] bg-[#08090D]/90 p-4 transition-colors hover:border-[#58E6FF]/60"
                >
                  <div className="flex items-center gap-3.5">
                    <div className="flex h-10 w-10 items-center justify-center border border-white/10 bg-[#111319] text-[#58E6FF]">
                      <GitHubIcon className="h-4.5 w-4.5" />
                    </div>
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#666C7C]">
                        GITHUB PROFILE
                      </p>
                      <p className="mt-0.5 font-mono text-xs text-[#F5F5F7] group-hover:text-[#58E6FF]">
                        github.com/{githubHandle}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-[#666C7C] transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#58E6FF]" />
                </a>

                <a
                  href={portfolioUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between border border-white/[0.08] bg-[#08090D]/90 p-4 transition-colors hover:border-[#9B70FF]/60"
                >
                  <div className="flex items-center gap-3.5">
                    <div className="flex h-10 w-10 items-center justify-center border border-white/10 bg-[#111319] text-[#9B70FF]">
                      <Globe className="h-4.5 w-4.5" />
                    </div>
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#666C7C]">
                        PORTFOLIO DOMAIN
                      </p>
                      <p className="mt-0.5 font-mono text-xs text-[#F5F5F7] group-hover:text-[#9B70FF]">
                        {portfolioUrl}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-[#666C7C] transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#9B70FF]" />
                </a>

                <div className="flex items-center justify-between border border-white/[0.08] bg-[#08090D]/90 p-4">
                  <div className="flex items-center gap-3.5">
                    <div className="flex h-10 w-10 items-center justify-center border border-white/10 bg-[#111319] text-[#FF806B]">
                      <MapPin className="h-4.5 w-4.5" />
                    </div>
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#666C7C]">
                        BASE LOCATION
                      </p>
                      <p className="mt-0.5 font-mono text-xs text-[#F5F5F7]">
                        {location}
                      </p>
                    </div>
                  </div>
                  <span className="font-mono text-[10px] text-[#666C7C]">
                    UTC+7
                  </span>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

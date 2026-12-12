"use client";

import { useEffect, useRef } from "react";
import dynamic from "next/dynamic";
import { BackgroundGrid } from "./BackgroundGrid";
import { HeroIntroPanel, HeroTechPanel } from "./HeroHUD";
import { HeroTypography } from "./HeroTypography";
import { HeroNavigation } from "./HeroNavigation";
import { ensureGsapPlugins } from "@/lib/animations";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const DeveloperScene = dynamic(
  () => import("./DeveloperScene").then((mod) => mod.DeveloperScene),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-full w-full items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <div className="h-12 w-12 animate-spin rounded-full border border-white/10 border-t-[#58E6FF]" />
          <span className="font-mono text-[10px] uppercase tracking-[0.28em] text-[#666C7C]">
            INITIALIZING 3D STAGE
          </span>
        </div>
      </div>
    ),
  }
);

export function Hero() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const scrollProgressRef = useRef<number>(0);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const gsap = ensureGsapPlugins();

    const ctx = gsap.context(() => {
      if (!reducedMotion) {
        const tl = gsap.timeline({
          defaults: { ease: "power3.out" },
        });

        tl.fromTo(
          "[data-hero-stage]",
          { opacity: 0, scale: 0.94 },
          { opacity: 1, scale: 1, duration: 0.85 },
          0.12
        )
          .fromTo(
            "[data-hero-intro]",
            { opacity: 0, y: 20 },
            { opacity: 1, y: 0, duration: 0.65 },
            0.28
          )
          .fromTo(
            "[data-hero-tech]",
            { opacity: 0, x: 18 },
            { opacity: 1, x: 0, duration: 0.6 },
            0.36
          )
          .fromTo(
            "[data-hero-tech-item]",
            { opacity: 0, y: 10 },
            { opacity: 1, y: 0, duration: 0.45, stagger: 0.08 },
            0.46
          )
          .fromTo(
            "[data-hero-word]",
            { opacity: 0, y: 26 },
            { opacity: 1, y: 0, duration: 0.65, stagger: 0.1 },
            0.48
          )
          .fromTo(
            "[data-hero-scroll-cue]",
            { opacity: 0, y: 10 },
            { opacity: 1, y: 0, duration: 0.5 },
            0.78
          );
      }

      // Connected ScrollTrigger parallax out of hero
      gsap.to(section, {
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "bottom top",
          scrub: true,
          onUpdate: (self) => {
            scrollProgressRef.current = self.progress;
          },
        },
      });
    }, section);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="home"
      ref={sectionRef}
      aria-label="Hero showcase"
      className="relative flex min-h-screen w-full flex-col justify-between overflow-hidden pt-20 pb-8 lg:min-h-[100svh] lg:pt-24 lg:pb-10"
    >
      {/* Architectural Grid, Ambient Lighting & Floating Particles */}
      <BackgroundGrid />

      {/* Central 3D Developer Character Stage (Full-bleed behind HUD on desktop, dedicated top stage on mobile) */}
      <div
        ref={stageRef}
        data-hero-stage
        className="relative z-10 mx-auto h-[370px] w-full max-w-[540px] sm:h-[430px] lg:pointer-events-auto lg:absolute lg:inset-0 lg:mx-auto lg:h-full lg:max-w-none"
      >
        <DeveloperScene scrollProgressRef={scrollProgressRef} />

        {/* Subtle circular HUD crosshair ring framing the 3D zone on desktop */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-1/2 hidden h-[440px] w-[440px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/[0.04] lg:block xl:h-[520px] xl:w-[520px]"
        />
      </div>

      {/* Foreground Futuristic HUD Composition */}
      <div className="pointer-events-none relative z-20 mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-between gap-8 px-4 sm:px-6 lg:px-10">
        {/* Top Row: Left Introduction Panel + Right Technical Panel */}
        <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-start lg:pt-2">
          <HeroIntroPanel />
          <div className="w-full lg:w-auto lg:pt-2">
            <HeroTechPanel />
          </div>
        </div>

        {/* Bottom Row: Dominant Lower-Left Typography + Scroll Cue */}
        <div className="mt-2 flex flex-col justify-between gap-6 lg:mt-auto lg:flex-row lg:items-end">
          <HeroTypography />
          <div className="lg:pr-10">
            <HeroNavigation />
          </div>
        </div>
      </div>
    </section>
  );
}

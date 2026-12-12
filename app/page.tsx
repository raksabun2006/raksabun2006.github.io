import { Hero } from "@/components/hero/Hero";
import { About } from "@/components/sections/About";
import { TechStack } from "@/components/sections/TechStack";
import { Projects } from "@/components/sections/Projects";
import { Experience } from "@/components/sections/Experience";
import { Education } from "@/components/sections/Education";
import { Contact } from "@/components/sections/Contact";
import { ScrollProgress } from "@/components/animations/ScrollProgress";

export default function HomePage() {
  return (
    <main className="relative bg-[#08090D]">
      <ScrollProgress />
      <Hero />
      <About />
      <TechStack />
      <Projects />
      <Experience />
      <Education />
      <Contact />
    </main>
  );
}

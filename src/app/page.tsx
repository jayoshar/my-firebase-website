"use client";

import { useEffect } from "react";
import { Navbar } from "@/components/portfolio/navbar";
import { Hero } from "@/components/portfolio/hero";
import { IdentityProfile } from "@/components/portfolio/identity-profile";
import { ProjectsGrid } from "@/components/portfolio/projects-grid";
import { StrategicOutput } from "@/components/portfolio/strategic-output";
import { AircraftDesegmentation } from "@/components/portfolio/aircraft-desegmentation";
import { InteractiveDemo } from "@/components/portfolio/interactive-demo";
import { SkillsDashboard } from "@/components/portfolio/skills-dashboard";
import { HobbiesSection } from "@/components/portfolio/hobbies-section";
import { ContactPanel } from "@/components/portfolio/contact-panel";
import { Footer } from "@/components/portfolio/footer";
import { CustomCursor } from "@/components/portfolio/custom-cursor";
import { ScrollProgress } from "@/components/portfolio/scroll-progress";

export default function Home() {
  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
    window.scrollTo(0, 0);
  }, []);

  return (
    <main className="relative min-h-screen bg-[#080808] text-white overflow-x-hidden selection:bg-primary selection:text-white">
      <CustomCursor />
      <ScrollProgress />
      
      <Navbar />
      
      <div className="relative z-10">
        <Hero />
        <IdentityProfile />
        <div id="projects">
          <ProjectsGrid />
        </div>
        <StrategicOutput />
        <AircraftDesegmentation />
        <InteractiveDemo />
        <SkillsDashboard />
        <HobbiesSection />
        <ContactPanel />
        <Footer />
      </div>

      <div className="fixed bottom-8 left-8 z-[100] hidden lg:block">
        <div className="h-10 w-10 rounded-full border border-white/10 flex items-center justify-center bg-black/40 backdrop-blur-md">
          <span className="font-headline font-black text-[12px] text-white/40">N</span>
        </div>
      </div>
    </main>
  );
}

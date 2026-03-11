"use client";

import { useEffect } from "react";
import { Navbar } from "@/components/portfolio/navbar";
import { Hero } from "@/components/portfolio/hero";
import { IdentityProfile } from "@/components/portfolio/identity-profile";
import { StrategicOutput } from "@/components/portfolio/strategic-output";
import { AircraftDesegmentation } from "@/components/portfolio/aircraft-desegmentation";
import { InteractiveDemo } from "@/components/portfolio/interactive-demo";
import { SkillsDashboard } from "@/components/portfolio/skills-dashboard";
import { HobbiesSection } from "@/components/portfolio/hobbies-section";
import { ContactPanel } from "@/components/portfolio/contact-panel";
import { Footer } from "@/components/portfolio/footer";
import { ParticlesBackground } from "@/components/portfolio/particles-background";
import { CustomCursor } from "@/components/portfolio/custom-cursor";

export default function Home() {
  // Ensure the page always starts at the top on reload
  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
    window.scrollTo(0, 0);
  }, []);

  return (
    <main className="relative min-h-screen bg-[#050505] text-white overflow-x-hidden selection:bg-primary selection:text-white">
      <CustomCursor />
      <ParticlesBackground />
      <Navbar />
      
      <div className="relative z-10">
        <Hero />
        <IdentityProfile />
        <StrategicOutput />
        <AircraftDesegmentation />
        <InteractiveDemo />
        <SkillsDashboard />
        <HobbiesSection />
        <ContactPanel />
        <Footer />
      </div>
    </main>
  );
}

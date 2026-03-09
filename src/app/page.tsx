"use client";

import { Navbar } from "@/components/portfolio/navbar";
import { Hero } from "@/components/portfolio/hero";
import { IdentityProfile } from "@/components/portfolio/identity-profile";
import { StrategicOutput } from "@/components/portfolio/strategic-output";
import { CoreStack } from "@/components/portfolio/core-stack";
import { Footer } from "@/components/portfolio/footer";
import { ParticlesBackground } from "@/components/portfolio/particles-background";

export default function Home() {
  return (
    <main className="relative min-h-screen bg-[#111111] text-white overflow-x-hidden">
      <ParticlesBackground />
      <Navbar />
      
      <div className="relative z-10">
        <Hero />
        <IdentityProfile />
        <StrategicOutput />
        <CoreStack />
        <Footer />
      </div>
    </main>
  );
}
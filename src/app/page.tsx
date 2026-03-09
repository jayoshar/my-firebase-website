"use client";

import { Navbar } from "@/components/portfolio/navbar";
import { Hero } from "@/components/portfolio/hero";
import { CaseStudies } from "@/components/portfolio/case-studies";
import { InteractiveDemo } from "@/components/portfolio/interactive-demo";
import { AboutContact } from "@/components/portfolio/about-contact";
import { AircraftDesegmentation } from "@/components/portfolio/aircraft-desegmentation";
import { useEffect, useState } from "react";

export default function Home() {
  const [year, setYear] = useState<number | null>(null);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return (
    <main className="relative min-h-screen bg-background overflow-x-hidden">
      <Navbar />
      
      {/* Hero section at the definitive starting point */}
      <Hero />
      
      <div className="relative z-10 space-y-0">
        <CaseStudies />
        <AircraftDesegmentation />
        <InteractiveDemo />
        <AboutContact />
      </div>

      <footer className="py-20 border-t border-foreground/5 bg-background relative z-10">
        <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="font-heading text-xs font-bold tracking-[0.3em]">
            J. SHARMA
          </div>
          <div className="text-[10px] font-heading font-medium tracking-[0.1em] text-muted-foreground">
            © {year ?? "..."} JAY SHARMA. ALL RIGHTS RESERVED.
          </div>
          <div className="flex gap-8 text-[10px] font-heading font-medium tracking-[0.1em] text-muted-foreground uppercase">
            <a href="#" className="hover:text-primary transition-colors">Legal</a>
            <a href="#" className="hover:text-primary transition-colors">Privacy</a>
          </div>
        </div>
      </footer>
    </main>
  );
}

"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, Code2, Database, BrainCircuit, LineChart, Activity, Cpu } from "lucide-react";
import { Haptics } from "@/lib/haptics";

/**
 * @fileOverview High-Fidelity Hero Section with 90FPS+ Orbital Skill Field.
 * Optimized: Aircraft removed, orbital field maintained for analytical depth.
 */

const SKILL_BADGES = [
  { name: "Python", angleOffset: 0, icon: Code2 },
  { name: "SQL", angleOffset: 60, icon: Database },
  { name: "Bayesian Models", angleOffset: 120, icon: BrainCircuit },
  { name: "Tableau", angleOffset: 180, icon: LineChart },
  { name: "Data Dynamics", angleOffset: 240, icon: Activity },
  { name: "R Stats", angleOffset: 300, icon: Cpu },
];

export function Hero() {
  const [mounted, setMounted] = useState(false);
  const badgeRefs = useRef<(HTMLDivElement | null)[]>([]);
  const requestRef = useRef<number>(null);
  const globalRotationRef = useRef<number>(0);

  useEffect(() => {
    setMounted(true);

    const animate = () => {
      const BASE_SPEED = 0.0025;
      globalRotationRef.current += BASE_SPEED;

      const screenWidth = typeof window !== 'undefined' ? window.innerWidth : 1200;
      const isMobile = screenWidth < 1024;
      
      const distanceX = isMobile ? (screenWidth * 0.42) : 480;
      const distanceY = isMobile ? (screenWidth * 0.18) : 220;

      badgeRefs.current.forEach((badge, index) => {
        if (!badge) return;
        const skill = SKILL_BADGES[index];
        if (!skill) return;

        // VETERAN FIX: Reduce clutter on mobile
        if (isMobile && index % 2 !== 0) {
          badge.style.display = 'none';
          return;
        } else {
          badge.style.display = 'block';
        }

        const angle = globalRotationRef.current + (skill.angleOffset * Math.PI) / 180;
        
        const x = Math.cos(angle) * distanceX;
        const y = Math.sin(angle) * distanceY;
        const z = Math.sin(angle); 

        const scale = 1 + (z * 0.18); 
        const opacity = z > 0 ? 1 : 0.15; 
        const zIndex = z > 0 ? 30 : 1; 

        // PERFORMANCE FIX: GPU-forced translate3d for 90FPS+
        badge.style.transform = `translate3d(${x}px, ${y}px, 0) scale(${isMobile ? scale * 0.7 : scale})`;
        badge.style.opacity = opacity.toString();
        badge.style.zIndex = zIndex.toString();
      });

      requestRef.current = requestAnimationFrame(animate);
    };

    requestRef.current = requestAnimationFrame(animate);
    return () => { if (requestRef.current) cancelAnimationFrame(requestRef.current); };
  }, []);

  const handleCTA = () => {
    Haptics.solidClick();
  };

  return (
    <section 
      id="home" 
      className="relative min-h-[100dvh] w-full flex items-center justify-center bg-[#070707] overflow-hidden px-6"
    >
      {/* 90FPS Orbital Field Background */}
      <div className="absolute inset-0 z-0 flex items-center justify-center pointer-events-none">
        <div className="relative w-full h-full max-w-5xl flex items-center justify-center">
          {/* Revolving Competencies - Centered where the aircraft used to be */}
          <div className="absolute inset-0 flex items-center justify-center">
            {mounted && SKILL_BADGES.map((skill, index) => (
              <div
                key={skill.name}
                ref={el => { badgeRefs.current[index] = el; }}
                className="absolute pointer-events-auto cursor-pointer will-change-transform"
                onClick={() => Haptics.lightTap()}
              >
                <div className="dark-glass-badge px-4 md:px-6 py-2 md:py-2.5 rounded-full whitespace-nowrap hover:border-primary/60 transition-colors group">
                  <span className="font-mono text-[8px] md:text-[10px] font-bold text-white tracking-[0.2em] md:tracking-[0.3em] uppercase group-hover:text-primary transition-colors block text-shadow-sm">
                    {skill.name}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Main Content Overlay */}
      <div className="relative z-10 flex flex-col items-center text-center max-w-4xl pt-16">
        <motion.div
          initial={{ opacity: 0, y: 30, filter: "blur(20px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col items-center gap-2 mb-6"
        >
          <span className="font-mono text-[10px] tracking-[0.5em] text-white/30 uppercase inline-block px-8 pb-4">
            Hello, I'm
          </span>
          {/* High-Precision Typographic Stabilization Applied */}
          <h1 className="text-[clamp(3.5rem,12vw,9rem)] font-black text-white leading-[0.85] tracking-tight uppercase">
            <span className="inline-block px-8 pb-4">Jay Sharma</span>
          </h1>
          <motion.span 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="text-primary font-mono text-sm md:text-2xl font-black tracking-[0.25em] uppercase mt-2 inline-block px-8 pb-4"
          >
            Data Analyst
          </motion.span>
        </motion.div>

        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 1 }}
          className="text-white/40 text-sm md:text-lg font-light leading-relaxed max-w-[600px] mb-12 inline-block px-8 pb-4"
        >
          Turning complexity into clarity through rigorous statistical modeling and editorial precision.
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1, duration: 0.8 }}
          className="flex flex-col sm:flex-row gap-4 w-full max-w-md pointer-events-auto"
        >
          <Button 
            size="lg" 
            onClick={handleCTA}
            className="flex-1 h-[56px] bg-primary hover:bg-primary/90 text-white font-bold tracking-[0.2em] uppercase rounded-[12px] shadow-[0_10px_30px_rgba(59,130,246,0.3)] active:scale-[0.98]"
            asChild
          >
            <a href="#analyses">Explore Work <ArrowRight className="ml-2 h-4 w-4" /></a>
          </Button>
          <Button 
            variant="outline" 
            size="lg" 
            onClick={() => Haptics.lightTap()}
            className="flex-1 h-[56px] border-white/10 hover:bg-white/[0.05] text-white font-bold tracking-[0.2em] uppercase rounded-[12px] active:scale-[0.98]"
            asChild
          >
            <a href="#engineering">View Stack</a>
          </Button>
        </motion.div>
      </div>

      {/* Center-Aligned Scroll Indicator - Fixed positioning strategy */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 pointer-events-none opacity-20 flex flex-col items-center">
        <div className="w-[1px] h-12 bg-gradient-to-b from-white to-transparent" />
      </div>
    </section>
  );
}

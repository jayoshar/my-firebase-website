
"use client";

import React from "react";
import { cn } from "@/lib/utils";

/**
 * @fileOverview Hyper-Optimized Performance-First Hero Section.
 * Engineering Constraints: No external animation libraries, No WebGL, No Canvas.
 * Performance: Targeted 100 Lighthouse score, Hardware-accelerated CSS only.
 */

const SKILLS = [
  { name: "Python", top: "15%", left: "10%", delay: "0s", duration: "5s", mobileHide: false },
  { name: "SQL", top: "25%", right: "12%", delay: "-1.5s", duration: "6s", mobileHide: false },
  { name: "Bayesian Models", top: "65%", left: "8%", delay: "-2.2s", duration: "5.5s", mobileHide: true },
  { name: "Tableau", bottom: "20%", right: "15%", delay: "-0.8s", duration: "4.8s", mobileHide: false },
  { name: "R Stats", top: "45%", right: "8%", delay: "-3.1s", duration: "6.2s", mobileHide: true },
];

export function Hero() {
  const triggerHaptics = (intensity: number | number[] = 15) => {
    if (typeof window !== 'undefined' && 'vibrate' in navigator) {
      navigator.vibrate(intensity);
    }
  };

  const handleCTA = (e: React.MouseEvent) => {
    triggerHaptics([30, 40, 30]);
  };

  return (
    <section 
      id="home" 
      className="relative min-h-[100dvh] w-full flex items-center justify-center bg-[#070707] overflow-hidden px-6"
    >
      {/* Performance Layer: CSS Float Keyframes */}
      <style jsx>{`
        @keyframes float {
          0% { transform: translateY(0px); }
          100% { transform: translateY(-20px); }
        }
        .animate-float {
          animation: float infinite alternate ease-in-out;
          will-change: transform;
        }
        .glass-badge {
          background: rgba(20, 20, 20, 0.7);
          backdrop-filter: blur(8px);
          -webkit-backdrop-filter: blur(8px);
          border: 1px solid rgba(255, 255, 255, 0.08);
        }
      `}</style>

      {/* Kinetic Background Layer: Skill Badges */}
      <div className="absolute inset-0 pointer-events-none select-none">
        {SKILLS.map((skill, idx) => (
          <div
            key={idx}
            className={cn(
              "absolute glass-badge px-6 py-2.5 rounded-full animate-float hidden md:flex items-center justify-center",
              !skill.mobileHide && "flex md:flex"
            )}
            style={{
              top: skill.top,
              left: skill.left,
              right: skill.right,
              bottom: skill.bottom,
              animationDelay: skill.delay,
              animationDuration: skill.duration,
            }}
          >
            <span className="font-mono text-[9px] text-white/40 tracking-[0.2em] uppercase whitespace-nowrap">
              {skill.name}
            </span>
          </div>
        ))}
      </div>

      {/* Main Content: Precision Centered */}
      <div className="relative z-10 flex flex-col items-center text-center max-w-4xl">
        <div className="flex flex-col items-center gap-2 mb-6">
          <span className="font-mono text-[10px] tracking-[0.5em] text-white/30 uppercase">
            Hello, I'm
          </span>
          <h1 className="text-[clamp(3.5rem,12vw,9rem)] font-black text-white leading-[0.85] tracking-tight uppercase">
            Jay Sharma
          </h1>
          <span className="text-[#3B82F6] font-mono text-sm md:text-2xl font-black tracking-[0.25em] uppercase mt-2">
            Data Analyst
          </span>
        </div>

        <p className="text-white/40 text-sm md:text-lg font-light leading-relaxed max-w-[600px] mb-12">
          Turning complexity into clarity through rigorous statistical modeling and editorial precision.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 w-full max-w-md">
          <a 
            href="#analyses" 
            onClick={handleCTA}
            className="flex-1 h-[56px] flex items-center justify-center rounded-[12px] bg-[#3B82F6] text-white text-[11px] font-bold tracking-[0.2em] uppercase transition-all active:scale-[0.98] shadow-[0_10px_30px_rgba(59,130,246,0.3)]"
          >
            Explore Work
          </a>
          <a 
            href="#engineering" 
            onClick={() => triggerHaptics(15)}
            className="flex-1 h-[56px] flex items-center justify-center rounded-[12px] border border-white/10 glass-badge text-white text-[11px] font-bold tracking-[0.2em] uppercase transition-all hover:bg-white/[0.05] active:scale-[0.98]"
          >
            View Stack
          </a>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 pointer-events-none opacity-20">
        <div className="w-[1px] h-12 bg-gradient-to-b from-white to-transparent" />
      </div>
    </section>
  );
}

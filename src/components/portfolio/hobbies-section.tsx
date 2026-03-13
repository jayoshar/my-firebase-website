"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Gamepad2, Camera, Palette, Cpu, Zap, Activity } from "lucide-react";
import { Haptics } from "@/lib/haptics";
import { InteractiveCard } from "./interactive-card";

/**
 * @fileOverview High-Fidelity Tactical Hobbies Section.
 * Features 3D Tilt interaction and holographic scanning overlays.
 */

const HOBBIES = [
  {
    title: "Strategic Systems",
    subtitle: "High-Complexity Gaming",
    description: "Analyzing move-trees in competitive chess and grand strategy titles.",
    icon: Gamepad2,
    tag: "LOGIC_CORE",
    status: "OPTIMIZED"
  },
  {
    title: "Aerial Recon",
    subtitle: "Drone Cinematography",
    description: "Capturing high-altitude perspectives using advanced telemetry.",
    icon: Camera,
    tag: "VISUAL_INTEL",
    status: "STANDBY"
  },
  {
    title: "Generative Synthesis",
    subtitle: "Creative Coding",
    description: "Engineering digital art through procedural algorithms and shaders.",
    icon: Palette,
    tag: "ALGO_ART",
    status: "SPOOLING"
  },
  {
    title: "Hardware Arch",
    subtitle: "PC Engineering",
    description: "Optimizing thermal dynamics in high-performance computing clusters.",
    icon: Cpu,
    tag: "SYSTEM_BUILD",
    status: "ACTIVE"
  }
];

export function HobbiesSection() {
  return (
    <section id="hobbies" className="section-padding relative overflow-hidden bg-black border-y border-white/[0.03]">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(59,130,246,0.03)_0%,transparent_70%)] pointer-events-none" />
      
      <div className="section-container relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 50, filter: "blur(20px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-4xl mb-12 space-y-6"
        >
          <p className="tech-label inline-block px-8 pb-4">
            TACTICAL_SUBSYSTEMS // OFF_DUTY
          </p>
          <h2 className="h2-section">
            <span className="inline-block px-8 pb-4">PERSONAL</span> <br /><span className="text-spectrum italic font-light inline-block px-8 pb-4">RECONNAISSANCE</span>
          </h2>
          <p className="text-white/40 max-w-xl text-lg font-light leading-[1.2] inline-block px-8 pb-4">
            When not engaged in analytical rigor, I optimize various personal subsystems to maintain peak cognitive performance.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {HOBBIES.map((hobby, idx) => (
            <HobbyCard key={hobby.title} hobby={hobby} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}

function HobbyCard({ hobby, index }: { hobby: typeof HOBBIES[0], index: number }) {
  const [isHovered, setIsHovered] = useState(false);
  const [telemetry, setTelemetry] = useState(0);

  useEffect(() => {
    if (isHovered) {
      setTelemetry(Math.floor(Math.random() * 100));
    }
  }, [isHovered]);

  const handleMouseEnter = () => {
    setIsHovered(true);
    Haptics.lightTap();
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
  };

  return (
    <InteractiveCard className="h-full">
      <motion.div
        initial={{ opacity: 0, scale: 0.8, y: 30, filter: "blur(20px)" }}
        whileInView={{ opacity: 1, scale: 1, y: 0, filter: "blur(0px)" }}
        viewport={{ once: false, amount: 0.2 }}
        transition={{ delay: index * 0.1, duration: 1, ease: [0.22, 1, 0.36, 1] }}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        onClick={() => Haptics.solidClick()}
        className="h-full relative liquid-glass p-8 group hover:border-primary/40 cursor-pointer overflow-hidden"
      >
        {/* Holographic Scanning Overlay */}
        <AnimatePresence>
          {isHovered && (
            <>
              <motion.div 
                initial={{ top: "-100%" }}
                animate={{ top: "100%" }}
                exit={{ opacity: 0 }}
                transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
                className="absolute left-0 right-0 h-1 bg-gradient-to-r from-transparent via-primary/40 to-transparent z-20 pointer-events-none"
              />
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 bg-primary/[0.02] pointer-events-none z-10"
              />
            </>
          )}
        </AnimatePresence>

        <div className="space-y-6 relative z-30">
          <div className="flex justify-between items-start">
            <div className="h-10 w-10 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary group-hover:scale-110 transition-transform duration-500">
              <hobby.icon className="h-5 w-5" />
            </div>
            <div className="flex flex-col items-end">
              <span className="font-mono text-[9px] text-white/20 tracking-widest uppercase">
                [{hobby.tag}]
              </span>
              <AnimatePresence>
                {isHovered && (
                  <motion.span 
                    initial={{ opacity: 0, x: 5 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="font-mono text-[7px] text-primary/60 tracking-widest uppercase mt-1"
                  >
                    LOAD: {telemetry}%
                  </motion.span>
                )}
              </AnimatePresence>
            </div>
          </div>

          <div className="space-y-2">
            <h3 className="text-lg font-black text-white tracking-tighter uppercase group-hover:text-primary transition-colors">
              <span className="inline-block px-4 pb-2">{hobby.title}</span>
            </h3>
            <p className="font-mono text-[9px] text-primary/60 tracking-widest uppercase">
              <span className="inline-block px-4 pb-2">{hobby.subtitle}</span>
            </p>
            <p className="text-white/40 text-sm font-light leading-relaxed">
              <span className="inline-block px-4 pb-2">{hobby.description}</span>
            </p>
          </div>

          <div className="pt-4 border-t border-white/[0.05] flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className={`h-1 w-1 rounded-full ${isHovered ? 'bg-primary animate-ping' : 'bg-primary/40'}`} />
              <span className="font-mono text-[8px] text-white/20 tracking-widest uppercase">
                {isHovered ? 'SCAN_ACTIVE' : 'IDLE_STATUS'}
              </span>
            </div>
            <span className="font-mono text-[8px] text-primary/40 tracking-widest uppercase">
              {hobby.status}
            </span>
          </div>
        </div>
      </motion.div>
    </InteractiveCard>
  );
}

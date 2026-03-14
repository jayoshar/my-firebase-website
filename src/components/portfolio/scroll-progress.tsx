"use client";

import { motion, useScroll, useSpring } from "framer-motion";
import { Haptics } from "@/lib/haptics";

/**
 * @fileOverview High-Fidelity Interactive Scroll Progress Bar.
 * Features an expanded touch target (44px) for perfect hit detection 
 * while maintaining a sleek 4px visual presence.
 */

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  
  // High-stiffness spring for instantaneous, jitter-free response
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const handleProgressClick = (e: React.MouseEvent) => {
    // Prevent event bubbling to parent layout elements
    e.stopPropagation();
    
    // Industry standard: Scroll exactly one viewport height down
    window.scrollBy({
      top: window.innerHeight,
      behavior: 'smooth'
    });
    
    // Tactile confirmation
    Haptics.solidClick();
  };

  return (
    <div 
      className="fixed bottom-0 left-0 right-0 z-[200] h-1 md:h-1.5 cursor-pointer group"
      onClick={handleProgressClick}
      aria-label="Scroll to next module"
      role="button"
    >
      {/* 
        EXPANDED HIT AREA: 
        Ensures the thin bar is easily clickable by extending the target 
        40px upwards invisibly.
      */}
      <div className="absolute bottom-0 left-0 right-0 h-11 -top-10 z-10" />

      {/* Progress Bar Track */}
      <div className="absolute inset-0 bg-white/[0.05] backdrop-blur-sm z-20" />

      {/* Primary Progress Fill */}
      <motion.div
        className="absolute inset-0 bg-primary shadow-[0_-2px_15px_rgba(59,130,246,0.6)] origin-left z-30 group-hover:bg-primary/90 transition-colors"
        style={{ scaleX }}
      />

      {/* Micro-Telemetry Hint on Hover */}
      <div className="absolute inset-0 z-40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
        <span className="font-mono text-[6px] md:text-[8px] text-white/60 tracking-[0.4em] uppercase font-black drop-shadow-md">
          PROCEED_TO_NEXT_MODULE
        </span>
      </div>

      {/* Active Scan Wipe Animation */}
      <motion.div 
        animate={{ left: ["-100%", "200%"] }}
        transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
        className="absolute top-0 bottom-0 w-32 bg-gradient-to-r from-transparent via-white/10 to-transparent skew-x-[45deg] z-50 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity"
      />
    </div>
  );
}

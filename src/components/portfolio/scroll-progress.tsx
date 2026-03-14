"use client";

import { motion, useScroll, useSpring } from "framer-motion";
import { Haptics } from "@/lib/haptics";

/**
 * @fileOverview High-Fidelity Interactive Scroll Progress Bar.
 * Clickable navigation trigger that scrolls exactly one page height down.
 */

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  
  // High-stiffness spring for instantaneous, jitter-free response
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const handleProgressClick = () => {
    // Industry standard: Scroll exactly one viewport height down
    window.scrollBy({
      top: window.innerHeight,
      behavior: 'smooth'
    });
    Haptics.solidClick();
  };

  return (
    <div 
      className="fixed bottom-0 left-0 right-0 z-[200] h-[4px] md:h-[6px] bg-white/[0.02] cursor-pointer group transition-all hover:h-[8px]"
      onClick={handleProgressClick}
      aria-label="Scroll to next section"
      role="button"
    >
      {/* Interactive Hit Area Overlay */}
      <div className="absolute inset-0 z-10" />

      {/* Progress Bar Body */}
      <motion.div
        className="h-full bg-primary shadow-[0_-2px_15px_rgba(59,130,246,0.6)] origin-left will-change-transform relative z-20 group-hover:bg-primary/90 transition-colors"
        style={{ scaleX }}
      />

      {/* Micro-Telemetry Hint on Hover */}
      <div className="absolute inset-0 z-30 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
        <span className="font-mono text-[6px] md:text-[8px] text-white/60 tracking-[0.4em] uppercase font-black drop-shadow-md">
          PROCEED_TO_NEXT_MODULE
        </span>
      </div>

      {/* Active Scan Wipe */}
      <motion.div 
        animate={{ left: ["-100%", "200%"] }}
        transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
        className="absolute top-0 bottom-0 w-32 bg-gradient-to-r from-transparent via-white/10 to-transparent skew-x-[45deg] z-40 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity"
      />
    </div>
  );
}

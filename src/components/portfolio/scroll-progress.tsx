"use client";

import { motion, useScroll, useSpring } from "framer-motion";

/**
 * @fileOverview High-Fidelity Tactical Scroll Progress Bar.
 * Fixed at the absolute bottom of the viewport for a clean, non-obstructive UX.
 */

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  
  // High-stiffness spring for instantaneous, jitter-free response
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <div 
      className="fixed bottom-0 left-0 right-0 z-[200] h-[3px] bg-white/[0.02] pointer-events-none"
      aria-hidden="true"
    >
      <motion.div
        className="h-full bg-primary shadow-[0_-2px_10px_rgba(59,130,246,0.5)] origin-left will-change-transform"
        style={{ scaleX }}
      />
    </div>
  );
}

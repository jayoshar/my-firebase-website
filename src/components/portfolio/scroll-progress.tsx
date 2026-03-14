"use client";

import { motion, useScroll, useSpring, useMotionValueEvent } from "framer-motion";
import { useState } from "react";

/**
 * @fileOverview High-Fidelity Tactical Scroll Progress HUD.
 * Fixed at the bottom of the viewport with mission telemetry.
 */

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const [percent, setPercent] = useState(0);

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    setPercent(Math.round(latest * 100));
  });

  return (
    <>
      {/* Primary Kinetic Progress Bar */}
      <div className="fixed bottom-0 left-0 right-0 z-[150] h-[2px] bg-white/[0.03] pointer-events-none">
        <motion.div
          className="h-full bg-primary shadow-[0_0_15px_rgba(59,130,246,0.6)] origin-left"
          style={{ scaleX }}
        />
      </div>

      {/* Persistent Mission Telemetry (Bottom Right) */}
      <div className="fixed bottom-8 right-8 z-[140] pointer-events-none hidden md:block">
        <div className="relative px-4 py-2 border border-primary/20 bg-black/40 backdrop-blur-xl group overflow-hidden h-10 min-w-[140px] flex items-center justify-between gap-4">
          {/* HUD Corner Accents */}
          <div className="absolute top-0 left-0 w-1 h-1 border-t border-l border-primary/60" />
          <div className="absolute top-0 right-0 w-1 h-1 border-t border-r border-primary/60" />
          <div className="absolute bottom-0 left-0 w-1 h-1 border-b border-l border-primary/60" />
          <div className="absolute bottom-0 right-0 w-1 h-1 border-b border-r border-primary/60" />

          <div className="flex flex-col gap-0">
            <span className="font-mono text-primary uppercase text-[7px] tracking-widest font-black">
              MISSION_COMPLETE
            </span>
            <div className="flex items-baseline gap-1">
              <span className="font-mono text-white uppercase text-[12px] tracking-tighter font-black">
                {percent}
              </span>
              <span className="font-mono text-white/40 uppercase text-[8px] tracking-tighter font-black">
                PCT
              </span>
            </div>
          </div>

          {/* Dynamic Pulse Indicator */}
          <div className="relative flex items-center justify-center">
            <div className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse" />
            <div className="absolute -inset-1 border border-primary/20 rounded-full" />
          </div>
        </div>
      </div>
    </>
  );
}

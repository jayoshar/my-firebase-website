"use client";

import { useEffect, useState } from "react";
import { motion, useSpring, useMotionValue, AnimatePresence } from "framer-motion";

export function CustomCursor() {
  const [isHovering, setIsHovering] = useState(false);
  const [targetType, setTargetType] = useState<string | null>(null);
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const springConfig = { damping: 30, stiffness: 300, mass: 0.5 };
  const cursorXSpring = useSpring(cursorX, springConfig);
  const cursorYSpring = useSpring(cursorY, springConfig);

  useEffect(() => {
    const moveCursor = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
    };

    const handleHoverStart = (e: Event) => {
      const target = e.currentTarget as HTMLElement;
      setIsHovering(true);
      // Identify target type for telemetry readout
      if (target.tagName === 'BUTTON') setTargetType('CMD_SYSTEM');
      else if (target.tagName === 'A') setTargetType('LINK_ARCHIVE');
      else setTargetType('DATA_UNIT');
    };
    
    const handleHoverEnd = () => {
      setIsHovering(false);
      setTargetType(null);
    };

    window.addEventListener("mousemove", moveCursor);
    
    // Select all interactive targets
    const interactables = document.querySelectorAll("button, a, .interactive-target, [role='button']");
    interactables.forEach((el) => {
      el.addEventListener("mouseenter", handleHoverStart);
      el.addEventListener("mouseleave", handleHoverEnd);
      // Add radar ping class for consistent visual language
      el.classList.add('radar-ping-effect', 'relative');
    });

    return () => {
      window.removeEventListener("mousemove", moveCursor);
      interactables.forEach((el) => {
        el.removeEventListener("mouseenter", handleHoverStart);
        el.removeEventListener("mouseleave", handleHoverEnd);
      });
    };
  }, [cursorX, cursorY]);

  return (
    <>
      {/* Primary Precision Point */}
      <motion.div
        className="fixed top-0 left-0 w-1.5 h-1.5 bg-primary rounded-full pointer-events-none z-[10000] hidden lg:block"
        style={{
          translateX: cursorXSpring,
          translateY: cursorYSpring,
          x: "-50%",
          y: "-50%",
        }}
      />
      
      {/* Tactical Radar Ring */}
      <motion.div
        className="fixed top-0 left-0 rounded-full border border-primary/30 pointer-events-none z-[9999] hidden lg:block flex items-center justify-center"
        style={{
          translateX: cursorXSpring,
          translateY: cursorYSpring,
          x: "-50%",
          y: "-50%",
          width: isHovering ? 80 : 40,
          height: isHovering ? 80 : 40,
        }}
        animate={{
          scale: isHovering ? 1.2 : 1,
          borderColor: isHovering ? "rgba(59, 130, 246, 0.8)" : "rgba(59, 130, 246, 0.3)",
          backgroundColor: isHovering ? "rgba(59, 130, 246, 0.03)" : "transparent",
        }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      >
        {/* Radar Sweep Line */}
        <AnimatePresence>
          {isHovering && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 rounded-full"
              style={{
                background: "conic-gradient(from 0deg, rgba(59, 130, 246, 0.4) 0%, transparent 20%)",
                animation: "radar-spin 2s linear infinite"
              }}
            />
          )}
        </AnimatePresence>

        {/* Crosshair Elements */}
        <div className="absolute inset-0 flex items-center justify-center">
          <motion.div 
            animate={{ 
              height: isHovering ? 12 : 8,
              top: isHovering ? -2 : 0 
            }}
            className="absolute left-1/2 -translate-x-1/2 w-[1px] bg-primary/40" 
          />
          <motion.div 
            animate={{ 
              height: isHovering ? 12 : 8,
              bottom: isHovering ? -2 : 0 
            }}
            className="absolute left-1/2 -translate-x-1/2 w-[1px] bg-primary/40" 
          />
          <motion.div 
            animate={{ 
              width: isHovering ? 12 : 8,
              left: isHovering ? -2 : 0 
            }}
            className="absolute top-1/2 -translate-y-1/2 h-[1px] bg-primary/40" 
          />
          <motion.div 
            animate={{ 
              width: isHovering ? 12 : 8,
              right: isHovering ? -2 : 0 
            }}
            className="absolute top-1/2 -translate-y-1/2 h-[1px] bg-primary/40" 
          />
        </div>

        {/* Telemetry Readout */}
        <AnimatePresence>
          {isHovering && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 45 }}
              exit={{ opacity: 0, x: 20 }}
              className="absolute whitespace-nowrap"
            >
              <div className="flex flex-col gap-0.5">
                <span className="font-mono text-[8px] text-primary/80 tracking-[0.2em] font-black">
                  STATUS: LOCK_ACQUIRED
                </span>
                <span className="font-mono text-[7px] text-white/30 tracking-[0.1em] uppercase">
                  TYPE: {targetType || 'UNKNOWN'}
                </span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Trailing Glow */}
      <motion.div
        className="fixed top-0 left-0 w-40 h-40 bg-primary/5 rounded-full blur-[40px] pointer-events-none z-[9998] hidden lg:block"
        style={{
          translateX: cursorXSpring,
          translateY: cursorYSpring,
          x: "-50%",
          y: "-50%",
        }}
      />
    </>
  );
}
"use client";

import { motion, useMotionValue, useSpring, useTransform, AnimatePresence, useInView } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { Haptics } from "@/lib/haptics";
import React, { useEffect, useState, useMemo, useRef } from "react";

/**
 * @fileOverview High-Fidelity "Holographic Synthesis" Hero Section.
 * Optimizations: Tablet DVH support, Hydration Safety, GPU-Forced Synthesis.
 */

const ROLES = [
  "DATA ANALYST",
  "DATA SCIENTIST",
  "ANALYTICS ENGINEER",
  "STATISTICAL MODELER",
  "INSIGHTS STRATEGIST"
];

export function Hero() {
  const [isMounted, setIsMounted] = useState(false);
  const [randomOffsets, setRandomOffsets] = useState<{ x: number; y: number; rotate: number }[]>([]);
  const [currentRoleIdx, setCurrentRoleIdx] = useState(0);
  
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { amount: 0.1, once: false });

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springX = useSpring(mouseX, { damping: 30, stiffness: 100 });
  const springY = useSpring(mouseY, { damping: 30, stiffness: 100 });

  const rotateX = useTransform(springY, [-0.5, 0.5], ["5deg", "-5deg"]);
  const rotateY = useTransform(springX, [-0.5, 0.5], ["-5deg", "5deg"]);

  const name = "JAY SHARMA";
  const characters = useMemo(() => name.split(""), [name]);

  useEffect(() => {
    setIsMounted(true);
    
    // Generate random offsets for the "Synthesis" effect safely on client
    const offsets = characters.map(() => ({
      x: Math.random() * 400 - 200, 
      y: Math.random() * 400 - 200,
      rotate: Math.random() * 360 - 180,
    }));
    setRandomOffsets(offsets);

    const roleInterval = setInterval(() => {
      setCurrentRoleIdx((prev) => (prev + 1) % ROLES.length);
    }, 3500);

    const handleMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e;
      const { innerWidth, innerHeight } = window;
      mouseX.set(clientX / innerWidth - 0.5);
      mouseY.set(clientY / innerHeight - 0.5);
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      clearInterval(roleInterval);
    };
  }, [mouseX, mouseY, characters]);

  const handleCTA = () => {
    Haptics.solidClick();
  };

  return (
    <section 
      ref={sectionRef}
      id="home" 
      className="relative min-h-[100dvh] w-full flex items-center justify-center bg-[#070707] overflow-hidden px-6"
    >
      <div className="absolute inset-0 z-0 bg-[#070707]" />

      <motion.div 
        style={{ 
          rotateX, 
          rotateY, 
          transformStyle: "preserve-3d" 
        }}
        className="relative z-10 flex flex-col items-center text-center max-w-5xl pt-16 will-change-transform"
      >
        <div className="flex flex-col items-center gap-2 mb-6">
          <motion.span 
            initial={{ opacity: 0, y: 10 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="font-mono text-[10px] tracking-[0.5em] text-white/30 uppercase inline-block px-8 pb-4"
          >
            IDENTITY_PROFILE // ALPHA_INTEL
          </motion.span>
          
          <h1 
            className="text-[clamp(3.5rem,11vw,8.5rem)] font-black text-white leading-[0.85] tracking-tight uppercase flex flex-wrap justify-center gap-x-[0.15em] relative"
            style={{ transform: "translateZ(50px)" }}
          >
            {name.split(" ").map((word, wordIdx) => {
              const previousWords = name.split(" ").slice(0, wordIdx).join(" ");
              const charStartIndex = wordIdx === 0 ? 0 : previousWords.length + 1;

              return (
                <span key={wordIdx} className="flex whitespace-nowrap">
                  {word.split("").map((char, charIdx) => {
                    const globalIdx = charStartIndex + charIdx;
                    const offset = randomOffsets[globalIdx] || { x: 0, y: 0, rotate: 0 };

                    return (
                      <motion.span
                        key={charIdx}
                        initial={{ 
                          opacity: 0, 
                          y: offset.y, 
                          x: offset.x, 
                          rotateZ: offset.rotate,
                          filter: "blur(40px)"
                        }}
                        animate={isMounted && isInView ? { 
                          opacity: 1, 
                          y: 0, 
                          x: 0, 
                          rotateZ: 0,
                          filter: "blur(0px)"
                        } : { 
                          opacity: 0, 
                          y: offset.y, 
                          x: offset.x, 
                          rotateZ: offset.rotate,
                          filter: "blur(40px)" 
                        }}
                        transition={{ 
                          duration: 1.8, 
                          delay: (globalIdx) * 0.05,
                          ease: [0.22, 1, 0.36, 1] 
                        }}
                        whileHover={{ 
                          scale: 1.25,
                          color: "hsl(var(--primary))",
                          transition: { duration: 0.2 }
                        }}
                        onMouseEnter={() => Haptics.lightTap()}
                        className="inline-block cursor-default select-none px-1 transition-colors will-change-transform"
                      >
                        {char}
                      </motion.span>
                    );
                  })}
                </span>
              );
            })}
          </h1>

          {/* QUANTUM DECODING ROLE SYNTHESIZER */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.95 }}
            transition={{ delay: 0.8, duration: 1.2 }}
            className="relative mt-10 overflow-hidden group min-h-[70px] flex items-center justify-center min-w-[320px] md:min-w-[500px]"
            style={{ transform: "translateZ(80px)" }}
          >
            <AnimatePresence mode="wait">
              <motion.div 
                key={currentRoleIdx}
                className="relative z-10 flex flex-wrap justify-center gap-1"
              >
                {ROLES[currentRoleIdx].split("").map((char, i) => (
                  <motion.span
                    key={`${currentRoleIdx}-${i}`}
                    initial={{ opacity: 0, y: 20, filter: "blur(10px)" }}
                    animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                    exit={{ opacity: 0, y: -20, filter: "blur(10px)" }}
                    transition={{ 
                      duration: 0.6, 
                      delay: i * 0.02,
                      ease: [0.22, 1, 0.36, 1] 
                    }}
                    className="text-primary font-mono text-base md:text-3xl font-black tracking-[0.2em] uppercase inline-block px-1 pb-4"
                  >
                    {char === " " ? "\u00A0" : char}
                  </motion.span>
                ))}
              </motion.div>
            </AnimatePresence>
            
            {/* PRISMATIC SHIMMER WIPE */}
            <motion.div 
              key={`shimmer-${currentRoleIdx}`}
              initial={{ left: "-100%" }}
              animate={{ left: "200%" }}
              transition={{ 
                duration: 2.2, 
                ease: [0.22, 1, 0.36, 1]
              }}
              className="absolute top-0 bottom-0 w-32 bg-gradient-to-r from-transparent via-primary/40 to-transparent skew-x-[35deg] z-20 pointer-events-none"
            />

            <div className="absolute inset-0 bg-primary/5 blur-3xl -z-10 group-hover:bg-primary/10 transition-colors" />
          </motion.div>
        </div>

        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ delay: 1, duration: 1 }}
          className="text-white/40 text-sm md:text-xl font-light leading-relaxed max-w-[650px] mb-14 inline-block px-8 pb-4 tracking-tight"
          style={{ transform: "translateZ(30px)" }}
        >
          Turning complexity into clarity through rigorous statistical modeling and editorial precision.
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ delay: 1.2, duration: 0.8 }}
          className="grid grid-cols-2 gap-4 w-full max-w-md pointer-events-auto"
          style={{ transform: "translateZ(100px)" }}
        >
          <Button 
            size="lg" 
            onClick={handleCTA}
            className="w-full h-[60px] bg-primary hover:bg-primary/90 text-white font-bold tracking-[0.2em] uppercase rounded-[12px] shadow-[0_10px_30px_rgba(59,130,246,0.3)] active:scale-[0.98] transition-all"
            asChild
          >
            <a href="#analyses">Explore Work <ArrowRight className="ml-2 h-4 w-4" /></a>
          </Button>
          <Button 
            variant="outline" 
            size="lg" 
            onClick={() => Haptics.lightTap()}
            className="w-full h-[60px] border-white/10 hover:bg-white/[0.05] text-white font-bold tracking-[0.2em] uppercase rounded-[12px] active:scale-[0.98] transition-all"
            asChild
          >
            <a href="#engineering">View Stack</a>
          </Button>
        </motion.div>
      </motion.div>

      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff02_1px,transparent_1px),linear-gradient(to_bottom,#ffffff02_1px,transparent_1px)] bg-[size:50px_50px] pointer-events-none opacity-20" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(59,130,246,0.03)_0%,transparent_70%)] pointer-events-none" />
    </section>
  );
}
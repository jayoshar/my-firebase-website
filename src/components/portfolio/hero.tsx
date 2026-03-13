"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles } from "lucide-react";
import { Haptics } from "@/lib/haptics";
import React, { useEffect } from "react";

/**
 * @fileOverview High-Fidelity Interactive Hero Section.
 * Features: 3D Mouse Parallax, Character-Split Animations, and Prismatic Glow.
 * Optimized: All orbital elements removed to focus on Identity. 
 * High-Precision Typographic Stabilization applied for zero-jitter rendering.
 */

export function Hero() {
  // Mouse tracking for 3D parallax
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Smooth springs for "Butter-Smooth" kinetic response
  const springX = useSpring(mouseX, { damping: 25, stiffness: 150 });
  const springY = useSpring(mouseY, { damping: 25, stiffness: 150 });

  // Transform values for subtle 3D tilt
  const rotateX = useTransform(springY, [-0.5, 0.5], ["10deg", "-10deg"]);
  const rotateY = useTransform(springX, [-0.5, 0.5], ["-10deg", "10deg"]);
  const translateX = useTransform(springX, [-0.5, 0.5], ["-15px", "15px"]);
  const translateY = useTransform(springY, [-0.5, 0.5], ["-15px", "15px"]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e;
      const { innerWidth, innerHeight } = window;
      mouseX.set(clientX / innerWidth - 0.5);
      mouseY.set(clientY / innerHeight - 0.5);
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [mouseX, mouseY]);

  const handleCTA = () => {
    Haptics.solidClick();
  };

  const name = "JAY SHARMA";
  const role = "DATA ANALYST";

  return (
    <section 
      id="home" 
      className="relative min-h-[100dvh] w-full flex items-center justify-center bg-[#070707] overflow-hidden px-6"
    >
      {/* Pristine Dark Void Background */}
      <div className="absolute inset-0 z-0 bg-[#070707]" />

      {/* Main Content Overlay with 3D Parallax Group */}
      <motion.div 
        style={{ 
          rotateX, 
          rotateY, 
          translateX,
          translateY,
          transformStyle: "preserve-3d" 
        }}
        className="relative z-10 flex flex-col items-center text-center max-w-4xl pt-16 will-change-transform"
      >
        <motion.div
          initial={{ opacity: 0, y: 30, filter: "blur(20px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col items-center gap-2 mb-6"
        >
          <span className="font-mono text-[10px] tracking-[0.5em] text-white/30 uppercase inline-block px-8 pb-4">
            IDENTITY_PROFILE // ALPHA_INTEL
          </span>
          
          {/* Character-Split Kinetic Name */}
          <h1 
            className="text-[clamp(3.5rem,12vw,9rem)] font-black text-white leading-[0.85] tracking-tight uppercase flex flex-wrap justify-center gap-x-[0.2em]"
            style={{ transform: "translateZ(50px)" }}
          >
            {name.split(" ").map((word, wordIdx) => (
              <span key={wordIdx} className="flex whitespace-nowrap">
                {word.split("").map((char, charIdx) => (
                  <motion.span
                    key={charIdx}
                    initial={{ opacity: 0, y: 50, rotateX: -90 }}
                    animate={{ opacity: 1, y: 0, rotateX: 0 }}
                    transition={{ 
                      duration: 0.8, 
                      delay: 0.5 + (wordIdx * 5 + charIdx) * 0.05,
                      ease: [0.22, 1, 0.36, 1]
                    }}
                    className="inline-block hover:text-primary transition-colors cursor-default select-none px-1"
                  >
                    {char}
                  </motion.span>
                ))}
              </span>
            ))}
          </h1>

          {/* Prismatic Pulsing Role */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1.5, duration: 1 }}
            className="relative mt-4"
            style={{ transform: "translateZ(80px)" }}
          >
            <span className="text-primary font-mono text-sm md:text-2xl font-black tracking-[0.25em] uppercase inline-block px-8 pb-4 animate-pulse">
              {role}
            </span>
            <div className="absolute inset-0 bg-primary/10 blur-2xl -z-10 animate-pulse" />
          </motion.div>
        </motion.div>

        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.8, duration: 1 }}
          className="text-white/40 text-sm md:text-lg font-light leading-relaxed max-w-[600px] mb-12 inline-block px-8 pb-4"
          style={{ transform: "translateZ(30px)" }}
        >
          Turning complexity into clarity through rigorous statistical modeling and editorial precision.
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 2, duration: 0.8 }}
          className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full max-w-md pointer-events-auto"
          style={{ transform: "translateZ(100px)" }}
        >
          <Button 
            size="lg" 
            onClick={handleCTA}
            className="w-full h-[56px] bg-primary hover:bg-primary/90 text-white font-bold tracking-[0.2em] uppercase rounded-[12px] shadow-[0_10px_30px_rgba(59,130,246,0.3)] active:scale-[0.98]"
            asChild
          >
            <a href="#analyses">Explore Work <ArrowRight className="ml-2 h-4 w-4" /></a>
          </Button>
          <Button 
            variant="outline" 
            size="lg" 
            onClick={() => Haptics.lightTap()}
            className="w-full h-[56px] border-white/10 hover:bg-white/[0.05] text-white font-bold tracking-[0.2em] uppercase rounded-[12px] active:scale-[0.98]"
            asChild
          >
            <a href="#engineering">View Stack</a>
          </Button>
        </motion.div>
      </motion.div>

      {/* Persistent Decorative Grid (Subtle) */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none opacity-20" />
    </section>
  );
}

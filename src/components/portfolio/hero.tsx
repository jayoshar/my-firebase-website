"use client";

import { motion, useMotionValue, useSpring, useTransform, AnimatePresence, useInView } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, ChevronDown } from "lucide-react";
import { Haptics } from "@/lib/haptics";
import React, { useEffect, useState, useMemo, useRef } from "react";

/**
 * @fileOverview High-Fidelity "Holographic Synthesis" Hero Section.
 * Color Theme: Cybernetic Cobalt (Electric Blue & Cyan Gradients).
 */

const ROLES = [
  "DATA ANALYST",
  "DATA SCIENTIST",
  "ANALYTICS ENGINEER",
  "STATISTICAL MODELER",
  "INSIGHTS STRATEGIST"
];

const GLYPHS = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ$%&*@#";

/**
 * @component RoleDecipher
 * @description Advanced kinetic text component that "deciphers" glyphs into a target role.
 */
function RoleDecipher({ text }: { text: string }) {
  const [displayText, setDisplayText] = useState("");
  const [isDeciphered, setIsDeciphered] = useState(false);

  useEffect(() => {
    let iterations = 0;
    setIsDeciphered(false);
    
    const interval = setInterval(() => {
      setDisplayText(
        text.split("").map((char, index) => {
          if (index < iterations) {
            return text[index];
          }
          return GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
        }).join("")
      );

      if (iterations >= text.length) {
        clearInterval(interval);
        setIsDeciphered(true);
      }

      iterations += 1/3; // Controls speed of lock-on
    }, 35);

    return () => clearInterval(interval);
  }, [text]);

  return (
    <div className="relative z-10 flex flex-wrap justify-center gap-1 min-h-[40px] md:min-h-[60px]">
      {displayText.split("").map((char, i) => (
        <motion.span
          key={`${text}-${i}`}
          initial={{ opacity: 0, filter: "blur(5px)" }}
          animate={{ 
            opacity: 1, 
            filter: "blur(0px)",
            color: isDeciphered ? "hsl(var(--primary))" : "rgba(59, 130, 246, 0.4)"
          }}
          className="text-primary font-mono text-base md:text-3xl font-black tracking-[0.2em] uppercase inline-block px-1 pb-4 transition-colors duration-300"
        >
          {char === " " ? "\u00A0" : char}
        </motion.span>
      ))}
    </div>
  );
}

export function Hero() {
  const [isMounted, setIsMounted] = useState(false);
  const randomOffsets = useRef<{ x: number; y: number; rotate: number }[]>([]);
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
    // Generate random offsets ONLY on the client to avoid hydration mismatch
    randomOffsets.current = characters.map(() => ({
      x: Math.random() * 400 - 200, 
      y: Math.random() * 400 - 200,
      rotate: Math.random() * 360 - 180,
    }));
    
    setIsMounted(true);

    const roleInterval = setInterval(() => {
      setCurrentRoleIdx((prev) => (prev + 1) % ROLES.length);
    }, 4000);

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

  const scrollToNext = () => {
    window.scrollBy({
      top: window.innerHeight,
      behavior: 'smooth'
    });
    Haptics.solidClick();
  };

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
            animate={isMounted && isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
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
                    const offset = randomOffsets.current[globalIdx] || { x: 0, y: 0, rotate: 0 };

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

          {/* ADVANCED NEURAL DECIPHERING HUD */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={isMounted && isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.95 }}
            transition={{ delay: 0.8, duration: 1.2 }}
            className="relative mt-12 group min-h-[90px] flex items-center justify-center min-w-[340px] md:min-w-[600px] p-8"
            style={{ transform: "translateZ(80px)" }}
          >
            <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-primary/40" />
            <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-primary/40" />
            <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-primary/40" />
            <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-primary/40" />
            
            <AnimatePresence mode="wait">
              <motion.div 
                key={ROLES[currentRoleIdx]}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="relative z-10"
              >
                <RoleDecipher text={ROLES[currentRoleIdx]} />
              </motion.div>
            </AnimatePresence>
            
            <motion.div 
              key={`shimmer-${currentRoleIdx}`}
              initial={{ left: "-150%" }}
              animate={{ left: "250%" }}
              transition={{ 
                duration: 2.5, 
                ease: [0.22, 1, 0.36, 1]
              }}
              className="absolute top-0 bottom-0 w-48 bg-gradient-to-r from-transparent via-primary/30 to-transparent skew-x-[45deg] z-20 pointer-events-none"
            />

            <div className="absolute inset-0 bg-primary/5 blur-3xl -z-10 group-hover:bg-primary/10 transition-colors" />
            
            <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-2">
              <div className="h-1 w-1 rounded-full bg-primary animate-ping" />
              <span className="font-mono text-[8px] text-primary/40 tracking-[0.4em] uppercase">
                Neural_Deciphering_Active
              </span>
            </div>
          </motion.div>
        </div>

        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={isMounted && isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ delay: 1, duration: 1 }}
          className="text-white/40 text-sm md:text-xl font-light leading-relaxed max-w-[650px] mb-14 inline-block px-8 pb-4 tracking-tight"
          style={{ transform: "translateZ(30px)" }}
        >
          Turning complexity into clarity through rigorous statistical modeling and editorial precision.
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={isMounted && isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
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

      {/* TACTICAL SCROLL PROMPT - Identical to Footer Scroll Up Logic */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={isMounted ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
        transition={{ delay: 2.2, duration: 1.5 }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 group cursor-pointer z-20"
        onClick={scrollToNext}
      >
        <p className="font-mono text-[8px] tracking-[0.4em] text-white/20 uppercase transition-colors group-hover:text-primary text-center">
          INITIATE_DESCENT // MODULE_ENTRY
        </p>
        <div className="flex items-center justify-center">
          <div className="mouse-icon group-hover:border-primary/60 liquid-glass !bg-transparent scale-90 transition-all duration-500 group-hover:scale-100 flex items-center justify-center">
            <div className="mouse-wheel !top-2 !bottom-auto animate-bounce bg-primary shadow-[0_0_10px_rgba(59,130,246,0.8)]" />
          </div>
        </div>
        <ChevronDown className="h-4 w-4 text-white/10 group-hover:text-primary transition-colors duration-300 chevron-bounce mt-1" />
      </motion.div>

      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff02_1px,transparent_1px),linear-gradient(to_bottom,#ffffff02_1px,transparent_1px)] bg-[size:50px_50px] pointer-events-none opacity-20" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(59,130,246,0.03)_0%,transparent_70%)] pointer-events-none" />
    </section>
  );
}

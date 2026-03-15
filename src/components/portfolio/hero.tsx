"use client";

import { motion, useMotionValue, useSpring, useTransform, AnimatePresence, useInView } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ChevronDown } from "lucide-react";
import { Haptics } from "@/lib/haptics";
import React, { useEffect, useState, useRef } from "react";

/**
 * @fileOverview Premium "Spectrum-Fluidity" Hero Section.
 * Optimized for multi-device compatibility (Phones, Tablets, Laptops).
 * Features a symmetric Action Cluster [Work | Indicator | Stack].
 */

const ROLES = [
  "DATA ANALYST",
  "DATA SCIENTIST",
  "ANALYTICS ENGINEER",
  "STATISTICAL MODELER",
  "INSIGHTS STRATEGIST"
];

const GLYPHS = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ$%&*@#";

function RoleDecipher({ text }: { text: string }) {
  const [displayText, setDisplayText] = useState("");
  const [isDeciphered, setIsDeciphered] = useState(false);

  useEffect(() => {
    let iterations = 0;
    setIsDeciphered(false);
    
    const interval = setInterval(() => {
      setDisplayText(
        text.split("").map((char, index) => {
          if (index < iterations) return text[index];
          return GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
        }).join("")
      );

      if (iterations >= text.length) {
        clearInterval(interval);
        setIsDeciphered(true);
      }
      iterations += 1/3;
    }, 35);

    return () => clearInterval(interval);
  }, [text]);

  return (
    <div className="relative z-10 flex flex-wrap justify-center gap-1 min-h-[30px] md:min-h-[50px] px-4">
      {displayText.split("").map((char, i) => (
        <motion.span
          key={`${text}-${i}`}
          initial={{ opacity: 0 }}
          animate={{ 
            opacity: 1,
            color: isDeciphered ? "hsl(var(--primary))" : "rgba(59, 130, 246, 0.4)"
          }}
          className="text-primary font-mono text-[8px] md:text-2xl font-black tracking-[0.2em] uppercase inline-block"
        >
          {char === " " ? "\u00A0" : char}
        </motion.span>
      ))}
    </div>
  );
}

function InteractiveChar({ char, index }: { char: string; index: number }) {
  const [displayText, setDisplayText] = useState(char);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    let iteration = 0;
    const interval = setInterval(() => {
      setDisplayText(GLYPHS[Math.floor(Math.random() * GLYPHS.length)]);
      iteration++;
      if (iteration > 5 + index) {
        setDisplayText(char);
        clearInterval(interval);
      }
    }, 30);
    return () => clearInterval(interval);
  }, [char, index]);

  return (
    <motion.span
      initial={{ opacity: 0, y: 20, filter: "blur(10px)" }}
      animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      transition={{ 
        duration: 0.8, 
        delay: index * 0.04,
        ease: [0.22, 1, 0.36, 1] 
      }}
      onMouseEnter={() => {
        setIsHovered(true);
        Haptics.lightTap();
      }}
      onMouseLeave={() => setIsHovered(false)}
      className="relative inline-block cursor-default select-none"
    >
      <motion.span
        animate={{
          scale: isHovered ? 1.25 : 1,
          textShadow: isHovered ? "0 0 20px rgba(59, 130, 246, 0.8)" : "none",
        }}
        className="inline-block transition-all text-spectrum bg-clip-text text-transparent px-0.5 md:px-1 font-black"
      >
        {displayText}
      </motion.span>
    </motion.span>
  );
}

export function Hero() {
  const [isMounted, setIsMounted] = useState(false);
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

  useEffect(() => {
    setIsMounted(true);
    const roleInterval = setInterval(() => {
      setCurrentRoleIdx((prev) => (prev + 1) % ROLES.length);
    }, 4000);

    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX / window.innerWidth - 0.5);
      mouseY.set(e.clientY / window.innerHeight - 0.5);
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      clearInterval(roleInterval);
    };
  }, [mouseX, mouseY]);

  const scrollToNext = () => {
    const nextSection = document.getElementById("identity");
    if (nextSection) nextSection.scrollIntoView({ behavior: 'smooth' });
    Haptics.solidClick();
  };

  return (
    <section 
      ref={sectionRef}
      id="home" 
      className="relative min-h-[100dvh] w-full flex items-center justify-center bg-[#070707] overflow-hidden px-4 md:px-6"
    >
      <motion.div 
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        className="relative z-10 flex flex-col items-center text-center max-w-6xl pt-16 will-change-transform"
      >
        <motion.span 
          initial={{ opacity: 0, y: 10 }}
          animate={isMounted && isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, delay: 0.2 }}
          className="font-mono text-[8px] md:text-[10px] tracking-[0.5em] text-white/30 uppercase inline-block mb-8 px-4"
        >
          IDENTITY_PROFILE // ALPHA_INTEL
        </motion.span>
        
        <div className="relative group">
          <h1 className="text-[clamp(2.5rem,12vw,8.5rem)] font-black leading-[0.85] tracking-tighter uppercase flex flex-wrap justify-center relative px-2 text-white">
            {name.split(" ").map((word, wordIdx) => (
              <span key={wordIdx} className="flex whitespace-nowrap">
                {word.split("").map((char, charIdx) => (
                  <InteractiveChar 
                    key={`${wordIdx}-${charIdx}`} 
                    char={char} 
                    index={wordIdx * 4 + charIdx} 
                  />
                ))}
                {wordIdx < name.split(" ").length - 1 && <span className="w-[0.3em]" />}
              </span>
            ))}
          </h1>
          <div className="absolute inset-0 bg-primary/5 blur-[120px] -z-10 group-hover:bg-primary/10 transition-colors" />
        </div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={isMounted && isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ delay: 0.8, duration: 1.2 }}
          className="relative mt-10 md:mt-16 group p-4 w-full max-w-[90vw] md:min-w-[500px]"
        >
          <AnimatePresence mode="wait">
            <motion.div key={currentRoleIdx} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <RoleDecipher text={ROLES[currentRoleIdx]} />
            </motion.div>
          </AnimatePresence>
        </motion.div>

        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={isMounted && isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 1, duration: 1 }}
          className="text-white/40 text-[clamp(0.85rem,2.5vw,1.1rem)] font-light leading-relaxed max-w-[90vw] md:max-w-[600px] mb-12 md:mb-20 tracking-tight px-4"
        >
          Turning complexity into clarity through rigorous statistical modeling and editorial precision.
        </motion.p>

        {/* Symmetric Action Cluster: [Button] [Indicator] [Button] */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={isMounted && isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 1.2, duration: 0.8 }}
          className="flex flex-row items-center justify-center gap-6 md:gap-10 w-full max-w-full px-4"
        >
          <Button 
            size="lg" 
            className="flex-1 md:flex-none md:w-[200px] h-12 md:h-[60px] bg-primary hover:bg-primary/90 text-white font-bold text-[9px] md:text-[11px] tracking-[0.2em] uppercase rounded-[12px] shadow-[0_10px_30px_rgba(59,130,246,0.3)] transition-all active:scale-95"
            asChild
          >
            <a href="#projects">Explore Work</a>
          </Button>

          <div 
            onClick={scrollToNext}
            onMouseEnter={() => Haptics.lightTap()}
            className="flex flex-col items-center gap-2 cursor-pointer group shrink-0 transition-transform hover:scale-110"
          >
            <div className="mouse-icon liquid-glass !bg-transparent scale-75 md:scale-90 border-white/20 group-hover:border-primary/60 transition-all flex items-center justify-center">
              <div className="mouse-wheel bg-primary shadow-[0_0_10px_rgba(59,130,246,1)]" />
            </div>
            <ChevronDown className="h-3 w-3 md:h-4 md:w-4 text-white/20 group-hover:text-primary transition-colors animate-bounce" />
          </div>

          <Button 
            variant="outline" 
            size="lg" 
            className="flex-1 md:flex-none md:w-[200px] h-12 md:h-[60px] border-white/10 hover:bg-white/[0.05] text-white font-bold text-[9px] md:text-[11px] tracking-[0.2em] uppercase rounded-[12px] transition-all active:scale-95"
            asChild
          >
            <a href="#engineering">View Stack</a>
          </Button>
        </motion.div>
      </motion.div>

      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff02_1px,transparent_1px),linear-gradient(to_bottom,#ffffff02_1px,transparent_1px)] bg-[size:50px_50px] pointer-events-none opacity-20" />
    </section>
  );
}

"use client";

import { motion, useMotionValue, useSpring, useTransform, AnimatePresence, useInView } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ChevronDown } from "lucide-react";
import { Haptics } from "@/lib/haptics";
import React, { useEffect, useState, useRef } from "react";

/**
 * @fileOverview Premium "Spectrum-Fluidity" Hero Section.
 * Optimized for 100% device compatibility. 
 * Features a centralized, responsive Action Cluster (Work | Indicator | Stack).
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
    <div className="relative z-10 flex flex-wrap justify-center gap-1 min-h-[40px] md:min-h-[60px] px-4">
      {displayText.split("").map((char, i) => (
        <motion.span
          key={`${text}-${i}`}
          initial={{ opacity: 0 }}
          animate={{ 
            opacity: 1,
            color: isDeciphered ? "hsl(var(--primary))" : "rgba(59, 130, 246, 0.4)"
          }}
          className="text-primary font-mono text-[10px] md:text-3xl font-black tracking-[0.2em] uppercase inline-block"
        >
          {char === " " ? "\u00A0" : char}
        </motion.span>
      ))}
    </div>
  );
}

interface InteractiveCharProps {
  char: string;
  index: number;
  totalLength: number;
}

function InteractiveChar({ char, index, totalLength }: InteractiveCharProps) {
  const [isDeciphered, setIsDeciphered] = useState(false);
  const [displayText, setDisplayText] = useState("");

  useEffect(() => {
    let iteration = 0;
    const interval = setInterval(() => {
      setDisplayText(GLYPHS[Math.floor(Math.random() * GLYPHS.length)]);
      iteration++;
      if (iteration > 10 + index) {
        setDisplayText(char);
        setIsDeciphered(true);
        clearInterval(interval);
      }
    }, 50);
    return () => clearInterval(interval);
  }, [char, index]);

  return (
    <motion.span
      initial={{ opacity: 0, y: 20, filter: "blur(10px)" }}
      animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      transition={{ 
        duration: 0.8, 
        delay: index * 0.05,
        ease: [0.22, 1, 0.36, 1] 
      }}
      whileHover={{ 
        scale: 1.2, 
        color: "hsl(var(--primary))",
        textShadow: "0 0 20px rgba(59, 130, 246, 0.8)" 
      }}
      onMouseEnter={() => Haptics.lightTap()}
      className="inline-block cursor-default select-none px-0.5 md:px-1 transition-all"
    >
      <span 
        className="text-spectrum inline-block"
        style={{ WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}
      >
        {displayText}
      </span>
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
          animate={isMounted && isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="font-mono text-[8px] md:text-[10px] tracking-[0.5em] text-white/30 uppercase inline-block mb-6 px-4"
        >
          IDENTITY_PROFILE // ALPHA_INTEL
        </motion.span>
        
        <h1 className="text-[clamp(2.5rem,11vw,8.5rem)] font-black leading-[0.85] tracking-tight uppercase flex flex-wrap justify-center gap-x-[0.1em] relative px-2">
          {name.split(" ").map((word, wordIdx) => (
            <span key={wordIdx} className="flex whitespace-nowrap">
              {word.split("").map((char, charIdx) => (
                <InteractiveChar 
                  key={`${wordIdx}-${charIdx}`} 
                  char={char} 
                  index={wordIdx * 4 + charIdx} 
                  totalLength={name.length} 
                />
              ))}
            </span>
          ))}
        </h1>

        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={isMounted && isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ delay: 0.8, duration: 1.2 }}
          className="relative mt-8 md:mt-12 group p-4 md:p-8 w-full max-w-[90vw] md:min-w-[600px]"
        >
          <AnimatePresence mode="wait">
            <motion.div key={currentRoleIdx} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <RoleDecipher text={ROLES[currentRoleIdx]} />
            </motion.div>
          </AnimatePresence>
          <div className="absolute inset-0 bg-primary/5 blur-3xl -z-10" />
        </motion.div>

        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={isMounted && isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 1, duration: 1 }}
          className="text-white/40 text-[12px] md:text-xl font-light leading-relaxed max-w-[90vw] md:max-w-[650px] mb-10 md:mb-14 tracking-tight px-4"
        >
          Turning complexity into clarity through rigorous statistical modeling and editorial precision.
        </motion.p>

        {/* Action Cluster: Side-by-Side buttons with centered indicator */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={isMounted && isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 1.2, duration: 0.8 }}
          className="flex flex-row items-center justify-center gap-6 md:gap-8 w-full max-w-full px-4"
        >
          <Button 
            size="lg" 
            className="flex-1 md:flex-none w-auto md:w-[200px] h-12 md:h-[60px] bg-primary hover:bg-primary/90 text-white font-bold text-[10px] md:text-sm tracking-[0.2em] uppercase rounded-[12px] shadow-[0_10px_30px_rgba(59,130,246,0.3)]"
            asChild
          >
            <a href="#projects">Work</a>
          </Button>

          <div 
            onClick={scrollToNext}
            onMouseEnter={() => Haptics.lightTap()}
            className="flex flex-col items-center gap-2 cursor-pointer group shrink-0"
          >
            <div className="mouse-icon liquid-glass !bg-transparent scale-75 md:scale-90 transition-all duration-500 group-hover:scale-100 flex items-center justify-center">
              <div className="mouse-wheel" />
            </div>
            <ChevronDown className="h-3 w-3 md:h-4 md:w-4 text-white/20 group-hover:text-primary transition-colors" />
          </div>

          <Button 
            variant="outline" 
            size="lg" 
            className="flex-1 md:flex-none w-auto md:w-[200px] h-12 md:h-[60px] border-white/10 hover:bg-white/[0.05] text-white font-bold text-[10px] md:text-sm tracking-[0.2em] uppercase rounded-[12px]"
            asChild
          >
            <a href="#engineering">Stack</a>
          </Button>
        </motion.div>
      </motion.div>

      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff02_1px,transparent_1px),linear-gradient(to_bottom,#ffffff02_1px,transparent_1px)] bg-[size:50px_50px] pointer-events-none opacity-20" />
    </section>
  );
}
"use client";

import { motion, useMotionValue, useSpring, useTransform, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ChevronDown } from "lucide-react";
import { Haptics } from "@/lib/haptics";
import React, { useEffect, useState } from "react";

const ROLES = [
  "DATA ANALYST",
  "STATISTICAL MODELER",
  "ANALYTICS ENGINEER",
  "DATA SCIENTIST",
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
    }, 30);

    return () => clearInterval(interval);
  }, [text]);

  return (
    <div className="relative z-10 flex flex-wrap justify-center gap-1 md:gap-4 min-h-[30px] md:min-h-[50px] px-4">
      {displayText.split("").map((char, i) => (
        <motion.span
          key={`${text}-${i}`}
          initial={{ opacity: 0 }}
          animate={{ 
            opacity: 1,
            color: isDeciphered ? "rgba(59, 130, 246, 0.9)" : "rgba(59, 130, 246, 0.4)"
          }}
          className="font-mono text-[10px] md:text-2xl font-black tracking-[0.4em] uppercase inline-block"
        >
          {char === " " ? "\u00A0" : char}
        </motion.span>
      ))}
    </div>
  );
}

function InteractiveChar({ char, index }: { char: string; index: number }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.span
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ 
        duration: 0.8, 
        delay: index * 0.05,
        ease: [0.22, 1, 0.36, 1] 
      }}
      className="relative inline-block"
    >
      <motion.span
        onMouseEnter={() => {
          setIsHovered(true);
          Haptics.lightTap();
        }}
        onMouseLeave={() => setIsHovered(false)}
        animate={{
          scale: isHovered ? 1.1 : 1,
          y: isHovered ? -5 : 0,
        }}
        className="inline-block transition-all font-black select-none cursor-default px-[0.02em] backface-hidden"
      >
        <span className="text-white hover:text-spectrum transition-colors duration-300">
          {char}
        </span>
      </motion.span>
    </motion.span>
  );
}

export function Hero() {
  const [isMounted, setIsMounted] = useState(false);
  const [currentRoleIdx, setCurrentRoleIdx] = useState(0);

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

  if (!isMounted) return null;

  return (
    <section 
      id="home" 
      className="relative min-h-[100dvh] w-full flex items-center justify-center bg-[#070707] overflow-hidden"
    >
      <motion.div 
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        className="relative z-10 flex flex-col items-center text-center w-full max-w-6xl py-20 px-4 will-change-transform"
      >
        <motion.span 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="font-mono text-[8px] md:text-[10px] tracking-[0.5em] text-white/20 uppercase inline-block mb-8"
        >
          IDENTITY_PROFILE // ARCHIVE_CORE
        </motion.span>
        
        <div className="relative group mb-12 w-full">
          <h1 className="text-[clamp(2.8rem,14vw,9rem)] font-black leading-[0.85] tracking-tighter uppercase flex flex-wrap justify-center relative px-2">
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
          <div className="absolute inset-0 bg-primary/5 blur-[120px] -z-10" />
        </div>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 1 }}
          className="relative group w-full max-w-[90vw] md:min-w-[600px] mb-8"
        >
          <AnimatePresence mode="wait">
            <motion.div 
              key={currentRoleIdx} 
              initial={{ opacity: 0, y: 10 }} 
              animate={{ opacity: 1, y: 0 }} 
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.5 }}
            >
              <RoleDecipher text={ROLES[currentRoleIdx]} />
            </motion.div>
          </AnimatePresence>
        </motion.div>

        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 1 }}
          className="text-white/40 text-[clamp(0.9rem,2.5vw,1.1rem)] font-light leading-relaxed max-w-[90vw] md:max-w-[600px] mb-12 md:mb-24 tracking-tight"
        >
          Turning complexity into clarity through rigorous statistical modeling and editorial precision.
        </motion.p>

        {/* Hero Action Cluster - Symmetrically Aligned */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.8 }}
          className="relative flex items-center justify-center w-full max-w-4xl mx-auto px-4 h-[80px]"
        >
          <div className="flex-1 flex justify-end pr-12 md:pr-24">
            <Button 
              size="lg" 
              className="w-[140px] md:w-[220px] h-12 md:h-[60px] bg-primary hover:bg-primary/90 text-white font-bold text-[9px] md:text-[11px] tracking-[0.2em] uppercase rounded-[12px] shadow-[0_15px_30px_rgba(59,130,246,0.25)] transition-all"
              asChild
            >
              <a href="#projects">EXPLORE WORK</a>
            </Button>
          </div>

          <div 
            onClick={scrollToNext}
            onMouseEnter={() => Haptics.lightTap()}
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center gap-2 cursor-pointer group z-20"
          >
            <div className="mouse-icon liquid-glass !bg-transparent scale-75 md:scale-90 border-white/10 group-hover:border-primary/60 transition-all">
              <div className="mouse-wheel bg-primary shadow-[0_0_10px_rgba(59,130,246,0.6)]" />
            </div>
            <ChevronDown className="h-3 w-3 text-white/10 group-hover:text-primary transition-colors animate-bounce" />
          </div>

          <div className="flex-1 flex justify-start pl-12 md:pl-24">
            <Button 
              variant="outline" 
              size="lg" 
              className="w-[140px] md:w-[220px] h-12 md:h-[60px] border-white/10 bg-white/[0.02] hover:bg-white/[0.05] text-white font-bold text-[9px] md:text-[11px] tracking-[0.2em] uppercase rounded-[12px] transition-all"
              asChild
            >
              <a href="#engineering">VIEW STACK</a>
            </Button>
          </div>
        </motion.div>
      </motion.div>

      {/* Background Decor */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff01_1px,transparent_1px),linear-gradient(to_bottom,#ffffff01_1px,transparent_1px)] bg-[size:60px_60px] pointer-events-none opacity-20" />
      <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,rgba(59,130,246,0.03)_0%,transparent_70%)] pointer-events-none" />
    </section>
  );
}

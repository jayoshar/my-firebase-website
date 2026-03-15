"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ChevronDown } from "lucide-react";
import { Haptics } from "@/lib/haptics";
import React, { useEffect, useState } from "react";

const ROLES = [
  "STATISTICAL MODELER",
  "DATA ANALYST",
  "INSIGHTS STRATEGIST",
  "ANALYTICS ENGINEER"
];

const GLYPHS = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ$%&*@#";

function InteractiveLetter({ char }: { char: string }) {
  const [isHovered, setIsHovered] = useState(false);
  const [displayText, setDisplayText] = useState(char);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    if (isHovered) {
      let iterations = 0;
      const interval = setInterval(() => {
        setDisplayText(GLYPHS[Math.floor(Math.random() * GLYPHS.length)]);
        if (iterations >= 5) {
          setDisplayText(char);
          clearInterval(interval);
        }
        iterations += 1;
      }, 40);
      return () => clearInterval(interval);
    } else {
      setDisplayText(char);
    }
  }, [isHovered, char]);

  if (!isMounted) return <span className="opacity-0">{char}</span>;

  return (
    <motion.span
      onMouseEnter={() => {
        setIsHovered(true);
        Haptics.lightTap();
      }}
      onMouseLeave={() => setIsHovered(false)}
      animate={{
        scale: isHovered ? 1.1 : 1,
        y: isHovered ? -2 : 0,
      }}
      className="inline-block cursor-default relative z-50 text-white"
    >
      <span className="text-spectrum">
        {char === " " ? "\u00A0" : displayText}
      </span>
    </motion.span>
  );
}

function RoleDecipher({ text }: { text: string }) {
  const [displayText, setDisplayText] = useState(text);

  useEffect(() => {
    let iterations = 0;
    const interval = setInterval(() => {
      setDisplayText(
        text.split("").map((char, index) => {
          if (index < iterations) return text[index];
          return GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
        }).join("")
      );

      if (iterations >= text.length) clearInterval(interval);
      iterations += 1/3;
    }, 30);
    return () => clearInterval(interval);
  }, [text]);

  return (
    <div className="font-headline text-[clamp(1.2rem,4vw,2.5rem)] font-black tracking-[0.2em] uppercase text-primary mb-4 drop-shadow-[0_0_15px_rgba(59,130,246,0.5)]">
      {displayText}
    </div>
  );
}

export function Hero() {
  const [isMounted, setIsMounted] = useState(false);
  const [currentRoleIdx, setCurrentRoleIdx] = useState(0);

  useEffect(() => {
    setIsMounted(true);
    const interval = setInterval(() => {
      setCurrentRoleIdx(prev => (prev + 1) % ROLES.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  if (!isMounted) return null;

  const nameArray = "JAY SHARMA".split("");

  return (
    <section id="home" className="relative min-h-screen w-full flex flex-col items-center justify-center bg-black overflow-hidden px-4">
      {/* Tactical Grid Overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(59,130,246,0.1)_0%,transparent_70%)] pointer-events-none" />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:80px_80px] opacity-20 pointer-events-none" />
      
      <div className="relative z-10 flex flex-col items-center text-center max-w-6xl w-full">
        <motion.span 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="font-mono text-[10px] md:text-[12px] tracking-[0.6em] text-white/40 uppercase mb-8"
        >
          IDENTITY_PROFILE // ALPHA_INTEL
        </motion.span>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="mb-2"
        >
          <h1 className="text-[clamp(2.5rem,14vw,8.5rem)] font-black leading-[0.8] tracking-tighter uppercase mb-4 flex flex-wrap justify-center">
            {nameArray.map((char, i) => (
              <InteractiveLetter key={i} char={char} />
            ))}
          </h1>
        </motion.div>

        <div className="h-24 flex items-center justify-center mb-8">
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
        </div>

        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 1 }}
          className="text-white/60 text-[clamp(1rem,2.2vw,1.25rem)] font-light leading-relaxed max-w-2xl mb-16 tracking-tight px-4"
        >
          Turning complexity into clarity through rigorous statistical modeling and editorial precision.
        </motion.p>

        {/* Symmetric Action Cluster - Side-by-Side with Centered Mouse */}
        <div className="relative flex flex-row items-center justify-center gap-6 md:gap-12 w-full max-w-4xl px-8">
          {/* Primary Action */}
          <div className="flex-1 flex justify-end">
            <Button 
              size="lg"
              className="w-full max-w-[240px] bg-primary hover:bg-primary/90 text-white font-black rounded-xl h-16 shadow-[0_10px_40px_rgba(59,130,246,0.4)] text-[12px] tracking-[0.2em] uppercase transition-all active:scale-95"
              asChild
            >
              <a href="#projects" onClick={() => Haptics.solidClick()}>EXPLORE WORK</a>
            </Button>
          </div>

          {/* Centered Scroll Indicator */}
          <div 
            className="flex flex-col items-center gap-2 group cursor-pointer transition-all hover:scale-110 z-20 shrink-0" 
            onClick={() => {
              const el = document.getElementById('identity');
              if (el) el.scrollIntoView({ behavior: 'smooth' });
              Haptics.solidClick();
            }}
          >
            <div className="w-8 h-12 border-2 border-white/20 rounded-full relative overflow-hidden bg-white/5 backdrop-blur-sm flex items-center justify-center">
              <motion.div 
                animate={{ y: [-10, 10, -10] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                className="w-2 h-2 bg-primary rounded-full shadow-[0_0_15px_rgba(59,130,246,1)]" 
              />
            </div>
            <ChevronDown className="h-3 w-3 text-white/30 group-hover:text-primary transition-colors animate-bounce mt-1" />
          </div>

          {/* Secondary Action */}
          <div className="flex-1 flex justify-start">
            <Button 
              variant="outline"
              size="lg"
              className="w-full max-w-[240px] border-white/10 bg-[#111111]/80 hover:bg-[#111111] text-white font-black rounded-xl h-16 text-[12px] tracking-[0.2em] uppercase transition-all active:scale-95 border-2"
              asChild
            >
              <a href="#engineering" onClick={() => Haptics.solidClick()}>VIEW STACK</a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
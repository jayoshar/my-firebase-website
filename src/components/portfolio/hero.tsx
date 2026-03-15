"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ChevronDown } from "lucide-react";
import { Haptics } from "@/lib/haptics";
import React, { useEffect, useState } from "react";

const ROLES = [
  "INSIGHTS STRATEGIST",
  "DATA ANALYST",
  "STATISTICAL MODELER",
  "ANALYTICS ENGINEER"
];

const GLYPHS = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ$%&*@#";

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
    <div className="font-mono text-sm md:text-2xl font-black tracking-[0.4em] uppercase text-primary/80">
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

  return (
    <section id="home" className="relative min-h-screen w-full flex flex-col items-center justify-center bg-black overflow-hidden px-4">
      {/* Background Decor */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(59,130,246,0.08)_0%,transparent_70%)] pointer-events-none" />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff02_1px,transparent_1px),linear-gradient(to_bottom,#ffffff02_1px,transparent_1px)] bg-[size:80px_80px] opacity-20 pointer-events-none" />
      
      <div className="relative z-10 flex flex-col items-center text-center max-w-6xl w-full">
        <motion.span 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="font-mono text-[9px] md:text-[11px] tracking-[0.5em] text-white/40 uppercase mb-10"
        >
          IDENTITY_PROFILE // ALPHA_INTEL
        </motion.span>

        {/* Identity Assembly - Re-engineered for 100% Visibility */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="mb-8"
        >
          <h1 className="text-[clamp(2.5rem,12vw,8.5rem)] font-black leading-[0.8] tracking-tighter uppercase mb-6 flex flex-col items-center">
            <span className="relative inline-block text-white">
              {/* Stable Base Text */}
              <span className="absolute inset-0 text-transparent bg-gradient-to-r from-blue-400 via-blue-500 to-purple-500 bg-clip-text">
                JAY SHARMA
              </span>
              <span className="opacity-0">JAY SHARMA</span>
              
              {/* Dynamic Glow Overlay */}
              <motion.span 
                animate={{ opacity: [0.3, 0.6, 0.3] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="absolute inset-0 blur-2xl bg-gradient-to-r from-blue-400 via-blue-500 to-purple-500 bg-clip-text text-transparent pointer-events-none"
              >
                JAY SHARMA
              </motion.span>
            </span>
          </h1>
        </motion.div>

        <div className="h-16 flex items-center justify-center mb-10">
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
          className="text-white/60 text-[clamp(0.9rem,2vw,1.2rem)] font-light leading-relaxed max-w-2xl mb-16 tracking-tight px-4"
        >
          Turning complexity into clarity through rigorous statistical modeling and editorial precision.
        </motion.p>

        {/* Action Cluster - High-Fidelity Symmetric Side-by-Side Layout */}
        <div className="relative flex flex-row items-center justify-center gap-12 md:gap-24 w-full">
          {/* Primary Action */}
          <Button 
            size="lg"
            className="bg-primary hover:bg-primary/90 text-white font-bold rounded-xl h-14 px-10 shadow-[0_10px_40px_rgba(59,130,246,0.4)] text-[11px] md:text-[13px] tracking-widest uppercase transition-all active:scale-95"
            asChild
          >
            <a href="#projects" onClick={() => Haptics.solidClick()}>EXPLORE WORK</a>
          </Button>

          {/* Centered Scroll Indicator (Mouse Icon) */}
          <div 
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center gap-2 group cursor-pointer transition-all hover:scale-110 z-20" 
            onClick={() => {
              document.getElementById('identity')?.scrollIntoView({ behavior: 'smooth' });
              Haptics.solidClick();
            }}
          >
            <div className="w-6 h-10 border-2 border-white/20 rounded-full relative overflow-hidden bg-white/5 backdrop-blur-sm">
              <motion.div 
                animate={{ y: [0, 15, 0] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                className="w-1.5 h-1.5 bg-primary rounded-full absolute top-2 left-1/2 -translate-x-1/2 shadow-[0_0_10px_rgba(59,130,246,1)]" 
              />
            </div>
            <ChevronDown className="h-3 w-3 text-white/30 group-hover:text-primary transition-colors animate-bounce" />
          </div>

          {/* Secondary Action */}
          <Button 
            variant="outline"
            size="lg"
            className="border-white/10 bg-[#111111]/80 hover:bg-[#111111] text-white font-bold rounded-xl h-14 px-10 text-[11px] md:text-[13px] tracking-widest uppercase transition-all active:scale-95 border-2"
            asChild
          >
            <a href="#engineering" onClick={() => Haptics.solidClick()}>VIEW STACK</a>
          </Button>
        </div>
      </div>
    </section>
  );
}

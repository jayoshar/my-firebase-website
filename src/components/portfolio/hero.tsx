
"use client";

import { useEffect, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MagneticButton } from "./magnetic-button";
import { Button } from "@/components/ui/button";
import { Haptics } from "@/lib/haptics";
import { ChevronDown, ArrowRight } from "lucide-react";

const ROLES = [
  "DATA ANALYST",
  "STRATEGIC INSIGHTS",
  "SYSTEMS OPTIMIZER",
  "QUANT ARCHITECT",
  "BI SPECIALIST"
];

const CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789$#@&";

function DecodingText({ text }: { text: string }) {
  const [displayText, setDisplayText] = useState("");

  useEffect(() => {
    let iteration = 0;
    const interval = setInterval(() => {
      setDisplayText(
        text
          .split("")
          .map((char, index) => {
            if (index < iteration) {
              return text[index];
            }
            return CHARS[Math.floor(Math.random() * CHARS.length)];
          })
          .join("")
      );

      if (iteration >= text.length) {
        clearInterval(interval);
      }

      iteration += 1 / 3;
    }, 30);

    return () => clearInterval(interval);
  }, [text]);

  return (
    <span className="relative inline-block px-8 pb-4 text-white font-black tracking-[0.25em] uppercase">
      {displayText}
      <motion.span 
        animate={{ opacity: [1, 0, 1] }}
        transition={{ duration: 0.8, repeat: Infinity, times: [0, 0.5, 1], ease: "linear" }}
        className="ml-2 inline-block w-[3px] h-[0.8em] bg-primary align-middle shadow-[0_0_10px_rgba(59,130,246,0.8)]"
      />
    </span>
  );
}

export function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % ROLES.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  const handleCTA = useCallback(() => {
    Haptics.solidClick();
  }, []);

  return (
    <section 
      id="home" 
      className="relative min-h-screen w-full flex flex-col items-center justify-center bg-transparent overflow-hidden py-20"
    >
      <div className="section-container relative z-10 text-center flex flex-col items-center max-w-6xl px-4">
        <div className="space-y-0">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="flex items-center justify-center gap-3 mb-6"
          >
            <div className="h-[1px] w-12 bg-primary/40" />
            <p className="font-mono text-[10px] tracking-[0.5em] text-primary uppercase">
              TACTICAL // STRATEGIC CLARITY
            </p>
            <div className="h-[1px] w-12 bg-primary/40" />
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, scale: 0.95 }} 
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="text-[clamp(3.5rem,14vw,10rem)] font-black text-white leading-[0.85] tracking-[-0.05em] uppercase mb-12"
          >
            <span className="inline-block px-8 pb-4">JAY SHARMA</span>
          </motion.h1>

          <div className="h-20 flex items-center justify-center mb-12">
            <AnimatePresence mode="wait">
              <motion.div
                key={roleIndex}
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.02 }}
                transition={{ duration: 0.3 }}
                className="relative flex items-center justify-center"
              >
                {/* Tactical Highlight Aura */}
                <div className="absolute inset-0 bg-primary/5 blur-[40px] rounded-full pointer-events-none" />
                <DecodingText text={ROLES[roleIndex]} />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="flex flex-col sm:flex-row gap-6 justify-center w-full max-w-xl mt-4"
        >
          <MagneticButton className="flex-1">
            <Button 
              size="lg" 
              className="w-full h-[60px] rounded-[8px] bg-primary hover:bg-primary/90 text-[11px] font-bold tracking-[0.2em] uppercase group" 
              onClick={handleCTA}
              asChild
            >
              <a href="#analyses">
                EXPLORE OUTPUT <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
            </Button>
          </MagneticButton>
          
          <MagneticButton className="flex-1">
            <Button 
              variant="outline" 
              size="lg" 
              className="w-full h-[60px] rounded-[8px] border-white/10 text-[11px] font-bold tracking-[0.2em] uppercase bg-white/5 backdrop-blur-sm" 
              onClick={handleCTA}
              asChild
            >
              <a href="#identity">IDENTITY PROFILE</a>
            </Button>
          </MagneticButton>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 hidden md:flex flex-col items-center gap-3 group cursor-pointer"
        onClick={() => {
          const el = document.getElementById('identity');
          if (el) el.scrollIntoView({ behavior: 'smooth' });
          Haptics.lightTap();
        }}
      >
        <p className="font-mono text-[8px] tracking-[0.4em] text-white/20 uppercase">SCANNING_PROFILE</p>
        <div className="mouse-icon group-hover:border-primary/60">
          <div className="mouse-wheel" />
        </div>
        <ChevronDown className="h-3 w-3 text-white/10 group-hover:text-primary transition-colors duration-300 chevron-bounce" />
      </motion.div>
    </section>
  );
}

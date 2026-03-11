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
    <span className="inline-block px-8 pb-4">
      {displayText}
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
          <motion.p 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 0.5, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="font-mono text-[10px] tracking-[0.5em] text-primary uppercase mb-6"
          >
            TACTICAL // STRATEGIC CLARITY
          </motion.p>
          
          <motion.h1 
            initial={{ opacity: 0, scale: 0.95 }} 
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="text-[clamp(3.5rem,14vw,10rem)] font-black text-white leading-[0.85] tracking-[-0.05em] uppercase mb-12"
          >
            <span className="inline-block px-8 pb-4">JAY SHARMA</span>
          </motion.h1>

          <div className="h-16 flex items-center justify-center mb-12">
            <AnimatePresence mode="wait">
              <motion.div
                key={roleIndex}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.4 }}
                className="text-2xl md:text-3xl font-light text-white/30 tracking-[0.3em] font-headline min-h-[1.5em]"
              >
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
          document.getElementById('identity')?.scrollIntoView({ behavior: 'smooth' });
          Haptics.lightTap();
        }}
      >
        <p className="font-mono text-[8px] tracking-[0.4em] text-white/20 uppercase">SCANNING_PROFILE</p>
        <div className="mouse-icon">
          <div className="mouse-wheel" />
        </div>
        <ChevronDown className="h-3 w-3 text-white/10 group-hover:text-primary transition-colors duration-300 chevron-bounce" />
      </motion.div>
    </section>
  );
}

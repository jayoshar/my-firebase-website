
"use client";

import { useEffect, useState, useCallback, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MagneticButton } from "./magnetic-button";
import { Button } from "@/components/ui/button";
import { Haptics } from "@/lib/haptics";
import { ArrowRight } from "lucide-react";

const ROLES = [
  "DATA ANALYST",
  "STRATEGIC INSIGHTS",
  "SYSTEMS OPTIMIZER",
  "QUANT ARCHITECT",
  "BI SPECIALIST"
];

const CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789$#@&";

/**
 * @fileOverview Creative Scramble Name component for the Hero section.
 * Features a monospaced stabilized grid to prevent layout shift during scramble.
 */
function ScrambleName({ text }: { text: string }) {
  const [displayText, setDisplayText] = useState(text);
  const [isHovering, setIsHovering] = useState(false);
  const animationRef = useRef<NodeJS.Timeout | null>(null);

  const scramble = useCallback(() => {
    let iteration = 0;
    if (animationRef.current) clearInterval(animationRef.current);

    animationRef.current = setInterval(() => {
      setDisplayText(
        text
          .split("")
          .map((char, index) => {
            if (index < iteration) {
              return text[index];
            }
            if (char === " ") return " ";
            return CHARS[Math.floor(Math.random() * CHARS.length)];
          })
          .join("")
      );

      if (iteration >= text.length) {
        if (animationRef.current) clearInterval(animationRef.current);
      }

      iteration += 1 / 3;
    }, 30);
  }, [text]);

  useEffect(() => {
    scramble();
    return () => {
      if (animationRef.current) clearInterval(animationRef.current);
    };
  }, [scramble]);

  return (
    <div 
      className="relative group cursor-default flex justify-center w-full min-h-[1.2em]"
      onMouseEnter={() => {
        setIsHovering(true);
        scramble();
        Haptics.lightTap();
      }}
      onMouseLeave={() => setIsHovering(false)}
    >
      {/* Stabilized Container using font-mono to ensure zero width-jitter */}
      <motion.h1 
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        className="text-[clamp(3rem,12vw,8.5rem)] font-mono font-black text-white leading-[0.85] tracking-tight uppercase mb-12 relative z-10 whitespace-nowrap"
      >
        <span className="inline-block px-8 pb-4">
          {displayText}
        </span>
      </motion.h1>

      {/* Holographic Glitch Layers - Absolute positioning keeps them locked to the main text */}
      <AnimatePresence>
        {isHovering && (
          <div className="absolute inset-0 pointer-events-none flex justify-center">
            <motion.h1
              initial={{ opacity: 0, x: -5, y: 2 }}
              animate={{ opacity: 0.4, x: -12, y: 4 }}
              exit={{ opacity: 0, x: 0, y: 0 }}
              className="text-[clamp(3rem,12vw,8.5rem)] font-mono font-black text-primary leading-[0.85] tracking-tight uppercase mb-12 blur-[1px] whitespace-nowrap"
            >
              <span className="inline-block px-8 pb-4">{displayText}</span>
            </motion.h1>
            <motion.h1
              initial={{ opacity: 0, x: 5, y: -2 }}
              animate={{ opacity: 0.4, x: 12, y: -4 }}
              exit={{ opacity: 0, x: 0, y: 0 }}
              className="absolute inset-0 text-[clamp(3rem,12vw,8.5rem)] font-mono font-black text-[#f43f5e] leading-[0.85] tracking-tight uppercase mb-12 blur-[1px] whitespace-nowrap flex justify-center"
            >
              <span className="inline-block px-8 pb-4">{displayText}</span>
            </motion.h1>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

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
    }, 40);

    return () => clearInterval(interval);
  }, [text]);

  return (
    <span className="relative inline-block px-8 pb-4 text-white font-black tracking-[0.25em] uppercase text-xl md:text-3xl font-mono">
      {displayText}
      <motion.span 
        animate={{ opacity: [1, 0, 1] }}
        transition={{ duration: 0.1, repeat: Infinity, repeatType: "mirror" }}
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

  const handleScrollDescend = () => {
    const element = document.getElementById('identity');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      Haptics.lightTap();
    }
  };

  return (
    <section 
      id="home" 
      className="relative min-h-screen w-full flex flex-col items-center justify-center bg-transparent overflow-hidden py-20"
    >
      <div className="section-container relative z-10 text-center flex flex-col items-center max-w-6xl px-4">
        <div className="space-y-0 w-full flex flex-col items-center">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="flex items-center justify-center gap-3 mb-6"
          >
            <div className="h-[1px] w-12 bg-primary/40" />
            <p className="font-mono text-[10px] tracking-[0.5em] text-primary uppercase inline-block px-8 pb-4">
              TACTICAL // STRATEGIC CLARITY
            </p>
            <div className="h-[1px] w-12 bg-primary/40" />
          </motion.div>
          
          <ScrambleName text="JAY SHARMA" />

          <div className="h-24 flex items-center justify-center mb-12">
            <AnimatePresence mode="wait">
              <motion.div
                key={roleIndex}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="relative flex items-center justify-center"
              >
                <div className="absolute inset-0 bg-primary/10 blur-[60px] rounded-full pointer-events-none" />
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
              className="w-full h-[60px] rounded-[12px] bg-primary hover:bg-primary/90 text-[11px] font-bold tracking-[0.2em] uppercase group shadow-[0_10px_30px_rgba(59,130,246,0.3)]" 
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
              className="w-full h-[60px] rounded-[12px] text-[11px] font-bold tracking-[0.2em] uppercase" 
              onClick={handleCTA}
              asChild
            >
              <a href="#identity">IDENTITY PROFILE</a>
            </Button>
          </MagneticButton>
        </motion.div>
      </div>

      {/* Tactical Scroll Indicator - Positioned at bottom of fold */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 cursor-pointer group z-20"
        onClick={handleScrollDescend}
      >
        <div className="mouse-icon group-hover:border-primary/60 transition-colors">
          <div className="mouse-wheel" />
        </div>
      </motion.div>
    </section>
  );
}

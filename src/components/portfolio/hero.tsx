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

function ScrambleName({ text }: { text: string }) {
  const [displayText, setDisplayText] = useState(text);
  const [isHovering, setIsHovering] = useState(false);
  const animationRef = useRef<number | null>(null);

  const scramble = useCallback(() => {
    let iteration = 0;
    if (animationRef.current) cancelAnimationFrame(animationRef.current);

    const animate = () => {
      setDisplayText(
        text
          .split("")
          .map((char, index) => {
            if (index < iteration) return text[index];
            if (char === " ") return " ";
            return CHARS[Math.floor(Math.random() * CHARS.length)];
          })
          .join("")
      );

      if (iteration < text.length) {
        iteration += 0.35; 
        animationRef.current = requestAnimationFrame(animate);
      }
    };
    
    animationRef.current = requestAnimationFrame(animate);
  }, [text]);

  useEffect(() => {
    scramble();
    return () => {
      if (animationRef.current) cancelAnimationFrame(animationRef.current);
    };
  }, [scramble]);

  return (
    <div 
      className="relative group cursor-default flex flex-col items-center w-full min-h-[1.2em] font-mono will-change-transform"
      onMouseEnter={() => {
        setIsHovering(true);
        scramble();
        Haptics.lightTap();
      }}
      onMouseLeave={() => setIsHovering(false)}
    >
      <motion.h1 
        initial={{ opacity: 0, y: 20, filter: "blur(20px)" }}
        animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        className="text-[clamp(2rem,10vw,6rem)] font-black text-white leading-[0.85] tracking-tight uppercase mb-4 md:mb-8 relative z-10 whitespace-nowrap text-center"
      >
        <span className="inline-block px-4 md:px-8 pb-4">{displayText}</span>
      </motion.h1>

      <AnimatePresence>
        {isHovering && (
          <div className="absolute inset-0 pointer-events-none flex flex-col items-center">
            <motion.h1
              initial={{ opacity: 0, x: -5, y: 2 }}
              animate={{ opacity: 0.4, x: -12, y: 4 }}
              exit={{ opacity: 0, x: 0, y: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="text-[clamp(2rem,10vw,6rem)] font-black text-primary leading-[0.85] tracking-tight uppercase mb-4 md:mb-8 blur-[1px] whitespace-nowrap text-center"
            >
              <span className="inline-block px-4 md:px-8 pb-4">{displayText}</span>
            </motion.h1>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

function DecodingText({ text }: { text: string }) {
  const [displayText, setDisplayText] = useState("");
  const animationRef = useRef<number | null>(null);

  useEffect(() => {
    let iteration = 0;
    const animate = () => {
      setDisplayText(
        text
          .split("")
          .map((char, index) => {
            if (index < iteration) return text[index];
            return CHARS[Math.floor(Math.random() * CHARS.length)];
          })
          .join("")
      );
      if (iteration < text.length) {
        iteration += 0.35;
        animationRef.current = requestAnimationFrame(animate);
      }
    };
    
    animationRef.current = requestAnimationFrame(animate);
    return () => { if (animationRef.current) cancelAnimationFrame(animationRef.current); };
  }, [text]);

  return (
    <span className="relative inline-block px-4 md:px-8 pb-4 text-white font-black tracking-[0.25em] uppercase text-sm md:text-2xl font-mono text-center">
      {displayText}
      <motion.span 
        animate={{ opacity: [1, 0, 1] }}
        transition={{ duration: 0.1, repeat: Infinity, repeatType: "mirror" }}
        className="ml-2 inline-block w-[2px] md:w-[3px] h-[0.8em] bg-primary align-middle shadow-[0_0_10px_rgba(59,130,246,0.8)]"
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
      className="relative min-h-screen w-full flex flex-col items-center justify-center bg-[#080808] overflow-hidden px-4"
    >
      <div className="section-container relative z-10 flex flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 50, filter: "blur(30px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: false, amount: 0.1 }}
          transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-4xl space-y-4 flex flex-col items-center will-change-transform emerging-section"
        >
          <div className="flex items-center gap-2 md:gap-3 mb-4 md:mb-6">
            <div className="h-[1px] w-8 md:w-12 bg-primary/40" />
            <p className="font-mono text-[8px] md:text-[10px] tracking-[0.4em] md:tracking-[0.5em] text-primary uppercase inline-block px-4 md:px-8 pb-4">
              TACTICAL // DATA ARCHITECT
            </p>
            <div className="h-[1px] w-8 md:w-12 bg-primary/40" />
          </div>
          
          <ScrambleName text="JAY SHARMA" />

          <div className="h-16 md:h-24 flex items-center justify-center mb-6 md:mb-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={roleIndex}
                initial={{ opacity: 0, filter: "blur(10px)" }}
                animate={{ opacity: 1, filter: "blur(0px)" }}
                exit={{ opacity: 0, filter: "blur(10px)" }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="relative"
              >
                <div className="absolute inset-0 bg-primary/10 blur-[60px] rounded-full pointer-events-none" />
                <DecodingText text={ROLES[roleIndex]} />
              </motion.div>
            </AnimatePresence>
          </div>

          <p className="text-white/40 text-sm md:text-lg font-light leading-relaxed max-w-2xl mb-10 md:mb-12 text-center">
            Turning complexity into clarity through rigorous statistical modeling and high-fidelity precision engineering.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 md:gap-6 w-full max-w-xl justify-center">
            <MagneticButton className="flex-1">
              <Button 
                size="lg" 
                className="w-full h-[52px] md:h-[60px] rounded-[12px] bg-primary hover:bg-primary/90 text-[10px] md:text-[11px] font-bold tracking-[0.2em] uppercase group shadow-[0_10px_30px_rgba(59,130,246,0.3)]" 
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
                className="w-full h-[52px] md:h-[60px] rounded-[12px] text-[10px] md:text-[11px] font-bold tracking-[0.2em] uppercase" 
                onClick={handleCTA}
                asChild
              >
                <a href="#identity">IDENTITY PROFILE</a>
              </Button>
            </MagneticButton>
          </div>
        </motion.div>
      </div>

      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(59,130,246,0.05)_0%,transparent_70%)] pointer-events-none" />

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        className="absolute bottom-6 md:bottom-10 left-0 right-0 flex items-center justify-center cursor-pointer group z-20"
        onClick={() => {
          const target = document.getElementById('identity');
          if (target) target.scrollIntoView({ behavior: 'smooth' });
          Haptics.lightTap();
        }}
      >
        <div className="mouse-icon group-hover:border-primary/60 transition-colors scale-75 md:scale-100 flex items-center justify-center">
          <div className="mouse-wheel" />
        </div>
      </motion.div>
    </section>
  );
}
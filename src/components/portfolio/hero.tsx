"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { MagneticButton } from "./magnetic-button";
import { Button } from "@/components/ui/button";
import { Haptics } from "@/lib/haptics";
import { ChevronDown, ArrowRight } from "lucide-react";

const ROLES = [
  "Data Analyst",
  "Strategic Insights Lead",
  "Systems Optimizer",
  "Quantitative Architect",
  "BI Specialist"
];

export function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentRole = ROLES[roleIndex];
    
    // Sophisticated typing logic with variable speeds
    const timer = setTimeout(() => {
      if (!isDeleting) {
        if (displayText.length < currentRole.length) {
          setDisplayText(currentRole.slice(0, displayText.length + 1));
        } else {
          // Tactical pause at the end of typing a role
          setTimeout(() => setIsDeleting(true), 2500);
        }
      } else {
        if (displayText.length > 0) {
          setDisplayText(displayText.slice(0, displayText.length - 1));
        } else {
          // Transition to the next role in the sequence
          setIsDeleting(false);
          setRoleIndex((prev) => (prev + 1) % ROLES.length);
        }
      }
    }, isDeleting ? 40 : 100);

    return () => clearTimeout(timer);
  }, [displayText, isDeleting, roleIndex]);

  const handleCTA = () => {
    Haptics.solidClick();
  };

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
            className="text-[clamp(3.5rem,14vw,10rem)] font-black text-white leading-[1.0] tracking-[-0.05em] uppercase mb-12"
          >
            JAY SHARMA
          </motion.h1>

          <div className="h-12 flex items-center justify-center mb-12">
            <motion.span 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8 }}
              className="text-2xl md:text-3xl font-light text-white/30 tracking-widest typing-cursor font-headline min-h-[1.5em]"
            >
              {displayText}
            </motion.span>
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

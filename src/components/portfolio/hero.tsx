"use client";

import { motion } from "framer-motion";
import { MagneticButton } from "./magnetic-button";
import { Button } from "@/components/ui/button";
import { Haptics } from "@/lib/haptics";
import { ChevronDown, ArrowRight } from "lucide-react";

export function Hero() {
  const handleCTA = () => {
    Haptics.solidClick();
  };

  return (
    <section 
      id="home" 
      className="relative min-h-screen w-full flex flex-col items-center justify-center bg-transparent overflow-hidden py-20"
    >
      <div className="section-container relative z-10 text-center flex flex-col items-center max-w-4xl">
        <div className="space-y-0">
          <motion.p 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 0.5, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="font-mono text-[10px] tracking-[0.5em] text-primary uppercase mb-6"
          >
            STRATEGIC_ANALYST // ARCHIVE_2026
          </motion.p>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }} 
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-[3rem] font-black text-white leading-[1.2] tracking-tighter uppercase mb-6"
          >
            I turn complex data into{" "}
            <span className="text-spectrum italic inline-block px-8 pb-4">
              strategic clarity
            </span>.
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="text-[2rem] font-light text-white/40 tracking-tight leading-[1.2] mb-6"
          >
            Specializing in Bayesian predictive modeling and high-fidelity data storytelling.
          </motion.p>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col sm:flex-row gap-6 justify-center w-full max-w-lg mt-6"
        >
          <MagneticButton className="flex-1">
            <Button 
              size="lg" 
              className="w-full h-[56px] rounded-[8px] bg-primary hover:bg-primary/90 text-[1rem] font-bold tracking-[0.1em] uppercase group" 
              onClick={handleCTA}
              asChild
            >
              <a href="#analyses">
                SEE PROJECTS <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
            </Button>
          </MagneticButton>
          
          <MagneticButton className="flex-1">
            <Button 
              variant="outline" 
              size="lg" 
              className="w-full h-[56px] rounded-[8px] border-white/10 text-[1rem] font-bold tracking-[0.1em] uppercase" 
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
        transition={{ delay: 1.2, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 hidden md:block"
      >
        <a 
          href="#identity" 
          className="flex flex-col items-center gap-3 group"
          onClick={() => Haptics.lightTap()}
        >
          <div className="mouse-icon">
            <div className="mouse-wheel" />
          </div>
          <ChevronDown className="h-4 w-4 text-white/10 group-hover:text-primary transition-colors duration-300 chevron-bounce" />
        </a>
      </motion.div>
    </section>
  );
}

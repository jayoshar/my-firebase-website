"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { Haptics } from "@/lib/haptics";

/**
 * @fileOverview High-Fidelity Hero Section.
 * Optimized: All orbital elements removed to focus on Identity. 
 * High-Precision Typographic Stabilization applied for zero-jitter rendering.
 */

export function Hero() {
  const handleCTA = () => {
    Haptics.solidClick();
  };

  return (
    <section 
      id="home" 
      className="relative min-h-[100dvh] w-full flex items-center justify-center bg-[#070707] overflow-hidden px-6"
    >
      {/* Pristine Dark Void Background */}
      <div className="absolute inset-0 z-0 bg-[#070707]" />

      {/* Main Content Overlay */}
      <div className="relative z-10 flex flex-col items-center text-center max-w-4xl pt-16">
        <motion.div
          initial={{ opacity: 0, y: 30, filter: "blur(20px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col items-center gap-2 mb-6"
        >
          <span className="font-mono text-[10px] tracking-[0.5em] text-white/30 uppercase inline-block px-8 pb-4">
            Hello, I'm
          </span>
          {/* High-Precision Typographic Stabilization Applied */}
          <h1 className="text-[clamp(3.5rem,12vw,9rem)] font-black text-white leading-[0.85] tracking-tight uppercase">
            <span className="inline-block px-8 pb-4">Jay Sharma</span>
          </h1>
          <motion.span 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="text-primary font-mono text-sm md:text-2xl font-black tracking-[0.25em] uppercase mt-2 inline-block px-8 pb-4"
          >
            Data Analyst
          </motion.span>
        </motion.div>

        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 1 }}
          className="text-white/40 text-sm md:text-lg font-light leading-relaxed max-w-[600px] mb-12 inline-block px-8 pb-4"
        >
          Turning complexity into clarity through rigorous statistical modeling and editorial precision.
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1, duration: 0.8 }}
          className="flex flex-col sm:flex-row gap-4 w-full max-w-md pointer-events-auto"
        >
          <Button 
            size="lg" 
            onClick={handleCTA}
            className="flex-1 h-[56px] bg-primary hover:bg-primary/90 text-white font-bold tracking-[0.2em] uppercase rounded-[12px] shadow-[0_10px_30px_rgba(59,130,246,0.3)] active:scale-[0.98]"
            asChild
          >
            <a href="#analyses">Explore Work <ArrowRight className="ml-2 h-4 w-4" /></a>
          </Button>
          <Button 
            variant="outline" 
            size="lg" 
            onClick={() => Haptics.lightTap()}
            className="flex-1 h-[56px] border-white/10 hover:bg-white/[0.05] text-white font-bold tracking-[0.2em] uppercase rounded-[12px] active:scale-[0.98]"
            asChild
          >
            <a href="#engineering">View Stack</a>
          </Button>
        </motion.div>
      </div>

      {/* Robust Center-Aligned Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 pointer-events-none opacity-20 flex flex-col items-center">
        <div className="w-[1px] h-12 bg-gradient-to-b from-white to-transparent" />
      </div>
    </section>
  );
}

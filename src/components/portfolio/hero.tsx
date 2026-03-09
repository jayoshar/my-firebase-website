"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, CircleDot, ChevronDown } from "lucide-react";

export function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center pt-20 px-6 overflow-hidden">
      {/* Dynamic Background Element */}
      <div className="absolute inset-0 hero-gradient opacity-60" />
      
      <div className="container mx-auto max-w-6xl text-center space-y-10 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="inline-flex items-center gap-3 px-6 py-2 rounded-full border border-white/10 bg-white/[0.03] tech-label text-accent/80"
        >
          <CircleDot className="h-2 w-2 text-accent animate-pulse" />
          ESTABLISHING SECURE CONDUIT // ID: 842-X
        </motion.div>

        <div className="space-y-4">
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="text-6xl md:text-9xl lg:text-[11rem] font-headline font-bold leading-[0.85] tracking-[-0.05em] luxury-text-gradient"
          >
            PRECISION <br />
            <span className="font-light italic text-white/40">ANALYTICS</span>
          </motion.h1>
        </div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 1 }}
          className="text-lg md:text-2xl text-muted-foreground max-w-2xl mx-auto font-light leading-relaxed tracking-wide"
        >
          Architecting high-fidelity data structures and visualization layers with the industrial rigor of world-class aerospace engineering.
        </motion.p>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="flex flex-wrap justify-center gap-8 pt-12"
        >
          <Button size="lg" className="rounded-full h-16 px-12 bg-white text-black hover:bg-accent transition-all hover:scale-105 active:scale-95 duration-500 font-bold uppercase tracking-widest text-[11px]">
            Explore Work <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
          <Button size="lg" variant="outline" className="rounded-full h-16 px-12 border-white/10 bg-transparent hover:bg-white/5 transition-all hover:scale-105 active:scale-95 backdrop-blur-md duration-500 font-bold uppercase tracking-widest text-[11px]">
            Download CV
          </Button>
        </motion.div>
      </div>

      {/* Decorative Technical Overlay */}
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 opacity-30">
        <span className="tech-label text-[8px] vertical-text">SCROLL_DOWN</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <ChevronDown className="h-4 w-4 text-white" />
        </motion.div>
      </div>

      {/* Side Metadata */}
      <div className="absolute bottom-20 left-12 hidden xl:block opacity-20">
        <div className="tech-label space-y-2">
          <p>LOC: 40.7128° N, 74.0060° W</p>
          <p>UTC: {new Date().toISOString().split('T')[1].slice(0, 5)}</p>
        </div>
      </div>
    </section>
  );
}

"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, CircleDot } from "lucide-react";

export function Hero() {
  return (
    <section className="relative min-h-[90vh] flex flex-col items-center justify-center pt-20 px-6 overflow-hidden">
      <div className="container mx-auto max-w-5xl text-center space-y-16 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-3 px-5 py-1.5 rounded-full border border-white/5 bg-white/[0.02] text-[9px] uppercase tracking-[0.4em] text-muted-foreground"
        >
          <CircleDot className="h-2 w-2 text-accent animate-pulse" />
          EST. 2024 // GLOBAL DATA HUB
        </motion.div>

        <div className="space-y-4">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="text-7xl md:text-9xl lg:text-[11rem] font-headline font-light leading-[0.8] tracking-[-0.05em] luxury-text-gradient"
          >
            DATA <br />
            <span className="font-bold">PRECISION</span>
          </motion.h1>
        </div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="text-lg md:text-xl text-muted-foreground max-w-xl mx-auto font-light leading-relaxed tracking-wide"
        >
          Elevating raw information into strategic high-fidelity assets. 
          The intersection of luxury aesthetics and industrial intelligence.
        </motion.p>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="flex flex-wrap justify-center gap-8 pt-6"
        >
          <Button size="lg" className="rounded-full h-16 px-12 bg-white text-black hover:bg-white/90 font-bold tracking-widest uppercase text-[10px] shadow-[0_20px_40px_rgba(255,255,255,0.1)] transition-all hover:scale-105 active:scale-95">
            Initialize Project <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
          <Button size="lg" variant="outline" className="rounded-full h-16 px-12 border-white/10 bg-transparent hover:bg-white/5 font-bold tracking-widest uppercase text-[10px] transition-all hover:scale-105 active:scale-95 backdrop-blur-sm">
            Our Philosophy
          </Button>
        </motion.div>
      </div>

      {/* Industrial Accents */}
      <div className="absolute bottom-16 left-16 hidden lg:block opacity-40">
        <div className="tech-label space-y-3">
          <div className="flex items-center gap-2">
            <span className="h-px w-8 bg-accent/50" />
            <p>LAT: 40.7128° N</p>
          </div>
          <div className="flex items-center gap-2">
            <span className="h-px w-8 bg-accent/50" />
            <p>LONG: 74.0060° W</p>
          </div>
        </div>
      </div>
      
      <div className="absolute bottom-16 right-16 hidden lg:block opacity-40">
        <div className="tech-label space-y-3 text-right">
          <p>OBJECT ID: CONDUIT_VX_01</p>
          <p>CORE_VER: LUX_8.4.1</p>
        </div>
      </div>

      {/* Elegant Radial Background */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-radial-gradient from-accent/5 via-transparent to-transparent opacity-30 pointer-events-none" />
    </section>
  );
}
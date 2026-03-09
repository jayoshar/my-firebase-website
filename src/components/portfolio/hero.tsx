"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, CircleDot } from "lucide-react";

export function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center pt-20 px-6 overflow-hidden hero-gradient">
      <div className="container mx-auto max-w-6xl text-center space-y-12 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="inline-flex items-center gap-3 px-6 py-2 rounded-full border border-white/10 bg-white/[0.02] tech-label text-white/60"
        >
          <CircleDot className="h-2 w-2 text-accent animate-pulse" />
          SYSTEM_VERSION: 1.0.4 // PRECISION_ENGINE
        </motion.div>

        <div className="space-y-6">
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="text-7xl md:text-9xl lg:text-[13rem] font-headline font-bold leading-[0.8] tracking-[-0.06em] luxury-text-gradient"
          >
            DATA <br />
            <span className="font-light italic opacity-80">ARCHITECT</span>
          </motion.h1>
        </div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 1 }}
          className="text-lg md:text-2xl text-muted-foreground max-w-2xl mx-auto font-light leading-relaxed tracking-wide"
        >
          Forging high-fidelity data structures with the precision of industrial design. 
          Where binary logic meets luxury aesthetics.
        </motion.p>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="flex flex-wrap justify-center gap-10 pt-10"
        >
          <Button size="lg" className="rounded-full h-18 px-14 bg-white text-black hover:bg-accent hover:text-black font-bold tracking-[0.2em] uppercase text-[10px] shadow-[0_20px_50px_rgba(255,255,255,0.1)] transition-all hover:scale-105 active:scale-95 duration-500">
            Initiate Protocol <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
          <Button size="lg" variant="outline" className="rounded-full h-18 px-14 border-white/10 bg-transparent hover:bg-white/5 font-bold tracking-[0.2em] uppercase text-[10px] transition-all hover:scale-105 active:scale-95 backdrop-blur-md duration-500">
            View Methodology
          </Button>
        </motion.div>
      </div>

      {/* Industrial Accents */}
      <div className="absolute bottom-20 left-20 hidden lg:block opacity-30">
        <div className="tech-label space-y-4">
          <div className="flex items-center gap-3">
            <span className="h-px w-12 bg-accent/50" />
            <p>LAT: 40.7128° N</p>
          </div>
          <div className="flex items-center gap-3">
            <span className="h-px w-12 bg-accent/50" />
            <p>LONG: 74.0060° W</p>
          </div>
        </div>
      </div>
      
      <div className="absolute bottom-20 right-20 hidden lg:block opacity-30">
        <div className="tech-label space-y-4 text-right">
          <p>OBJECT_ID: CONDUIT_VX_01</p>
          <p>CORE_VER: LUX_8.4.1</p>
        </div>
      </div>
    </section>
  );
}
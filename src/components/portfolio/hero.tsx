"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { ArrowRight, Terminal } from "lucide-react";

export function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center pt-20 px-6">
      <div className="container mx-auto max-w-5xl text-center space-y-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 px-4 py-1 rounded-full border border-white/10 bg-white/[0.02] text-[10px] uppercase tracking-[0.3em] text-muted-foreground"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse" />
          System Active // 2024 Node
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-6xl md:text-8xl lg:text-[10rem] font-headline font-bold leading-[0.85] tracking-tighter"
        >
          PURE <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-b from-white to-white/40">ANALYTICS</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto font-light leading-relaxed"
        >
          Architecting data pipelines with industrial precision. 
          Bridging the gap between raw entropy and strategic clarity.
        </motion.p>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="flex flex-wrap justify-center gap-6 pt-10"
        >
          <Button size="lg" className="rounded-none h-14 px-10 bg-primary hover:bg-primary/90 text-white font-bold tracking-widest uppercase text-xs">
            Initialize Project <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
          <Button size="lg" variant="outline" className="rounded-none h-14 px-10 cmf-border font-bold tracking-widest uppercase text-xs">
            Documentation <Terminal className="ml-2 h-4 w-4" />
          </Button>
        </motion.div>
      </div>

      {/* Industrial Detail Elements */}
      <div className="absolute bottom-12 left-12 hidden lg:block">
        <div className="tech-label space-y-2">
          <p>LOC: 40.7128° N, 74.0060° W</p>
          <p>STATUS: OPTIMAL_READY</p>
        </div>
      </div>
      
      <div className="absolute bottom-12 right-12 hidden lg:block">
        <div className="tech-label space-y-2 text-right">
          <p>ID: CONDUIT_VX_01</p>
          <p>VERSION: 2.4.0</p>
        </div>
      </div>
    </section>
  );
}
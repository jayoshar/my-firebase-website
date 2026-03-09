"use client";

import { motion } from "framer-motion";

export function BackgroundEffects() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden bg-[#050505]">
      {/* Precision Dot Grid */}
      <div className="absolute inset-0 dot-grid animated-dot-grid opacity-20" />
      
      {/* Luxury Ambience Orbs */}
      <motion.div
        animate={{
          scale: [1, 1.05, 1],
          opacity: [0.03, 0.05, 0.03],
        }}
        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -top-[10%] -left-[10%] w-[100vw] h-[100vw] bg-accent/5 rounded-full blur-[200px]"
      />
      
      <motion.div
        animate={{
          scale: [1, 1.1, 1],
          opacity: [0.02, 0.04, 0.02],
        }}
        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut", delay: 3 }}
        className="absolute -bottom-[10%] -right-[10%] w-[80vw] h-[80vw] bg-primary/5 rounded-full blur-[180px]"
      />

      {/* Subtle Structural Grain */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.02] mix-blend-overlay bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />
    </div>
  );
}
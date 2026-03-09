"use client";

import { motion } from "framer-motion";

export function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/60 backdrop-blur-xl border-b border-white/5 h-20 flex items-center">
      <div className="container mx-auto px-6 max-w-[1200px] flex items-center justify-between">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="font-heading text-sm font-bold tracking-[0.3em] cursor-pointer"
        >
          J. SHARMA
        </motion.div>
        
        <div className="flex items-center gap-12">
          <div className="hidden md:flex gap-12 text-[10px] font-mono font-medium tracking-[0.2em] uppercase">
            <a href="#work" className="hover:text-primary transition-colors py-2">Selected Output</a>
            <a href="#skills" className="hover:text-primary transition-colors py-2">Foundation</a>
            <a href="#contact" className="text-primary py-2 font-bold">Contact</a>
          </div>

          <div className="flex items-center gap-3">
            <div className="h-1.5 w-1.5 rounded-full bg-green-500 animate-pulse" />
            <span className="font-technical text-[8px] text-white/40 hidden sm:block">SYSTEM_ONLINE</span>
          </div>
        </div>
      </div>
    </nav>
  );
}
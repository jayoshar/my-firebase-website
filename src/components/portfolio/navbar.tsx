"use client";

import { motion } from "framer-motion";

export function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-black/5">
      <div className="container mx-auto px-6 h-20 flex items-center justify-between">
        <div className="font-heading text-sm font-bold tracking-[0.3em]">
          J. SHARMA
        </div>
        <div className="flex gap-12 text-[10px] font-heading font-medium tracking-[0.2em] uppercase">
          <a href="#work" className="hover:text-primary transition-colors">Work</a>
          <a href="#demo" className="hover:text-primary transition-colors">Insights</a>
          <a href="#about" className="hover:text-primary transition-colors">About</a>
          <a href="#contact" className="hover:text-primary transition-colors text-primary">Contact</a>
        </div>
      </div>
    </nav>
  );
}

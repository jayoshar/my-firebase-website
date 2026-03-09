"use client";

import { motion } from "framer-motion";
import Link from "next/link";

export function Navbar() {
  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "Identity", href: "#identity" },
    { name: "Analyses", href: "#analyses" },
    { name: "Stack", href: "#stack" },
    { name: "Legal", href: "#legal" },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#111111]/80 backdrop-blur-lg border-b border-white/5 h-20 flex items-center">
      <div className="container mx-auto px-6 max-w-[1200px] flex items-center justify-between">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="font-poppins text-lg font-black tracking-[0.2em] text-white"
        >
          J. SHARMA
        </motion.div>
        
        <div className="flex items-center gap-10">
          <div className="hidden md:flex gap-8">
            {navLinks.map((link) => (
              <a 
                key={link.name}
                href={link.href}
                className="nav-link"
              >
                {link.name}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-2 px-3 py-1 rounded-full border border-primary/20 bg-primary/5">
            <div className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse" />
            <span className="font-mono text-[9px] text-primary tracking-widest">LIVE</span>
          </div>
        </div>
      </div>
    </nav>
  );
}
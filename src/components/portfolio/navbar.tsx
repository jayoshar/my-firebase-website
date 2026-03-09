"use client";

import { motion } from "framer-motion";
import { Haptics } from "@/lib/haptics";

export function Navbar() {
  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "Identity", href: "#identity" },
    { name: "Analyses", href: "#analyses" },
    { name: "Stack", href: "#stack" },
    { name: "Legal", href: "#legal" },
  ];

  const handleLinkClick = () => {
    Haptics.lightTap();
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#050505]/80 backdrop-blur-2xl border-b border-white/5 h-24 flex items-center">
      <div className="container mx-auto px-6 max-w-[1200px] flex items-center justify-between">
        <motion.a 
          href="#home"
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          className="font-headline text-xl font-black tracking-[0.3em] text-white hover:text-primary transition-colors cursor-pointer"
          onClick={handleLinkClick}
        >
          J. SHARMA
        </motion.a>
        
        <div className="flex items-center gap-12">
          <div className="hidden md:flex gap-10">
            {navLinks.map((link) => (
              <a 
                key={link.name}
                href={link.href}
                className="nav-link text-[12px] font-mono tracking-[0.3em] uppercase opacity-50 hover:opacity-100 hover:text-primary transition-all"
                onClick={handleLinkClick}
              >
                {link.name}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-3 px-5 py-2 rounded-full border border-primary/20 bg-primary/5">
            <div className="h-2 w-2 rounded-full bg-primary animate-pulse" />
            <span className="font-mono text-[10px] text-primary tracking-widest font-bold uppercase">System_Live</span>
          </div>
        </div>
      </div>
    </nav>
  );
}

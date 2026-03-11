"use client";

import { motion } from "framer-motion";
import { Haptics } from "@/lib/haptics";

export function Navbar() {
  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "Identity", href: "#identity" },
    { name: "Analyses", href: "#analyses" },
    { name: "Demo", href: "#demo" },
    { name: "Skills", href: "#skills" },
    { name: "Hobbies", href: "#hobbies" },
    { name: "Contact", href: "#contact" },
  ];

  const handleLinkClick = () => {
    Haptics.lightTap();
  };

  return (
    <nav className="fixed top-4 left-4 right-4 z-[100] h-16 flex items-center px-8">
      {/* Decoupled Background Layer - Prevents text distortion */}
      <div className="absolute inset-0 liquid-glass-extensive rounded-full -z-10" />
      
      <div className="section-container flex items-center justify-between relative z-10">
        <motion.a 
          href="#home"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="font-headline text-lg font-black tracking-[0.5em] text-white hover:text-primary transition-colors cursor-pointer uppercase inline-block px-8 pb-4"
          onClick={handleLinkClick}
          aria-label="Home"
        >
          J. SHARMA
        </motion.a>
        
        <div className="flex items-center gap-6 lg:gap-10">
          <div className="hidden md:flex gap-6 lg:gap-8">
            {navLinks.map((link) => (
              <a 
                key={link.name}
                href={link.href}
                className="text-[9px] font-mono tracking-[0.3em] uppercase text-white/40 hover:text-white transition-all haptic-hover inline-block px-8 pb-4"
                onClick={handleLinkClick}
              >
                {link.name}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-3 px-5 py-2 rounded-full border border-primary/20 bg-primary/[0.08] backdrop-blur-md">
            <div className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse shadow-[0_0_10px_rgba(59,130,246,0.8)]" />
            <span className="font-mono text-[9px] text-primary tracking-[0.2em] font-black uppercase">Live_Feed</span>
          </div>
        </div>
      </div>
    </nav>
  );
}

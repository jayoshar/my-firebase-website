"use client";

import { motion } from "framer-motion";
import { Haptics } from "@/lib/haptics";
import { cn } from "@/lib/utils";

export function Navbar() {
  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "Identity", href: "#identity" },
    { name: "Analyses", href: "#analyses" },
    { name: "Demo", href: "#demo" },
    { name: "Skills", href: "#engineering" },
    { name: "Hobbies", href: "#hobbies" },
    { name: "Contact", href: "#contact" },
  ];

  const handleLinkClick = () => {
    Haptics.lightTap();
  };

  return (
    <nav className="fixed top-4 md:top-8 left-0 right-0 z-[100] flex justify-center px-4 md:px-6 pointer-events-none">
      {/* High-Precision Ribbon Container */}
      <div className="relative w-full max-w-5xl h-14 flex items-center px-2 md:px-10 pointer-events-auto overflow-hidden">
        {/* Optical Glass Ribbon Architecture */}
        <div className="absolute inset-0 liquid-glass-extensive rounded-full -z-10 shadow-[0_20px_60px_rgba(0,0,0,0.8)] border border-white/10" />
        
        <div className="flex items-center justify-between w-full relative z-10 overflow-hidden h-full">
          <motion.a 
            href="#home"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-[11px] md:text-[12px] font-headline font-black tracking-[0.2em] md:tracking-[0.5em] text-white hover:text-primary transition-colors cursor-pointer uppercase inline-flex items-center px-4 pb-4 flex-shrink-0"
            onClick={handleLinkClick}
            aria-label="Home"
          >
            J. SHARMA
          </motion.a>
          
          <div className="flex items-center h-full gap-1 overflow-x-auto no-scrollbar scroll-smooth">
            {/* Navigation Group - Centered within the ribbon */}
            <div className="flex items-center h-full">
              {navLinks.map((link) => (
                <a 
                  key={link.name}
                  href={link.href}
                  className="text-technical text-[8px] md:text-[9px] uppercase text-white/40 hover:text-white transition-all haptic-hover inline-flex items-center px-3 md:px-6 pb-4 whitespace-nowrap h-full"
                  onClick={handleLinkClick}
                >
                  {link.name}
                </a>
              ))}
            </div>

            {/* Tactical Status - Optimized for Mobile */}
            <div className="hidden sm:flex items-center gap-2 md:gap-3 px-3 md:px-5 py-2 rounded-full border border-primary/20 bg-primary/[0.05] backdrop-blur-xl ml-2 md:ml-4 group transition-all hover:bg-primary/[0.08] hover:border-primary/40">
              <div className="h-1 w-1 md:h-1.5 md:w-1.5 rounded-full bg-primary animate-pulse shadow-[0_0_12px_rgba(59,130,246,1)]" />
              <span className="font-technical text-primary inline-block uppercase text-[7px] md:text-[8px] whitespace-nowrap">
                Live_Feed
              </span>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
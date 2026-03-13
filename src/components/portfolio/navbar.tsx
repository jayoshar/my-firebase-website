"use client";

import { motion } from "framer-motion";
import { Haptics } from "@/lib/haptics";
import { cn } from "@/lib/utils";

/**
 * @fileOverview High-Fidelity Optical Glass Ribbon Navbar.
 * Features ultra-accurate centering and high-precision typographic stabilization.
 */

export function Navbar() {
  const navLinks = [
    { name: "Identity", href: "#identity" },
    { name: "Analyses", href: "#analyses" },
    { name: "Skills", href: "#engineering" },
    { name: "Hobbies", href: "#hobbies" },
    { name: "Contact", href: "#contact" },
  ];

  const handleLinkClick = () => {
    Haptics.lightTap();
  };

  return (
    <nav className="fixed top-4 md:top-8 left-0 right-0 z-[100] flex justify-center px-6 pointer-events-none">
      {/* High-Precision Centered Ribbon Architecture */}
      <div className="relative w-full max-w-5xl h-14 flex items-center justify-center pointer-events-auto overflow-hidden">
        {/* Optical Glass Ribbon Foundation */}
        <div className="absolute inset-0 liquid-glass-extensive rounded-full -z-10 border border-white/10" />
        
        <div className="flex items-center justify-between w-full h-full px-4 md:px-10">
          <motion.a 
            href="#home"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-[12px] font-headline font-black tracking-[0.5em] text-white hover:text-primary transition-colors cursor-pointer uppercase inline-flex items-center px-8 pb-4 flex-shrink-0"
            onClick={handleLinkClick}
            aria-label="Home"
          >
            J. SHARMA
          </motion.a>
          
          <div className="flex items-center h-full gap-1 overflow-x-auto no-scrollbar scroll-smooth">
            <div className="flex items-center h-full">
              {navLinks.map((link) => (
                <a 
                  key={link.name}
                  href={link.href}
                  className="text-technical text-[9px] uppercase text-white/40 hover:text-white transition-all haptic-hover inline-flex items-center px-6 pb-4 whitespace-nowrap h-full"
                  onClick={handleLinkClick}
                >
                  {link.name}
                </a>
              ))}
            </div>

            {/* Tactical Live Feed Status */}
            <div className="hidden lg:flex items-center gap-3 px-5 py-2 rounded-full border border-primary/20 bg-primary/[0.05] backdrop-blur-xl ml-4 group transition-all hover:bg-primary/[0.08] hover:border-primary/40">
              <div className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse shadow-[0_0_12px_rgba(59,130,246,1)]" />
              <span className="font-technical text-primary inline-block uppercase text-[8px] whitespace-nowrap">
                Live_Feed
              </span>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}

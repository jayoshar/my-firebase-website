"use client";

import { motion } from "framer-motion";
import { Haptics } from "@/lib/haptics";

/**
 * @fileOverview High-Fidelity Full-Width Edgy Ribbon Navbar with Extensive Liquid Glass.
 * Features optimized full-width layout and high-precision typographic stabilization.
 */

export function Navbar() {
  const navLinks = [
    { name: "Identity", href: "#identity" },
    { name: "Projects", href: "#projects" },
    { name: "Analyses", href: "#analyses" },
    { name: "Skills", href: "#home" }, // Skills now revolve in the Hero
    { name: "Contact", href: "#contact" },
  ];

  const handleLinkClick = () => {
    Haptics.lightTap();
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-[100] w-full flex justify-center pointer-events-none">
      {/* Edgy Full-Width Architectural Ribbon with Extensive Liquid Glass Effect */}
      <div className="relative w-full h-16 flex items-center justify-center pointer-events-auto overflow-hidden liquid-glass-extensive !rounded-none border-b border-white/10 shadow-[0_15px_40px_rgba(0,0,0,0.6)]">
        <div className="container mx-auto max-w-[1200px] flex items-center justify-between h-full px-6">
          <motion.a 
            href="#home"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-[12px] font-headline font-black tracking-[0.5em] text-white hover:text-primary transition-colors cursor-pointer uppercase inline-flex items-center px-4 md:px-8 pb-4 flex-shrink-0"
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
                  className="font-mono text-[9px] md:text-[10px] uppercase text-white/40 hover:text-white transition-all haptic-hover inline-flex items-center px-4 md:px-8 pb-4 whitespace-nowrap h-full"
                  onClick={handleLinkClick}
                >
                  {link.name}
                </a>
              ))}
            </div>

            {/* Tactical Live Feed Status */}
            <div className="hidden lg:flex items-center gap-3 px-5 py-2 rounded-none border border-primary/20 bg-primary/[0.05] backdrop-blur-xl ml-4 group transition-all hover:bg-primary/[0.08] hover:border-primary/40">
              <div className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse shadow-[0_0_12px_rgba(59,130,246,1)]" />
              <span className="font-mono text-primary inline-block uppercase text-[8px] whitespace-nowrap">
                Live_Feed
              </span>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}

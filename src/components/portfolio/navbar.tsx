"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Haptics } from "@/lib/haptics";
import { useEffect, useState } from "react";

/**
 * @fileOverview High-Fidelity Full-Width Edgy Ribbon Navbar with F-22 Cockpit HUD Status.
 * Color Theme: Cybernetic Cobalt.
 */

const TELEMETRY_STREAM = [
  "ALT: 32,000 FT",
  "MACH: 1.82",
  "HDG: 045°",
  "IFF: FRIENDLY",
  "ECM: ACTIVE",
  "FUEL: 82%"
];

export function Navbar() {
  const [telemetryIdx, setTelemetryIdx] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setTelemetryIdx((prev) => (prev + 1) % TELEMETRY_STREAM.length);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  const navLinks = [
    { name: "Identity", href: "#identity" },
    { name: "Projects", href: "#projects" },
    { name: "Analyses", href: "#analyses" },
    { name: "Skills", href: "#engineering" },
    { name: "Contact", href: "#contact" },
  ];

  const handleLinkClick = () => {
    Haptics.lightTap();
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-[100] w-full flex justify-center pointer-events-none">
      {/* Edgy Full-Width Architectural Ribbon with Extensive Liquid Glass Effect */}
      <div className="relative w-full h-16 flex items-center justify-center pointer-events-auto overflow-hidden liquid-glass-extensive !rounded-none border-b border-white/5 shadow-[0_15px_40px_rgba(0,0,0,0.6)]">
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

            {/* F-22 Raptor Cockpit Inspired HUD Status */}
            <div className="hidden lg:flex items-center ml-4">
              <div className="relative flex items-center gap-3 px-4 py-2 border border-primary/20 bg-primary/[0.03] backdrop-blur-xl group overflow-hidden h-9 min-w-[140px]">
                {/* HUD Brackets */}
                <div className="absolute top-0 left-0 w-1 h-1 border-t border-l border-primary/60" />
                <div className="absolute top-0 right-0 w-1 h-1 border-t border-r border-primary/60" />
                <div className="absolute bottom-0 left-0 w-1 h-1 border-b border-l border-primary/60" />
                <div className="absolute bottom-0 right-0 w-1 h-1 border-b border-r border-primary/60" />

                {/* Tactical Scanning Wipe */}
                <motion.div 
                  initial={{ top: "-100%" }}
                  animate={{ top: "100%" }}
                  transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                  className="absolute left-0 right-0 h-[1px] bg-primary/20 pointer-events-none z-10"
                />

                {/* Target Dot & Crosshair */}
                <div className="relative flex items-center justify-center">
                  <div className="h-1 w-1 rounded-full bg-primary animate-pulse shadow-[0_0_10px_rgba(59,130,246,1)]" />
                  <div className="absolute -inset-1 border border-primary/20 rounded-sm group-hover:border-primary/60 transition-colors" />
                </div>

                <div className="flex flex-col gap-0">
                  <span className="font-mono text-primary uppercase text-[7px] tracking-widest font-black">
                    LIVE_FEED
                  </span>
                  <div className="h-3 overflow-hidden">
                    <AnimatePresence mode="wait">
                      <motion.span 
                        key={TELEMETRY_STREAM[telemetryIdx]}
                        initial={{ opacity: 0, y: 5 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -5 }}
                        className="font-mono text-primary/40 uppercase text-[6px] tracking-tight block whitespace-nowrap"
                      >
                        {TELEMETRY_STREAM[telemetryIdx]}
                      </motion.span>
                    </AnimatePresence>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}

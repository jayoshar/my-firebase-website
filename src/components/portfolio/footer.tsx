"use client";

import { motion } from "framer-motion";
import { ChevronUp } from "lucide-react";
import { Haptics } from "@/lib/haptics";

/**
 * @fileOverview Standardized Footer.
 * Standardized layout: section-container (1200px), py-20 padding top.
 */

export function Footer() {
  const currentYear = new Date().getFullYear();

  const handleLinkClick = () => {
    Haptics.lightTap();
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    Haptics.solidClick();
  };

  return (
    <footer id="legal" className="bg-[#050505] border-t border-white/5 pt-20 pb-12 relative overflow-hidden">
      <div className="section-container flex flex-col items-center gap-12">
        {/* Kinetic Return to Apex Indicator */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false }}
          className="flex flex-col items-center gap-4 group cursor-pointer relative z-10 w-full"
          onClick={scrollToTop}
        >
          <p className="font-mono text-[8px] tracking-[0.4em] text-white/20 uppercase inline-block px-8 pb-4 text-center">
            SYSTEM_RESET // RETURN_TO_APEX
          </p>
          <div className="flex items-center justify-center w-full">
            <div className="mouse-icon group-hover:border-primary/60 liquid-glass !bg-transparent scale-90 transition-all duration-500 group-hover:scale-100 flex items-center justify-center">
              <div className="mouse-wheel !top-auto !bottom-2 animate-bounce bg-primary shadow-[0_0_10px_rgba(59,130,246,0.8)]" />
            </div>
          </div>
          <ChevronUp className="h-4 w-4 text-white/10 group-hover:text-primary transition-colors duration-300 chevron-bounce mt-2" />
        </motion.div>

        <div className="flex flex-col md:flex-row justify-between items-center w-full gap-8 border-t border-white/5 pt-8 relative z-10">
          <div className="text-[10px] font-mono text-white/30 tracking-[0.2em] uppercase inline-block px-8 pb-4 text-center md:text-left">
            © {currentYear} JAY SHARMA. ALL RIGHTS RESERVED.
          </div>
          
          <nav className="flex gap-4 md:gap-8">
            <a 
              href="#" 
              className="text-[10px] font-mono text-white/30 tracking-[0.2em] uppercase hover:text-primary transition-colors inline-block px-8 pb-4"
              onClick={handleLinkClick}
            >
              LEGAL
            </a>
            <a 
              href="#" 
              className="text-[10px] font-mono text-white/30 tracking-[0.2em] uppercase hover:text-primary transition-colors inline-block px-8 pb-4"
              onClick={handleLinkClick}
            >
              PRIVACY
            </a>
          </nav>
        </div>
      </div>
    </footer>
  );
}
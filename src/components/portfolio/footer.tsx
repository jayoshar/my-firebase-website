"use client";

import { Haptics } from "@/lib/haptics";

export function Footer() {
  const currentYear = new Date().getFullYear();

  const handleLinkClick = () => {
    Haptics.lightTap();
  };

  return (
    <footer id="legal" className="bg-[#050505] border-t border-white/5 py-12">
      <div className="section-container flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="text-[10px] font-mono text-white/30 tracking-[0.2em] uppercase">
          © {currentYear} JAY SHARMA. ALL RIGHTS RESERVED.
        </div>
        
        <div className="flex gap-10">
          <a 
            href="#" 
            className="text-[10px] font-mono text-white/30 tracking-[0.2em] uppercase hover:text-primary transition-colors"
            onClick={handleLinkClick}
          >
            LEGAL
          </a>
          <a 
            href="#" 
            className="text-[10px] font-mono text-white/30 tracking-[0.2em] uppercase hover:text-primary transition-colors"
            onClick={handleLinkClick}
          >
            PRIVACY
          </a>
        </div>
      </div>
    </footer>
  );
}
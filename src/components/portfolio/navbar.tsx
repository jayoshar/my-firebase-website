"use client";

import { motion, useScroll } from "framer-motion";
import { useState, useEffect } from "react";
import { Zap } from "lucide-react";

export function Navbar() {
  const { scrollY } = useScroll();
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const unsub = scrollY.on("change", (latest) => {
      setIsScrolled(latest > 50);
    });
    return () => unsub();
  }, [scrollY]);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="fixed top-0 left-0 right-0 z-[100] px-6 py-8"
    >
      <div className={`container mx-auto max-w-5xl flex items-center justify-between px-8 py-4 transition-all duration-700 rounded-full border border-white/0 ${
        isScrolled ? "apple-glass border-white/10" : "bg-transparent"
      }`}>
        <div className="flex items-center gap-3 group cursor-pointer">
          <Zap className="h-4 w-4 text-accent group-hover:scale-125 transition-transform duration-500" />
          <span className="text-[11px] font-headline font-bold tracking-[0.4em] uppercase text-white/90">
            Data<span className="text-accent">Conduit</span>
          </span>
        </div>

        <div className="hidden md:flex items-center gap-12">
          {['About', 'Skills', 'Work', 'Contact'].map((item) => (
            <a 
              key={item} 
              href={`#${item.toLowerCase()}`}
              className="tech-label hover:text-accent transition-all duration-300 relative group"
            >
              {item}
              <span className="absolute -bottom-1 left-0 w-0 h-px bg-accent transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </div>

        <button className="text-[9px] uppercase tracking-[0.3em] font-bold px-8 py-2.5 rounded-full bg-white text-black hover:bg-accent hover:text-black transition-all duration-500 shadow-xl active:scale-95">
          Connect
        </button>
      </div>
    </motion.nav>
  );
}
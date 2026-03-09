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
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="fixed top-0 left-0 right-0 z-[100] px-6 py-10"
    >
      <div className={`container mx-auto max-w-6xl flex items-center justify-between px-10 py-5 transition-all duration-1000 rounded-full border border-white/0 ${
        isScrolled ? "apple-glass border-white/10 shadow-2xl" : "bg-transparent"
      }`}>
        <div className="flex items-center gap-4 group cursor-pointer">
          <div className="h-8 w-8 rounded-xl bg-accent/20 flex items-center justify-center border border-accent/20 group-hover:scale-110 transition-transform duration-700">
            <Zap className="h-4 w-4 text-accent" />
          </div>
          <span className="text-[12px] font-headline font-bold tracking-[0.5em] uppercase text-white/90">
            Data<span className="text-accent">Conduit</span>
          </span>
        </div>

        <div className="hidden md:flex items-center gap-16">
          {['About', 'Skills', 'Work', 'Contact'].map((item) => (
            <a 
              key={item} 
              href={`#${item.toLowerCase()}`}
              className="tech-label hover:text-accent transition-all duration-500 relative group text-white/40"
            >
              {item}
              <span className="absolute -bottom-2 left-0 w-0 h-[1.5px] bg-accent transition-all duration-500 group-hover:w-full shadow-[0_0_10px_#fbbf24]" />
            </a>
          ))}
        </div>

        <button className="tech-label text-[10px] px-10 py-3 rounded-full bg-white text-black hover:bg-accent hover:text-black transition-all duration-700 shadow-xl active:scale-95 font-bold">
          Connect_
        </button>
      </div>
    </motion.nav>
  );
}
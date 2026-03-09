"use client";

import { motion, useScroll } from "framer-motion";
import { useState, useEffect } from "react";
import { Database, Zap } from "lucide-react";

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
      className="fixed top-0 left-0 right-0 z-[100] px-6 py-6"
    >
      <div className={`container mx-auto max-w-6xl flex items-center justify-between px-6 py-3 transition-all duration-500 rounded-full ${
        isScrolled ? "apple-glass" : "bg-transparent"
      }`}>
        <div className="flex items-center gap-2 group cursor-pointer">
          <Zap className="h-5 w-5 text-primary group-hover:scale-110 transition-transform" />
          <span className="text-sm font-headline font-bold tracking-[0.2em] uppercase">
            Data<span className="text-primary">Conduit</span>
          </span>
        </div>

        <div className="hidden md:flex items-center gap-10">
          {['About', 'Skills', 'Work', 'Contact'].map((item) => (
            <a 
              key={item} 
              href={`#${item.toLowerCase()}`}
              className="tech-label hover:text-primary transition-colors"
            >
              {item}
            </a>
          ))}
        </div>

        <button className="text-[10px] uppercase tracking-[0.2em] font-bold px-6 py-2 rounded-full bg-white text-black hover:bg-white/90 transition-all">
          Connect
        </button>
      </div>
    </motion.nav>
  );
}
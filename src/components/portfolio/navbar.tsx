
"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useState, useEffect } from "react";
import { Database } from "lucide-react";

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
      animate={{ 
        backgroundColor: isScrolled ? "rgba(11, 15, 26, 0.8)" : "transparent",
        backdropFilter: isScrolled ? "blur(12px)" : "blur(0px)",
        borderBottom: isScrolled ? "1px solid rgba(255,255,255,0.1)" : "1px solid transparent"
      }}
      className="fixed top-0 left-0 right-0 z-[100] h-20 transition-all duration-300"
    >
      <div className="container mx-auto h-full flex items-center justify-between px-6">
        <div className="flex items-center gap-2 cursor-pointer group">
          <div className="h-10 w-10 bg-primary rounded-xl flex items-center justify-center shadow-[0_0_15px_rgba(79,124,255,0.5)] group-hover:rotate-12 transition-transform">
            <Database className="h-6 w-6 text-white" />
          </div>
          <span className="text-xl font-headline font-bold tracking-tight">DATA<span className="text-primary">CONDUIT</span></span>
        </div>

        <div className="hidden md:flex items-center gap-8">
          {['About', 'Skills', 'Work', 'Contact'].map((item) => (
            <a 
              key={item} 
              href={`#${item.toLowerCase()}`}
              className="text-sm font-medium text-foreground/70 hover:text-primary transition-colors relative group"
            >
              {item}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all group-hover:w-full" />
            </a>
          ))}
        </div>

        <button className="px-5 py-2 rounded-full border border-white/20 text-sm font-medium hover:bg-white/5 transition-colors">
          Let's Talk
        </button>
      </div>
    </motion.nav>
  );
}

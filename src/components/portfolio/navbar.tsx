"use client";

import { motion, useScroll } from "framer-motion";
import { useState, useEffect } from "react";
import { Zap, Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

export function Navbar() {
  const { scrollY } = useScroll();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const unsub = scrollY.on("change", (latest) => {
      setIsScrolled(latest > 50);
    });
    return () => unsub();
  }, [scrollY]);

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Engineering', href: '#engineering' },
    { name: 'Skills', href: '#skills' },
    { name: 'Work', href: '#work' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="fixed top-0 left-0 right-0 z-[100] px-6 py-6"
    >
      <div className={cn(
        "container mx-auto max-w-6xl flex items-center justify-between px-8 py-4 transition-all duration-700 rounded-full border border-white/0",
        isScrolled ? "apple-glass border-white/10 shadow-2xl" : "bg-transparent"
      )}>
        <div className="flex items-center gap-4 group cursor-pointer">
          <div className="h-10 w-10 rounded-xl bg-accent/20 flex items-center justify-center border border-accent/20 group-hover:rotate-12 transition-transform duration-500">
            <Zap className="h-5 w-5 text-accent" />
          </div>
          <span className="text-[14px] font-headline font-bold tracking-[0.4em] uppercase text-white">
            Data<span className="text-accent">Conduit</span>
          </span>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-12">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href}
              className="tech-label text-[10px] hover:text-accent transition-all duration-300 relative group text-white/50"
            >
              {link.name}
              <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-accent transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <button className="hidden md:block tech-label text-[10px] px-8 py-2.5 rounded-full bg-white text-black hover:bg-accent transition-all duration-500 font-bold">
            Connect_
          </button>
          
          {/* Mobile Toggle */}
          <button 
            className="md:hidden text-white p-2"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden absolute top-24 left-6 right-6 apple-glass p-8 border-white/10 flex flex-col gap-6"
        >
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="tech-label text-lg text-white/70 hover:text-accent transition-colors"
            >
              {link.name}
            </a>
          ))}
        </motion.div>
      )}
    </motion.nav>
  );
}

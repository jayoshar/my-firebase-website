"use client";

import { motion } from "framer-motion";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { Button } from "@/components/ui/button";
import { useEffect, useState } from "react";

export function Navbar() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/60 backdrop-blur-xl border-b border-foreground/5 h-20 flex items-center">
      <div className="section-container flex items-center justify-between w-full">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="font-heading text-sm font-bold tracking-[0.3em] cursor-pointer"
        >
          J. SHARMA
        </motion.div>
        
        <div className="flex items-center gap-8 md:gap-12">
          <div className="hidden md:flex gap-12 text-[10px] font-heading font-medium tracking-[0.2em] uppercase">
            <a href="#work" className="hover:text-primary transition-colors py-2">Work</a>
            <a href="#demo" className="hover:text-primary transition-colors py-2">Insights</a>
            <a href="#about" className="hover:text-primary transition-colors py-2">About</a>
            <a href="#contact" className="hover:text-primary transition-colors text-primary py-2">Contact</a>
          </div>

          {mounted && (
            <Button
              variant="ghost"
              size="icon"
              className="rounded-[8px] hover:bg-foreground/5"
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              aria-label="Toggle theme"
            >
              {theme === "dark" ? (
                <Sun className="h-4 w-4 transition-all" />
              ) : (
                <Moon className="h-4 w-4 transition-all" />
              )}
              <span className="sr-only">Toggle theme</span>
            </Button>
          )}
        </div>
      </div>
    </nav>
  );
}
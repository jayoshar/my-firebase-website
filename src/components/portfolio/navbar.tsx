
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
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/60 backdrop-blur-xl border-b border-foreground/5">
      <div className="container mx-auto px-6 h-20 flex items-center justify-between">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="font-heading text-sm font-bold tracking-[0.3em]"
        >
          J. SHARMA
        </motion.div>
        
        <div className="flex items-center gap-8 md:gap-12">
          <div className="hidden md:flex gap-12 text-[10px] font-heading font-medium tracking-[0.2em] uppercase">
            <a href="#work" className="hover:text-primary transition-colors">Work</a>
            <a href="#demo" className="hover:text-primary transition-colors">Insights</a>
            <a href="#about" className="hover:text-primary transition-colors">About</a>
            <a href="#contact" className="hover:text-primary transition-colors text-primary">Contact</a>
          </div>

          {mounted && (
            <Button
              variant="ghost"
              size="icon"
              className="rounded-none hover:bg-foreground/5"
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            >
              <Sun className="h-4 w-4 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
              <Moon className="absolute h-4 w-4 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
              <span className="sr-only">Toggle theme</span>
            </Button>
          )}
        </div>
      </div>
    </nav>
  );
}

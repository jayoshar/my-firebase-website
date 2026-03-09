
"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { ArrowRight, Download } from "lucide-react";

const TYPING_WORDS = ["Python", "SQL", "Power BI", "Machine Learning", "Data Visualization"];

export function Hero() {
  const [wordIndex, setWordIndex] = useState(0);
  const [currentWord, setCurrentWord] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const timeout = setTimeout(() => {
      const fullWord = TYPING_WORDS[wordIndex];
      if (!isDeleting) {
        setCurrentWord(fullWord.substring(0, currentWord.length + 1));
        if (currentWord.length === fullWord.length) {
          setTimeout(() => setIsDeleting(true), 2000);
        }
      } else {
        setCurrentWord(fullWord.substring(0, currentWord.length - 1));
        if (currentWord.length === 0) {
          setIsDeleting(false);
          setWordIndex((prev) => (prev + 1) % TYPING_WORDS.length);
        }
      }
    }, isDeleting ? 100 : 150);
    return () => clearTimeout(timeout);
  }, [currentWord, isDeleting, wordIndex]);

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 px-6 overflow-hidden">
      <div className="container mx-auto grid lg:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="z-10"
        >
          <motion.span 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="inline-block px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-6"
          >
            Available for new opportunities
          </motion.span>
          <h1 className="text-5xl lg:text-7xl font-headline font-bold mb-6 leading-tight">
            Turning <span className="text-primary glow-text">Data</span> <br />
            Into <span className="text-accent glow-text">Decisions</span>
          </h1>
          <p className="text-lg text-muted-foreground mb-4 max-w-xl">
            Data Analyst crafting insights with Python, SQL, Machine Learning, and advanced data visualization.
          </p>
          <div className="h-8 text-xl font-code text-accent mb-8">
            Expertise in: <span className="border-r-2 border-accent animate-pulse px-1">{currentWord}</span>
          </div>
          
          <div className="flex flex-wrap gap-4">
            <Button size="lg" className="rounded-full px-8 bg-primary hover:bg-primary/90 text-white shadow-[0_0_20px_rgba(79,124,255,0.4)] group">
              View My Work <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button size="lg" variant="outline" className="rounded-full px-8 glass-card hover:bg-white/10 transition-all border-white/20">
              Download Resume <Download className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="relative hidden lg:block"
        >
          {/* Animated 3D Viz Illustration (Simplified CSS representation) */}
          <div className="relative w-full aspect-square flex items-center justify-center">
            <div className="absolute w-80 h-80 rounded-full border-2 border-primary/30 animate-[spin_20s_linear_infinite]" />
            <div className="absolute w-64 h-64 rounded-full border-2 border-accent/30 animate-[spin_15s_linear_infinite_reverse]" />
            
            <div className="grid grid-cols-3 gap-4 items-end h-40">
              {[60, 100, 80, 120, 90].map((h, i) => (
                <motion.div
                  key={i}
                  initial={{ height: 0 }}
                  animate={{ height: h }}
                  transition={{ repeat: Infinity, repeatType: "reverse", duration: 1.5 + i * 0.2 }}
                  className="w-8 bg-gradient-to-t from-primary to-accent rounded-t-lg opacity-80"
                />
              ))}
            </div>
            
            {/* Pulsing Nodes */}
            <motion.div 
              animate={{ scale: [1, 1.2, 1], opacity: [0.5, 1, 0.5] }}
              transition={{ repeat: Infinity, duration: 2 }}
              className="absolute top-1/4 left-1/4 w-4 h-4 bg-accent rounded-full shadow-[0_0_15px_#2df3ff]" 
            />
            <motion.div 
              animate={{ scale: [1, 1.3, 1], opacity: [0.3, 0.8, 0.3] }}
              transition={{ repeat: Infinity, duration: 3, delay: 1 }}
              className="absolute bottom-1/4 right-1/4 w-6 h-6 bg-primary rounded-full shadow-[0_0_20px_#4f7cff]" 
            />
          </div>
        </motion.div>
      </div>
      
      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 opacity-30 cursor-pointer"
        onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
      >
        <div className="w-6 h-10 rounded-full border-2 border-foreground flex items-start justify-center p-1">
          <div className="w-1 h-2 bg-foreground rounded-full" />
        </div>
      </motion.div>
    </section>
  );
}

"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, FileText } from "lucide-react";

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      <div className="container mx-auto px-6 max-w-[1200px] relative z-10">
        <div className="max-w-4xl mx-auto text-center space-y-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary/20 bg-primary/5">
              <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
              <span className="font-technical text-primary">Status: Open for Collaboration</span>
            </div>
            
            <h1 className="text-7xl md:text-[10rem] font-heading font-black leading-[0.85] tracking-tighter">
              JAY <span className="text-primary">SHARMA</span>
            </h1>
            
            <p className="text-xl md:text-2xl font-light text-muted-foreground tracking-tight max-w-2xl mx-auto leading-relaxed">
              Data Analyst — Turning complexity into clarity through <span className="text-foreground font-medium">rigorous statistical modeling</span> and <span className="text-foreground font-medium">editorial precision</span>.
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Button size="lg" className="h-14 px-10 text-sm font-bold tracking-widest group">
              EXPLORE ANALYSES
              <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Button>
            <Button variant="outline" size="lg" className="h-14 px-10 text-sm font-bold tracking-widest group border-white/10 hover:bg-white/5">
              VIEW RESUME
              <FileText className="ml-2 h-4 w-4 transition-transform group-hover:-translate-y-0.5" />
            </Button>
          </motion.div>
        </div>
      </div>

      {/* Background elements */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-[120px] -z-10" />
    </section>
  );
}
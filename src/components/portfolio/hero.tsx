"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { ArrowDownRight } from "lucide-react";

export function Hero() {
  const portrait = PlaceHolderImages.find(img => img.id === 'profile')?.imageUrl ?? null;

  return (
    <section className="relative min-h-screen flex items-center pt-32 pb-16 overflow-hidden bg-background">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-primary/5 -z-10" />
      <div className="absolute -bottom-20 -left-20 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[120px] -z-10" />
      
      <div className="section-container grid lg:grid-cols-12 items-center gap-12 relative">
        <div className="lg:col-span-8 relative z-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="space-y-12"
          >
            <div className="space-y-4">
              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
                className="flex items-center gap-3 text-primary"
              >
                <div className="h-px w-10 bg-primary" />
                <span className="text-[10px] font-heading font-bold tracking-[0.5em] uppercase">Identity Profile // 2026</span>
              </motion.div>
              
              <h1 className="text-6xl md:text-[10rem] font-heading font-black leading-[0.85] text-foreground tracking-tighter relative">
                <span className="relative z-10">JAY</span> <br />
                <span className="text-primary italic relative z-30">SHARMA</span>
              </h1>
            </div>
            
            <div className="flex flex-col md:flex-row gap-8 items-start md:items-center">
              <p className="text-lg md:text-xl font-light tracking-tight text-muted-foreground max-w-md border-l-2 border-primary/30 pl-8 py-2">
                Data Analyst — Turning complexity into clarity through rigorous statistical modeling and editorial precision.
              </p>

              <div className="flex gap-4">
                <Button size="lg" className="shadow-2xl">
                  EXPLORE WORK
                </Button>
                <Button variant="outline" size="icon" className="group" aria-label="Explore more">
                  <ArrowDownRight className="h-5 w-5 transition-transform group-hover:rotate-45" />
                </Button>
              </div>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, x: 50, scale: 0.95 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          transition={{ duration: 1.2, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-4 relative aspect-[2/3] w-full z-10 lg:-ml-24"
        >
          {/* Decorative Framing */}
          <div className="absolute -top-6 -right-6 w-full h-full border border-primary/20 rounded-[12px] -z-10" />
          <div className="absolute -bottom-6 -left-6 w-full h-full border border-foreground/5 rounded-[12px] -z-10" />
          
          <div className="relative h-full w-full luxury-glass p-1 group overflow-hidden">
            <div className="relative h-full w-full grayscale group-hover:grayscale-0 transition-all duration-1000 overflow-hidden bg-muted shadow-2xl rounded-[10px]">
              {portrait && (
                <Image 
                  src={portrait} 
                  alt="Jay Sharma Editorial Portrait" 
                  fill 
                  priority
                  className="object-cover transition-transform duration-1000 group-hover:scale-105"
                  data-ai-hint="fashion man suit red background"
                />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-background/40 to-transparent pointer-events-none" />
            </div>
          </div>

          <div className="absolute top-12 -right-16 rotate-90 hidden xl:flex items-center gap-4">
            <span className="font-heading text-[8px] tracking-[0.6em] text-muted-foreground/40 whitespace-nowrap">REF_A72_DATA_ARCHITECT</span>
            <div className="h-px w-20 bg-foreground/10" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
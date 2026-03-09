"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export function Hero() {
  const portrait = PlaceHolderImages.find(img => img.id === 'profile')?.imageUrl ?? null;

  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      <div className="absolute top-0 right-0 w-1/3 h-full bg-primary/10 -z-10" />
      
      <div className="container mx-auto px-6 grid lg:grid-cols-12 items-center gap-12">
        <div className="lg:col-span-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <h1 className="text-7xl md:text-[9rem] font-heading font-black leading-[0.8] text-foreground">
              JAY <br />
              <span className="text-primary">SHARMA</span>
            </h1>
            <p className="text-xl md:text-2xl font-light tracking-tight text-muted-foreground max-w-xl border-l-2 border-primary pl-6">
              Data Analyst — Turning complexity into clarity through editorial precision and analytical rigor.
            </p>
            <div className="pt-8">
              <Button size="lg" className="rounded-none h-14 px-10 bg-foreground hover:bg-primary transition-all duration-300 text-white font-heading text-xs tracking-[0.2em]">
                View Case Studies
              </Button>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="lg:col-span-4 relative aspect-[4/5] w-full"
        >
          <div className="absolute -top-10 -left-10 w-full h-full border border-primary/20 -z-10" />
          <div className="relative h-full w-full grayscale hover:grayscale-0 transition-all duration-700 overflow-hidden bg-muted">
            {portrait && (
              <Image 
                src={portrait} 
                alt="Jay Sharma" 
                fill 
                className="object-cover"
                data-ai-hint="high fashion male portrait"
              />
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

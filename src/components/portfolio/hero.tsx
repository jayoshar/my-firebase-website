"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export function Hero() {
  const portrait = PlaceHolderImages.find(img => img.id === 'profile')?.imageUrl ?? null;

  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Decorative Brand Mark */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-primary/5 -z-10" />
      <div className="absolute -bottom-20 -left-20 w-96 h-96 bg-primary/10 rounded-full blur-[120px] -z-10" />
      
      <div className="container mx-auto px-6 grid lg:grid-cols-12 items-center gap-12">
        <div className="lg:col-span-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <div className="space-y-2">
              <p className="text-xs font-heading font-bold tracking-[0.4em] text-primary">IDENTITY PROFILE</p>
              <h1 className="text-7xl md:text-[10rem] font-heading font-black leading-[0.85] text-foreground tracking-tighter">
                JAY <br />
                <span className="text-primary italic">SHARMA</span>
              </h1>
            </div>
            
            <p className="text-xl md:text-2xl font-light tracking-tight text-muted-foreground max-w-xl border-l-2 border-primary pl-8 py-2">
              Data Analyst — Specializing in high-fidelity predictive modeling and strategic clarity.
            </p>

            <div className="flex gap-4 pt-4">
              <Button size="lg" className="rounded-none h-14 px-10 bg-foreground hover:bg-primary transition-all duration-300 text-background font-heading text-xs tracking-[0.2em] shadow-xl">
                Explore Work
              </Button>
              <Button size="lg" variant="outline" className="rounded-none h-14 px-10 border-foreground/10 hover:bg-foreground/5 transition-all duration-300 font-heading text-xs tracking-[0.2em]">
                Identity
              </Button>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, delay: 0.2 }}
          className="lg:col-span-4 relative aspect-[4/5] w-full luxury-glass p-1 group"
        >
          <div className="absolute -top-10 -left-10 w-full h-full border border-primary/20 -z-10 group-hover:top-0 group-hover:left-0 transition-all duration-700" />
          <div className="relative h-full w-full grayscale group-hover:grayscale-0 transition-all duration-700 overflow-hidden bg-muted">
            {portrait && (
              <Image 
                src={portrait} 
                alt="Jay Sharma Profile" 
                fill 
                priority
                className="object-cover transition-transform duration-1000 group-hover:scale-110"
                data-ai-hint="minimalist high fashion male portrait"
              />
            )}
          </div>
          {/* Subtle Industrial Label */}
          <div className="absolute bottom-6 -right-12 rotate-90 font-heading text-[8px] tracking-[0.5em] text-muted-foreground/50 hidden md:block">
            REF_A72_DATA_ARCHITECT
          </div>
        </motion.div>
      </div>
    </section>
  );
}

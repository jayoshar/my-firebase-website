"use client";

import React, { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import useEmblaCarousel from "embla-carousel-react";
import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Haptics } from "@/lib/haptics";
import { ArrowLeft, ArrowRight, ArrowUpRight, Target, ShieldCheck, Zap } from "lucide-react";
import { PlaceHolderImages } from "@/lib/placeholder-images";

const PROJECTS = [
  {
    id: "01",
    title: "Healthcare Logistics",
    metric: "18% EFFICIENCY GAIN",
    description: "Reduced delivery latency by 18% using Bayesian predictive modeling. We optimized the entire logistics chain through rigorous uncertainty quantification.",
    tech: ["Python", "PyMC3", "SQL"],
    image: PlaceHolderImages.find(img => img.id === 'case-1')?.imageUrl || null,
    icon: Target
  },
  {
    id: "02",
    title: "Luxury Retail Behavior",
    metric: "94% MODEL ACCURACY",
    description: "Mapped consumer behavior patterns for a $2B turnover luxury retailer. Identified high-value segment triggers using advanced classification algorithms.",
    tech: ["SQL", "Tableau", "Pandas"],
    image: PlaceHolderImages.find(img => img.id === 'case-2')?.imageUrl || null,
    icon: ShieldCheck
  },
  {
    id: "03",
    title: "Data Dynamics",
    metric: "DYNAMIC ANALYTICS",
    description: "High-fidelity volatility modeling. A dashboard bridging raw telemetry and strategic awareness for real-time tactical decision support.",
    tech: ["Next.js", "D3.js", "Python"],
    image: PlaceHolderImages.find(img => img.id === 'case-3')?.imageUrl || null,
    icon: Zap
  }
];

export function StrategicOutput() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, duration: 40 });
  const [selectedIndex, setSelectedIndex] = useState(0);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    emblaApi.on("select", onSelect);
    onSelect();
  }, [emblaApi, onSelect]);

  const scrollPrev = useCallback(() => {
    if (emblaApi) {
      emblaApi.scrollPrev();
      Haptics.lightTap();
    }
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    if (emblaApi) {
      emblaApi.scrollNext();
      Haptics.lightTap();
    }
  }, [emblaApi]);

  const scrollTo = useCallback((index: number) => {
    if (emblaApi) {
      emblaApi.scrollTo(index);
      Haptics.lightTap();
    }
  }, [emblaApi]);

  return (
    <section id="analyses" className="py-32 bg-[#050505] relative border-y border-white/[0.03] overflow-hidden">
      <div className="section-container">
        <div className="mb-20 space-y-6">
          <motion.p 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="font-mono text-[10px] text-primary tracking-[0.6em] uppercase"
          >
            STRATEGIC_OUTPUT // CASE_STUDIES
          </motion.p>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
            <div className="overflow-hidden">
              <motion.h2 
                initial={{ y: 100 }}
                whileInView={{ y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
                className="h2-section text-white"
              >
                SELECTED <br /><span className="text-white/10 italic font-light">ANALYSES</span>
              </motion.h2>
            </div>
            {/* Navigation buttons moved below for a seamless integrated look */}
          </div>
        </div>

        <div className="embla overflow-hidden" ref={emblaRef}>
          <div className="embla__container flex">
            {PROJECTS.map((project, idx) => (
              <div key={project.id} className="embla__slide flex-[0_0_100%] min-w-0 px-4">
                <div className="relative h-[600px] w-full rounded-[12px] overflow-hidden border border-white/[0.05] group">
                  {/* Background Image with Scale Parallax */}
                  <div className="absolute inset-0 transition-transform duration-[2000ms] ease-out group-hover:scale-105">
                    {project.image && (
                      <Image 
                        src={project.image} 
                        alt={project.title} 
                        fill 
                        className="object-cover opacity-40 brightness-[0.4]"
                        data-ai-hint="analytical data visualization"
                      />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent opacity-80" />
                  </div>

                  {/* Content Overlay */}
                  <div className="absolute inset-0 p-8 md:p-16 flex flex-col justify-end">
                    <div className="max-w-3xl space-y-10 relative z-10">
                      <div className="flex items-start gap-6">
                        <motion.div 
                          initial={{ scale: 0.8, opacity: 0 }}
                          animate={selectedIndex === idx ? { scale: 1, opacity: 1 } : { scale: 0.8, opacity: 0 }}
                          className="h-16 w-16 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary"
                        >
                          <project.icon className="h-8 w-8" />
                        </motion.div>
                        <div className="space-y-2">
                          <Badge variant="outline" className="border-primary/20 bg-primary/10 text-primary font-mono text-[10px] tracking-[0.2em] px-4 py-1.5 rounded-none uppercase font-black">
                            {project.metric}
                          </Badge>
                          <h3 className="text-4xl md:text-6xl font-black text-white tracking-tighter uppercase leading-[0.9]">
                            {project.title}
                          </h3>
                        </div>
                      </div>

                      <p className="text-white/40 font-light text-lg md:text-2xl leading-relaxed max-w-2xl">
                        {project.description}
                      </p>

                      <div className="flex flex-wrap items-center gap-10">
                        <div className="flex gap-4">
                          {project.tech.map(t => (
                            <span key={t} className="text-[10px] font-mono text-white/20 tracking-[0.3em] uppercase">
                              [{t}]
                            </span>
                          ))}
                        </div>
                        <Button 
                          className="h-14 px-8 bg-primary hover:bg-primary/90 text-white font-bold tracking-[0.1em] uppercase group/btn"
                        >
                          DEPLOY_FRAMEWORK <ArrowUpRight className="ml-2 h-4 w-4 transition-transform group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1" />
                        </Button>
                      </div>
                    </div>
                  </div>

                  {/* Spectrum Glow Corner */}
                  <div className="absolute -top-40 -right-40 w-96 h-96 bg-primary/5 opacity-[0.03] blur-[120px] rounded-full" />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Seamless Navigation merged below */}
        <div className="mt-16 flex flex-col md:flex-row items-center justify-between gap-8 border-t border-white/[0.05] pt-12">
          <div className="flex items-center gap-3">
            {PROJECTS.map((_, idx) => (
              <button
                key={idx}
                onClick={() => scrollTo(idx)}
                className={`h-1.5 transition-all duration-500 rounded-full ${selectedIndex === idx ? 'w-12 bg-primary' : 'w-2 bg-white/10'}`}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>

          <div className="flex items-center gap-4">
            <span className="font-mono text-[10px] text-white/20 tracking-[0.4em] uppercase mr-4">
              {String(selectedIndex + 1).padStart(2, '0')} // {String(PROJECTS.length).padStart(2, '0')}
            </span>
            <Button 
              variant="outline" 
              size="icon" 
              onClick={scrollPrev}
              className="h-14 w-14 rounded-full border-white/10 hover:border-primary/50 transition-all active:scale-95"
              aria-label="Previous analysis"
            >
              <ArrowLeft className="h-5 w-5" />
            </Button>
            <Button 
              variant="outline" 
              size="icon" 
              onClick={scrollNext}
              className="h-14 w-14 rounded-full border-white/10 hover:border-primary/50 transition-all active:scale-95"
              aria-label="Next analysis"
            >
              <ArrowRight className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
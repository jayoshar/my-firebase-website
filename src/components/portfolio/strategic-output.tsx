"use client";

import React, { useState, useEffect, useCallback } from "react";
import { motion } from "framer-motion";
import useEmblaCarousel from "embla-carousel-react";
import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Haptics } from "@/lib/haptics";
import { ArrowLeft, ArrowRight, ArrowUpRight, Target, ShieldCheck, Zap } from "lucide-react";
import { PlaceHolderImages } from "@/lib/placeholder-images";

/**
 * @fileOverview Strategic Output section.
 * Standardized layout: section-padding (80px), section-container (1200px).
 * Optimized for multi-device touch interaction.
 */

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
    <section id="analyses" className="section-padding bg-[#050505] relative border-y border-white/[0.03] overflow-hidden">
      <div className="section-container">
        <motion.div 
          initial={{ opacity: 0, y: 50, filter: "blur(20px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="mb-12 space-y-6 emerging-section"
        >
          <p className="tech-label inline-block px-4 pb-2">
            STRATEGIC_OUTPUT // CASE_STUDIES
          </p>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <h2 className="h2-section">
              <span className="inline-block px-4 pb-2">SELECTED</span> <br />
              <span className="text-spectrum italic font-light inline-block px-4 pb-2">ANALYSES</span>
            </h2>

            <div className="flex items-center gap-4">
              <span className="font-mono text-[10px] text-white/20 tracking-[0.4em] uppercase mr-4 hidden md:inline">
                {String(selectedIndex + 1).padStart(2, '0')} // {String(PROJECTS.length).padStart(2, '0')}
              </span>
              <Button 
                variant="outline" 
                size="icon" 
                onClick={scrollPrev}
                className="h-10 w-10 md:h-12 md:w-12 rounded-full active:scale-95"
                aria-label="Previous analysis"
              >
                <ArrowLeft className="h-4 w-4 md:h-5 md:w-5" />
              </Button>
              <Button 
                variant="outline" 
                size="icon" 
                onClick={scrollNext}
                className="h-10 w-10 md:h-12 md:w-12 rounded-full active:scale-95"
                aria-label="Next analysis"
              >
                <ArrowRight className="h-4 w-4 md:h-5 md:w-5" />
              </Button>
            </div>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.98, filter: "blur(20px)" }}
          whileInView={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ delay: 0.2, duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          className="embla overflow-hidden rounded-[24px] liquid-glass !shadow-none emerging-section" 
          ref={emblaRef}
        >
          <div className="embla__container flex">
            {PROJECTS.map((project) => (
              <div key={project.id} className="embla__slide flex-[0_0_100%] min-w-0">
                <div className="relative h-[450px] md:h-[600px] w-full overflow-hidden group">
                  <div className="absolute inset-0 [transition-duration:2000ms] ease-out group-hover:scale-110">
                    {project.image && (
                      <Image 
                        src={project.image} 
                        alt={project.title} 
                        fill 
                        sizes="(max-width: 1200px) 100vw, 1200px"
                        loading="lazy"
                        className="object-cover opacity-60 brightness-[0.3]"
                        data-ai-hint="analytical data visualization"
                      />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent opacity-90" />
                  </div>

                  <div className="absolute inset-0 p-6 md:p-12 flex flex-col justify-end">
                    <div className="max-w-3xl space-y-4 md:space-y-8 relative z-10">
                      <div className="flex items-start gap-4 md:gap-6">
                        <div className="h-10 w-10 md:h-14 md:w-14 rounded-xl md:rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary flex-shrink-0">
                          <project.icon className="h-5 w-5 md:h-7 md:w-7" />
                        </div>
                        <div className="space-y-1 md:space-y-2">
                          <Badge variant="outline" className="border-primary/20 bg-primary/10 text-primary font-mono text-[8px] md:text-[10px] tracking-[0.2em] px-2 md:px-4 py-1 rounded-none uppercase font-black">
                            {project.metric}
                          </Badge>
                          <h3 className="text-xl md:text-5xl font-black text-white tracking-tighter uppercase leading-[1.2]">
                            {project.title}
                          </h3>
                        </div>
                      </div>

                      <p className="text-white/60 font-light text-[12px] md:text-xl leading-relaxed md:leading-[1.3] max-w-2xl line-clamp-3 md:line-clamp-none">
                        {project.description}
                      </p>

                      <div className="flex flex-col md:flex-row md:items-center gap-4 md:gap-6">
                        <div className="flex flex-wrap gap-2 md:gap-4">
                          {project.tech.map(t => (
                            <span key={t} className="text-[7px] md:text-[10px] font-mono text-white/30 tracking-[0.3em] uppercase inline-block px-2 md:px-4 pb-1">
                              [{t}]
                            </span>
                          ))}
                        </div>
                        <Button 
                          className="h-10 md:h-12 px-6 md:px-8 bg-primary hover:bg-primary/90 text-white font-bold text-[10px] md:text-sm tracking-[0.1em] uppercase group/btn rounded-[12px] shadow-[0_10px_30px_rgba(59,130,246,0.3)] w-full md:w-auto transition-all"
                        >
                          DEPLOY <ArrowUpRight className="ml-2 h-3 w-3 md:h-4 md:w-4 transition-transform group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1" />
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        <div className="mt-8 flex justify-center items-center gap-3">
          {PROJECTS.map((_, idx) => (
            <button
              key={idx}
              onClick={() => scrollTo(idx)}
              className={`h-1 md:h-1.5 transition-all duration-700 rounded-full ${selectedIndex === idx ? 'w-12 bg-primary shadow-[0_0_15px_rgba(59,130,246,0.8)]' : 'w-3 bg-white/10'}`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
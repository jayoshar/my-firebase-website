"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { ArrowRight, Box } from "lucide-react";

const PROJECTS = [
  {
    id: 1,
    title: "HEALTHCARE LOGISTICS",
    outcome: "Reduced delivery latency by 18% using Bayesian predictive modeling.",
    metric: "18% Efficiency Gain",
    image: PlaceHolderImages.find(img => img.id === 'case-1')?.imageUrl ?? null
  },
  {
    id: 2,
    title: "RETAIL SENTIMENT",
    outcome: "Mapped consumer behavior patterns for a $2B turnover luxury retailer.",
    metric: "94% Model Accuracy",
    image: PlaceHolderImages.find(img => img.id === 'case-2')?.imageUrl ?? null
  },
  {
    id: 3,
    title: "FRAUD DETECTION",
    outcome: "Implemented real-time anomaly detection for cross-border fintech transactions.",
    metric: "0.2% False Positive Rate",
    image: PlaceHolderImages.find(img => img.id === 'case-3')?.imageUrl ?? null
  }
];

export function CaseStudies() {
  return (
    <section id="work" className="py-32 relative">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-baseline mb-20 gap-8">
          <div className="space-y-4">
            <div className="flex items-center gap-3 text-primary">
              <Box className="h-4 w-4" />
              <span className="text-[10px] font-heading font-bold tracking-[0.3em]">SELECTED ANALYSES</span>
            </div>
            <h2 className="text-4xl md:text-7xl font-heading font-bold text-foreground tracking-tighter">
              Strategic <span className="text-primary italic">Output</span>
            </h2>
          </div>
          <p className="text-xs font-heading tracking-[0.1em] text-muted-foreground max-w-xs leading-relaxed opacity-60">
            A COLLECTION OF RIGOROUS ANALYTICAL FRAMEWORKS COMMUNICATING TANGIBLE VALUE.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-1 border-t border-foreground/10 bg-foreground/10">
          {PROJECTS.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.15 }}
              className="group relative p-12 bg-background hover:bg-primary/[0.02] transition-all duration-500"
            >
              <div className="relative aspect-[4/3] mb-10 overflow-hidden luxury-glass p-1">
                {project.image ? (
                  <Image 
                    src={project.image} 
                    alt={project.title} 
                    fill 
                    className="object-cover grayscale group-hover:grayscale-0 transition-all duration-700 scale-105 group-hover:scale-100"
                    data-ai-hint="clean sophisticated data visualization"
                  />
                ) : (
                  <div className="w-full h-full bg-muted flex items-center justify-center text-xs font-heading opacity-20">NO_IMG_ASSET</div>
                )}
              </div>
              
              <div className="space-y-6">
                <div className="space-y-2">
                  <div className="text-[8px] font-heading font-bold text-primary/60">PROJECT_00{idx + 1}</div>
                  <h3 className="text-2xl font-heading font-bold">{project.title}</h3>
                </div>
                <p className="text-muted-foreground text-sm leading-relaxed font-light min-h-[4rem]">{project.outcome}</p>
                
                <div className="pt-8 border-t border-foreground/5 flex items-center justify-between">
                  <div className="space-y-1">
                    <p className="text-[8px] font-heading font-bold text-muted-foreground">OUTCOME_METRIC</p>
                    <span className="text-sm font-heading font-black text-primary">{project.metric}</span>
                  </div>
                  <button className="h-10 w-10 luxury-glass flex items-center justify-center group-hover:bg-primary group-hover:text-background transition-all duration-300">
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

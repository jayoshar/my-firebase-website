"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { ArrowRight } from "lucide-react";

const PROJECTS = [
  {
    id: 1,
    title: "HEALTHCARE LOGISTICS",
    outcome: "Reduced delivery latency by 18% using Bayesian predictive modeling.",
    metric: "18% Efficiency Gain",
    image: PlaceHolderImages.find(img => img.id === 'project-sales')?.imageUrl ?? null
  },
  {
    id: 2,
    title: "RETAIL SENTIMENT",
    outcome: "Mapped consumer behavior patterns for a $2B turnover luxury retailer.",
    metric: "94% Model Accuracy",
    image: PlaceHolderImages.find(img => img.id === 'project-retail')?.imageUrl ?? null
  },
  {
    id: 3,
    title: "FRAUD DETECTION",
    outcome: "Implemented real-time anomaly detection for cross-border fintech transactions.",
    metric: "0.2% False Positive Rate",
    image: PlaceHolderImages.find(img => img.id === 'project-churn')?.imageUrl ?? null
  }
];

export function CaseStudies() {
  return (
    <section id="work" className="py-32 bg-white">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-baseline mb-20 gap-8">
          <h2 className="text-4xl md:text-6xl font-heading font-bold text-foreground">
            Selected <span className="text-primary">Work</span>
          </h2>
          <p className="text-sm font-heading tracking-[0.1em] text-muted-foreground max-w-xs">
            03 — FEATURED ANALYSES COMMUNICATING VALUE THROUGH PRECISION.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-0 border-t border-black/5">
          {PROJECTS.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.12 }}
              className="group relative p-10 border-r border-b border-black/5 hover:bg-primary/[0.02] transition-colors"
            >
              <div className="relative aspect-[4/3] mb-8 overflow-hidden bg-muted">
                {project.image && (
                  <Image 
                    src={project.image} 
                    alt={project.title} 
                    fill 
                    className="object-cover grayscale group-hover:grayscale-0 transition-all duration-500 scale-105 group-hover:scale-100"
                    data-ai-hint="clean data visualization"
                  />
                )}
              </div>
              <div className="space-y-4">
                <h3 className="text-lg font-heading font-bold">{project.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed font-light">{project.outcome}</p>
                <div className="pt-4 flex items-center justify-between">
                  <span className="text-xs font-heading font-bold text-primary">{project.metric}</span>
                  <button className="flex items-center gap-2 text-[10px] font-heading font-bold hover:translate-x-1 transition-transform">
                    DEEP DIVE <ArrowRight className="h-3 w-3" />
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

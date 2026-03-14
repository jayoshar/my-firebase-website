"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { ExternalLink, Github, ArrowUpRight } from "lucide-react";

const PROJECTS = [
  {
    id: 1,
    title: "Eco-Stream Analytics",
    desc: "Real-time environmental monitoring platform with interactive data visualization.",
    image: PlaceHolderImages.find(img => img.id === 'project-sales')?.imageUrl || null,
    tech: ["Next.js", "D3.js", "Supabase"]
  },
  {
    id: 2,
    title: "Nova Commerce",
    desc: "High-performance headless e-commerce engine with complex filtering.",
    image: PlaceHolderImages.find(img => img.id === 'project-retail')?.imageUrl || null,
    tech: ["React", "Shopify", "Tailwind"]
  },
  {
    id: 3,
    title: "Zenith Tasker",
    desc: "Collaborative project management tool with offline-first capabilities.",
    image: PlaceHolderImages.find(img => img.id === 'project-churn')?.imageUrl || null,
    tech: ["TypeScript", "PWA", "Firebase"]
  },
  {
    id: 4,
    title: "FinTrack Pro",
    desc: "Personal finance dashboard with predictive spending insights.",
    image: PlaceHolderImages.find(img => img.id === 'project-stock')?.imageUrl || null,
    tech: ["Python", "React", "Postgres"]
  }
];

export function ProjectsGrid() {
  return (
    <section id="projects" className="py-20 scroll-mt-32">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-20">
        <div className="space-y-4 text-center md:text-left">
          <h4 className="text-primary font-bold uppercase tracking-widest text-sm">Portfolio</h4>
          <h2 className="text-4xl md:text-5xl font-bold text-white tracking-tight">Selected Works</h2>
        </div>
        <a href="#" className="inline-flex items-center text-sm font-bold text-white hover:text-primary transition-colors">
          View all projects <ArrowUpRight className="ml-1 h-4 w-4" />
        </a>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {PROJECTS.map((project, idx) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1 }}
            className="group relative rounded-3xl overflow-hidden bg-white/[0.03] border border-white/5"
          >
            <div className="relative aspect-[16/10] overflow-hidden">
              {project.image && (
                <Image 
                  src={project.image} 
                  alt={project.title} 
                  fill 
                  sizes="(max-width: 768px) 100vw, 50vw"
                  loading="lazy"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  data-ai-hint="modern app interface"
                />
              )}
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4 backdrop-blur-sm">
                <a href="#" className="h-12 w-12 rounded-full bg-white text-black flex items-center justify-center hover:bg-primary hover:text-white transition-all">
                  <Github className="h-5 w-5" />
                </a>
                <a href="#" className="h-12 w-12 rounded-full bg-white text-black flex items-center justify-center hover:bg-primary hover:text-white transition-all">
                  <ExternalLink className="h-5 w-5" />
                </a>
              </div>
            </div>
            
            <div className="p-8 space-y-4">
              <div className="flex gap-2">
                {project.tech.map(t => (
                  <span key={t} className="text-[10px] uppercase tracking-widest font-bold text-primary">{t}</span>
                ))}
              </div>
              <h3 className="text-2xl font-bold text-white">{project.title}</h3>
              <p className="text-muted-foreground font-light leading-relaxed">{project.desc}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

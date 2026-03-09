"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { ExternalLink, Github, X, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const PROJECTS = [
  {
    id: 1,
    title: "Prophetic Market Analytics",
    desc: "Predictive engine built with industrial XGBoost architecture for Fortune 500 retail networks.",
    image: PlaceHolderImages.find(img => img.id === 'project-sales')?.imageUrl || null,
    tags: ["XGBoost", "Python", "MLOps"],
    details: "High-precision seasonal modeling processing 10M+ daily transactional nodes with 94.2% delivery accuracy."
  },
  {
    id: 2,
    title: "Behavioral Flux Analysis",
    desc: "End-to-end classification system identifying high-risk churn signals via neural sequence modeling.",
    image: PlaceHolderImages.find(img => img.id === 'project-churn')?.imageUrl || null,
    tags: ["PyTorch", "NLP", "Pandas"],
    details: "Reduced churn by 12% in initial rollout using targeted, data-driven retention pipelines."
  },
  {
    id: 3,
    title: "Quantum Inventory Grid",
    desc: "Real-time streaming dashboard synchronizing warehouse logistics with executive command centers.",
    image: PlaceHolderImages.find(img => img.id === 'project-retail')?.imageUrl || null,
    tags: ["Azure", "Real-time", "Viz"],
    details: "A mission-critical command center built on DAX architecture with <1s latency across global nodes."
  },
  {
    id: 4,
    title: "Sentiment Equilibrium",
    desc: "Linguistic processing tool quantifying global sentiment across news and social vectors for market hedging.",
    image: PlaceHolderImages.find(img => img.id === 'project-stock')?.imageUrl || null,
    tags: ["BERT", "NLP", "Finance"],
    details: "Leveraging custom-trained BERT embeddings to analyze 500+ news sources per second."
  }
];

export function ProjectsGrid() {
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const selectedProject = PROJECTS.find(p => p.id === selectedId);

  return (
    <section id="work" className="py-40 px-6 relative">
      <div className="container mx-auto max-w-6xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-24 gap-12">
          <div className="space-y-6">
            <div className="tech-label opacity-60">Case Studies // Deployment Record</div>
            <h2 className="text-5xl md:text-7xl font-headline font-bold tracking-[-0.05em] luxury-text-gradient">
              SELECTED <br /><span className="text-white/40 italic font-light">WORKS</span>
            </h2>
          </div>
          <Button variant="outline" className="rounded-full h-14 px-10 border-white/10 hover:bg-white/5 tech-label">Archive_01</Button>
        </div>

        <div className="grid md:grid-cols-2 gap-10">
          {PROJECTS.map((project) => (
            <motion.div
              key={project.id}
              layoutId={`card-${project.id}`}
              onClick={() => setSelectedId(project.id)}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="luxury-card overflow-hidden group cursor-pointer relative"
            >
              <div className="relative h-[300px] w-full overflow-hidden">
                {project.image && (
                  <Image 
                    src={project.image} 
                    alt={project.title} 
                    fill 
                    className="object-cover transition-transform duration-1000 group-hover:scale-105" 
                    data-ai-hint="luxury data visualization"
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-90" />
                <div className="absolute inset-0 bg-accent/10 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
              </div>
              
              <div className="p-12 relative">
                <div className="flex flex-wrap gap-4 mb-8">
                  {project.tags.map(tag => (
                    <span key={tag} className="text-[9px] uppercase tracking-[0.25em] font-bold text-accent/80">
                      {tag}
                    </span>
                  ))}
                </div>
                <h3 className="text-3xl font-headline font-bold mb-4 tracking-tight group-hover:text-accent transition-colors duration-500">{project.title}</h3>
                <p className="text-muted-foreground line-clamp-2 text-sm leading-relaxed">{project.desc}</p>
                
                <div className="mt-10 flex items-center text-[10px] uppercase tracking-[0.2em] font-bold text-white/40 group-hover:text-accent transition-all duration-500">
                  Detailed Analysis <ArrowUpRight className="ml-2 h-4 w-4 transform group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selectedId && selectedProject && (
          <div className="fixed inset-0 z-[1000] flex items-center justify-center p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedId(null)}
              className="absolute inset-0 bg-black/95 backdrop-blur-xl"
            />
            <motion.div
              layoutId={`card-${selectedId}`}
              className="relative luxury-card w-full max-w-5xl max-h-[90vh] overflow-y-auto bg-background p-0 shadow-[0_0_100px_rgba(0,0,0,0.5)] border-white/10"
            >
              <button 
                onClick={() => setSelectedId(null)}
                className="absolute top-8 right-8 z-10 p-3 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
              
              <div className="h-[400px] w-full relative">
                 {selectedProject.image && (
                   <Image 
                      src={selectedProject.image} 
                      alt="Project detail" 
                      fill 
                      className="object-cover"
                   />
                 )}
                 <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/40 to-background" />
              </div>

              <div className="p-16">
                <div className="grid lg:grid-cols-3 gap-20">
                  <div className="lg:col-span-2 space-y-12">
                    <div className="space-y-4">
                      <div className="flex flex-wrap gap-3">
                        {selectedProject.tags.map(tag => (
                          <span key={tag} className="text-[10px] uppercase tracking-widest font-bold text-accent bg-accent/5 px-4 py-1 rounded-full border border-accent/10">
                            {tag}
                          </span>
                        ))}
                      </div>
                      <h2 className="text-5xl font-headline font-bold tracking-tight">
                        {selectedProject.title}
                      </h2>
                    </div>
                    
                    <div className="space-y-10">
                      <div>
                        <h4 className="tech-label mb-6 text-accent/60">Executive Summary</h4>
                        <p className="text-muted-foreground leading-relaxed text-lg font-light">
                          {selectedProject.details}
                        </p>
                      </div>
                      <div className="grid sm:grid-cols-2 gap-10">
                        <div className="p-8 luxury-card bg-white/[0.02] space-y-4">
                          <h5 className="text-[10px] uppercase tracking-widest font-bold text-white/50">KPI Alpha</h5>
                          <p className="text-2xl font-bold text-accent">94.2% Precision</p>
                        </div>
                        <div className="p-8 luxury-card bg-white/[0.02] space-y-4">
                          <h5 className="text-[10px] uppercase tracking-widest font-bold text-white/50">KPI Beta</h5>
                          <p className="text-2xl font-bold text-accent">-12% Loss Variance</p>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="space-y-12">
                    <div className="space-y-8">
                      <div className="pb-8 border-b border-white/5">
                        <h4 className="tech-label mb-3">Principal Investigator</h4>
                        <p className="font-bold text-lg">Lead Data Scientist</p>
                      </div>
                      <div className="pb-8 border-b border-white/5">
                        <h4 className="tech-label mb-3">Vertical</h4>
                        <p className="font-bold text-lg">Financial Analytics</p>
                      </div>
                    </div>
                    
                    <div className="flex flex-col gap-4">
                      <Button className="w-full h-14 bg-white text-black hover:bg-accent hover:text-black rounded-full text-[10px] font-bold uppercase tracking-widest transition-all">
                        GitHub Access <Github className="ml-2 h-4 w-4" />
                      </Button>
                      <Button variant="outline" className="w-full h-14 rounded-full border-white/10 tech-label">
                        Live Terminal <ExternalLink className="ml-2 h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
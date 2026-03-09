"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { ExternalLink, Github, X, ArrowUpRight, Plus } from "lucide-react";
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
    <section id="work" className="py-32 px-6 relative">
      <div className="container mx-auto max-w-6xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
          <div className="space-y-4">
            <div className="tech-label text-accent">Deployment Record // Portfolio</div>
            <h2 className="text-5xl md:text-7xl font-headline font-bold tracking-tight luxury-text-gradient">
              FEATURED <br /><span className="text-white/30 font-light italic">PROJECTS</span>
            </h2>
          </div>
          <Button variant="outline" className="rounded-full h-12 px-8 border-white/10 tech-label hover:bg-accent hover:text-black">View All_</Button>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {PROJECTS.map((project) => (
            <motion.div
              key={project.id}
              layoutId={`card-${project.id}`}
              onClick={() => setSelectedId(project.id)}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="luxury-card overflow-hidden group cursor-pointer border-white/5 bg-white/[0.01]"
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                {project.image && (
                  <Image 
                    src={project.image} 
                    alt={project.title} 
                    fill 
                    className="object-cover transition-transform duration-700 group-hover:scale-110 grayscale group-hover:grayscale-0" 
                    data-ai-hint="luxury data visualization"
                  />
                )}
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/10 transition-colors duration-500" />
                
                {/* Expand Icon */}
                <div className="absolute top-6 right-6 h-12 w-12 rounded-full apple-glass border-white/10 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-y-2 group-hover:translate-y-0">
                  <Plus className="h-5 w-5 text-white" />
                </div>
              </div>
              
              <div className="p-10 space-y-6">
                <div className="flex flex-wrap gap-2">
                  {project.tags.map(tag => (
                    <span key={tag} className="px-3 py-1 rounded-full border border-white/10 text-[9px] uppercase tracking-widest font-bold text-white/50 bg-white/[0.02]">
                      {tag}
                    </span>
                  ))}
                </div>
                <div>
                  <h3 className="text-3xl font-headline font-bold mb-3 tracking-tight group-hover:text-accent transition-colors">{project.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed line-clamp-2 font-light">{project.desc}</p>
                </div>
                
                <div className="flex items-center gap-2 tech-label text-[10px] text-accent/60 opacity-0 group-hover:opacity-100 transition-all duration-500">
                  Detailed Transmission <ArrowUpRight className="h-3 w-3" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selectedId && selectedProject && (
          <div className="fixed inset-0 z-[1000] flex items-center justify-center p-6 md:p-12">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedId(null)}
              className="absolute inset-0 bg-black/95 backdrop-blur-2xl"
            />
            <motion.div
              layoutId={`card-${selectedId}`}
              className="relative luxury-card w-full max-w-6xl max-h-[90vh] overflow-y-auto bg-black border-white/10 shadow-3xl"
            >
              <button 
                onClick={() => setSelectedId(null)}
                className="absolute top-8 right-8 z-10 h-12 w-12 rounded-full apple-glass border-white/10 flex items-center justify-center hover:bg-white/10 transition-colors"
              >
                <X className="h-5 w-5 text-white" />
              </button>
              
              <div className="grid lg:grid-cols-2">
                <div className="relative h-[400px] lg:h-full min-h-[500px]">
                   {selectedProject.image && (
                     <Image 
                        src={selectedProject.image} 
                        alt="Project detail" 
                        fill 
                        className="object-cover"
                     />
                   )}
                   <div className="absolute inset-0 bg-gradient-to-r from-black/80 to-transparent lg:hidden" />
                </div>

                <div className="p-12 lg:p-20 space-y-12">
                  <div className="space-y-6">
                    <div className="flex flex-wrap gap-3">
                      {selectedProject.tags.map(tag => (
                        <span key={tag} className="tech-label text-accent/80 border border-accent/20 px-4 py-1.5 rounded-full text-[9px]">
                          {tag}
                        </span>
                      ))}
                    </div>
                    <h2 className="text-5xl md:text-6xl font-headline font-bold tracking-tight">
                      {selectedProject.title}
                    </h2>
                    <p className="text-xl text-muted-foreground font-light leading-relaxed">
                      {selectedProject.details}
                    </p>
                  </div>
                  
                  <div className="grid sm:grid-cols-2 gap-6">
                    <div className="p-8 luxury-card bg-white/[0.02] border-white/5">
                      <h5 className="tech-label text-white/40 mb-2">Operational Precision</h5>
                      <p className="text-3xl font-bold text-accent">94.2%</p>
                    </div>
                    <div className="p-8 luxury-card bg-white/[0.02] border-white/5">
                      <h5 className="tech-label text-white/40 mb-2">Resource Efficiency</h5>
                      <p className="text-3xl font-bold text-accent">+28%</p>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-4">
                    <Button className="flex-1 h-14 bg-white text-black hover:bg-accent transition-all rounded-full font-bold uppercase tracking-widest text-[10px]">
                      Access Repository <Github className="ml-2 h-4 w-4" />
                    </Button>
                    <Button variant="outline" className="flex-1 h-14 border-white/10 rounded-full tech-label hover:bg-white/5">
                      Live Interface <ExternalLink className="ml-2 h-4 w-4" />
                    </Button>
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

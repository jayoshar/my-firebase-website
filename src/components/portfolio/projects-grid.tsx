"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { ExternalLink, Github, X, BarChart2 } from "lucide-react";
import { Button } from "@/components/ui/button";

const PROJECTS = [
  {
    id: 1,
    title: "Sales Forecasting Engine",
    desc: "Predictive model built with XGBoost for a Fortune 500 retailer, achieving 94% accuracy.",
    image: PlaceHolderImages.find(img => img.id === 'project-sales')?.imageUrl || null,
    tags: ["Python", "Machine Learning", "FastAPI"],
    details: "This project involved cleaning over 10M rows of transactional data, performing seasonal decomposition, and implementing an automated retraining pipeline."
  },
  {
    id: 2,
    title: "Customer Churn Analysis",
    desc: "End-to-end classification system to identify high-risk accounts and automated retention flows.",
    image: PlaceHolderImages.find(img => img.id === 'project-churn')?.imageUrl || null,
    tags: ["SQL", "Pandas", "Tableau"],
    details: "Reduced churn by 12% in the first quarter of deployment through targeted interventions driven by cluster analysis."
  },
  {
    id: 3,
    title: "Real-time Retail Dashboard",
    desc: "Interactive inventory visualization tool connecting warehouse sensors to executive dashboards.",
    image: PlaceHolderImages.find(img => img.id === 'project-retail')?.imageUrl || null,
    tags: ["Power BI", "DAX", "Azure"],
    details: "Built a robust DAX-heavy report with real-time streaming data via Power BI REST APIs."
  },
  {
    id: 4,
    title: "Stock Market Sentiment",
    desc: "Sentiment analysis tool tracking Twitter and News APIs to predict short-term price movements.",
    image: PlaceHolderImages.find(img => img.id === 'project-stock')?.imageUrl || null,
    tags: ["NLP", "PyTorch", "NLP"],
    details: "Leveraged BERT embeddings to quantify market sentiment across 500+ daily news sources."
  }
];

export function ProjectsGrid() {
  const [selectedId, setSelectedId] = useState<number | null>(null);

  const selectedProject = PROJECTS.find(p => p.id === selectedId);

  return (
    <section id="work" className="py-24 px-6 relative">
      <div className="container mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <h2 className="text-4xl lg:text-5xl font-headline font-bold mb-4">
              Strategic <span className="text-accent">Case Studies</span>
            </h2>
            <p className="text-muted-foreground max-w-xl">
              A selection of projects where data was converted into measurable business value.
            </p>
          </div>
          <div className="flex gap-4">
             <Button variant="outline" className="glass-card">All Projects</Button>
          </div>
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
              whileHover={{ y: -10 }}
              className="glass-card overflow-hidden group cursor-pointer border-white/5 relative"
            >
              <div className="relative h-64 w-full bg-white/5">
                {project.image && (
                  <Image 
                    src={project.image} 
                    alt={project.title} 
                    fill 
                    className="object-cover transition-transform duration-700 group-hover:scale-110" 
                    data-ai-hint="data analysis project"
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent opacity-80" />
                <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
              
              <div className="p-8 relative">
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map(tag => (
                    <span key={tag} className="text-[10px] uppercase tracking-widest font-bold text-accent border border-accent/30 px-2 py-0.5 rounded">
                      {tag}
                    </span>
                  ))}
                </div>
                <h3 className="text-2xl font-headline font-bold mb-3">{project.title}</h3>
                <p className="text-muted-foreground line-clamp-2">{project.desc}</p>
                
                <div className="mt-6 flex items-center text-primary font-medium group-hover:gap-3 transition-all">
                  View Case Study <BarChart2 className="ml-2 h-4 w-4" />
                </div>
              </div>
              
              <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                <div className="p-2 rounded-full bg-white/10 backdrop-blur-md">
                   <ExternalLink className="h-5 w-5 text-white" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selectedId && selectedProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedId(null)}
              className="absolute inset-0 bg-black/90 backdrop-blur-sm"
            />
            <motion.div
              layoutId={`card-${selectedId}`}
              className="relative glass-card w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-[#0b0f1a] p-0 shadow-2xl"
            >
              <button 
                onClick={() => setSelectedId(null)}
                className="absolute top-6 right-6 z-10 p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
              >
                <X className="h-6 w-6" />
              </button>
              
              <div className="h-80 w-full relative bg-white/5">
                 {selectedProject.image && (
                   <Image 
                      src={selectedProject.image} 
                      alt="Project Detail" 
                      fill 
                      className="object-cover"
                   />
                 )}
                 <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#0b0f1a]" />
              </div>

              <div className="p-10">
                <div className="flex flex-wrap gap-2 mb-6">
                  {selectedProject.tags.map(tag => (
                    <span key={tag} className="text-xs font-bold text-primary border border-primary/30 px-3 py-1 rounded-full">
                      {tag}
                    </span>
                  ))}
                </div>
                <h2 className="text-4xl font-headline font-bold mb-6">
                  {selectedProject.title}
                </h2>
                
                <div className="grid md:grid-cols-3 gap-12">
                  <div className="md:col-span-2 space-y-8">
                    <div>
                      <h4 className="text-lg font-bold text-accent mb-3">Overview</h4>
                      <p className="text-muted-foreground leading-relaxed">
                        {selectedProject.details}
                      </p>
                    </div>
                    <div>
                      <h4 className="text-lg font-bold text-accent mb-3">Key Results</h4>
                      <ul className="space-y-3 text-muted-foreground">
                        <li className="flex items-start gap-2">
                           <div className="h-2 w-2 rounded-full bg-primary mt-2" />
                           Deployed containerized model via Kubernetes for auto-scaling.
                        </li>
                        <li className="flex items-start gap-2">
                           <div className="h-2 w-2 rounded-full bg-primary mt-2" />
                           Implemented SHAP values for model interpretability.
                        </li>
                      </ul>
                    </div>
                  </div>
                  <div className="space-y-8">
                    <div className="p-6 glass-card border-white/5">
                       <h4 className="text-sm font-bold uppercase tracking-wider text-muted-foreground mb-4">Role</h4>
                       <p className="font-medium">Lead Data Scientist</p>
                    </div>
                    <div className="flex flex-col gap-3">
                      <Button className="w-full bg-primary">View GitHub <Github className="ml-2 h-4 w-4" /></Button>
                      <Button variant="outline" className="w-full glass-card">Live Demo <ExternalLink className="ml-2 h-4 w-4" /></Button>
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

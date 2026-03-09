
"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { User, Layers, Database, Code } from "lucide-react";

const TIMELINE = [
  { year: "2020", title: "M.Sc. Data Science", desc: "Specialized in Artificial Intelligence and Big Data Analytics at a top-tier research institution." },
  { year: "2021", title: "Lead Data Analyst", desc: "Orchestrated large-scale predictive modeling for retail behemoths, optimizing efficiency by 40%." },
  { year: "2022", title: "Architecture Design", desc: "Focused on the intersection of data visualization and industrial design aesthetics." },
  { year: "2023", title: "Strategic Consultant", desc: "Assisting global firms in architecting resilient data conduits and AI-driven growth engines." }
];

export function AboutStory() {
  const profileImage = PlaceHolderImages.find(img => img.id === 'profile')?.imageUrl;

  return (
    <section id="about" className="py-40 px-6 relative overflow-hidden bg-[#050505]">
      <div className="container mx-auto max-w-7xl">
        <div className="grid lg:grid-cols-2 gap-24 items-start">
          <div className="space-y-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <div className="tech-label text-accent mb-6 flex items-center gap-2">
                <User className="h-3 w-3" />
                IDENTITY_PROFILE // ALPHA_COORD
              </div>
              <h2 className="text-6xl md:text-8xl font-headline font-bold mb-10 luxury-text-gradient leading-tight">
                THE MIND <br /><span className="text-white/30 italic font-light">BEHIND THE MACHINE</span>
              </h2>
              <div className="space-y-6 text-xl text-muted-foreground font-light leading-relaxed max-w-xl">
                <p>
                  I am a Data Architect and Strategic Designer dedicated to transforming raw computational power into elegant, functional intelligence.
                </p>
                <p>
                  My methodology is rooted in the precision of industrial design—where every byte serves a structural purpose, and every visualization is a high-fidelity interface for decision-making.
                </p>
              </div>
            </motion.div>

            <div className="grid grid-cols-2 gap-8 pt-8">
              <div className="space-y-3">
                <div className="h-px w-12 bg-accent/50" />
                <h4 className="tech-label text-white">Core Philosophy</h4>
                <p className="text-sm text-muted-foreground">Minimalist structures with maximalist insight potential.</p>
              </div>
              <div className="space-y-3">
                <div className="h-px w-12 bg-accent/50" />
                <h4 className="tech-label text-white">Strategic Aim</h4>
                <p className="text-sm text-muted-foreground">Eliminating data entropy through architectural rigor.</p>
              </div>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="luxury-card p-6 relative z-10 bg-white/[0.02] border-white/10 backdrop-blur-2xl">
               <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-black">
                  {profileImage && (
                    <Image 
                      src={profileImage} 
                      alt="Data Architect Profile" 
                      fill 
                      className="object-cover opacity-80 mix-blend-luminosity hover:opacity-100 hover:mix-blend-normal transition-all duration-1000" 
                      data-ai-hint="professional man portrait dark"
                    />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                  
                  {/* Floating Overlay Elements */}
                  <div className="absolute bottom-8 left-8 right-8">
                    <div className="flex items-center justify-between p-6 luxury-card bg-black/60 border-white/5 backdrop-blur-md">
                      <div>
                        <div className="tech-label text-[8px] text-accent/60 mb-1">CURRENT_STATUS</div>
                        <div className="text-sm font-bold tracking-widest text-white uppercase">Ready for Deployment</div>
                      </div>
                      <div className="h-2 w-2 rounded-full bg-accent animate-ping" />
                    </div>
                  </div>
               </div>
            </div>

            {/* Background Structural Orbs */}
            <div className="absolute -top-20 -right-20 w-80 h-80 bg-primary/10 rounded-full blur-[120px]" />
            <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-accent/10 rounded-full blur-[120px]" />
            
            {/* Timeline Vertical */}
            <div className="mt-20 space-y-12 pl-12 relative border-l border-white/5">
                {TIMELINE.map((item, idx) => (
                  <motion.div
                    key={item.year}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.1 }}
                    className="relative"
                  >
                    <div className="absolute -left-[53px] top-1 h-2.5 w-2.5 rounded-full bg-accent shadow-[0_0_10px_#fbbf24] z-10" />
                    <span className="tech-label text-accent mb-2 block">{item.year}</span>
                    <h4 className="text-2xl font-bold text-white mb-2">{item.title}</h4>
                    <p className="text-muted-foreground text-base font-light max-w-md">{item.desc}</p>
                  </motion.div>
                ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

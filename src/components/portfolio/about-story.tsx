"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { User, ShieldCheck, Database, Award } from "lucide-react";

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
              <div className="space-y-4 p-8 luxury-card bg-white/[0.02]">
                <ShieldCheck className="h-6 w-6 text-accent mb-2" />
                <h4 className="tech-label text-white">Core Philosophy</h4>
                <p className="text-sm text-muted-foreground font-light">Minimalist structures with maximalist insight potential.</p>
              </div>
              <div className="space-y-4 p-8 luxury-card bg-white/[0.02]">
                <Award className="h-6 w-6 text-accent mb-2" />
                <h4 className="tech-label text-white">Strategic Aim</h4>
                <p className="text-sm text-muted-foreground font-light">Eliminating data entropy through architectural rigor.</p>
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

            {/* Timeline Overlay */}
            <div className="mt-12 space-y-8 pl-8 relative">
                <div className="absolute left-0 top-0 bottom-0 w-px bg-white/5" />
                {TIMELINE.map((item, idx) => (
                  <motion.div
                    key={item.year}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.1 }}
                    className="relative pl-8"
                  >
                    <div className="absolute left-[-4.5px] top-1.5 h-2 w-2 rounded-full bg-accent shadow-[0_0_8px_#fbbf24] z-10" />
                    <span className="tech-label text-accent mb-1 block">{item.year}</span>
                    <h4 className="text-xl font-bold text-white">{item.title}</h4>
                    <p className="text-muted-foreground text-sm font-light max-w-sm">{item.desc}</p>
                  </motion.div>
                ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

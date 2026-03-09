"use client";

import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { InteractiveCard } from "./interactive-card";

const PROJECTS = [
  {
    title: "Healthcare Logistics",
    metric: "18% EFFICIENCY GAIN",
    description: "Reduced delivery latency by 18% using Bayesian predictive modeling.",
    tech: ["Python", "PyMC3", "SQL"]
  },
  {
    title: "Luxury Retail Behavior",
    metric: "94% MODEL ACCURACY",
    description: "Mapped consumer behavior patterns for a $2B turnover luxury retailer.",
    tech: ["SQL", "Tableau", "Pandas"]
  },
  {
    title: "Data Dynamics",
    metric: "DYNAMIC ANALYTICS",
    description: "High-fidelity volatility modeling. A dashboard bridging raw telemetry and strategic awareness.",
    tech: ["Next.js", "D3.js", "Python"]
  }
];

export function StrategicOutput() {
  return (
    <section id="analyses" className="py-48 bg-[#080808] relative">
      <div className="container mx-auto px-6 max-w-[1200px]">
        <div className="mb-24 space-y-6">
          <p className="font-mono text-[10px] text-primary tracking-[0.5em] uppercase">STRATEGIC OUTPUT</p>
          <h2 className="text-5xl md:text-8xl font-headline font-black tracking-tighter uppercase text-white leading-none">
            SELECTED <br /><span className="text-white/20 italic">ANALYSES</span>
          </h2>
          <p className="text-white/40 max-w-xl text-lg font-light">
            A collection of rigorous analytical frameworks communicating tangible value through data-driven strategic clarity.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-10">
          {PROJECTS.map((project, idx) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.2, duration: 0.8 }}
            >
              <InteractiveCard className="luxury-glass p-12 flex flex-col justify-between min-h-[500px] relative overflow-hidden group">
                <div className="space-y-8 relative z-20">
                  <div className="flex justify-between items-start">
                    <Badge className="bg-primary/10 text-primary border-primary/20 text-[10px] font-mono tracking-widest px-4 py-1.5 rounded-none">
                      {project.metric}
                    </Badge>
                  </div>
                  <h3 className="text-3xl font-headline font-bold text-white leading-tight transition-colors group-hover:text-primary">
                    {project.title}
                  </h3>
                  <p className="text-white/50 font-light text-lg leading-relaxed">
                    {project.description}
                  </p>
                </div>
                
                <div className="flex flex-wrap gap-4 pt-10 border-t border-white/5 relative z-20">
                  {project.tech.map(t => (
                    <span key={t} className="text-[10px] font-mono text-white/30 tracking-widest uppercase">
                      [{t}]
                    </span>
                  ))}
                </div>
              </InteractiveCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

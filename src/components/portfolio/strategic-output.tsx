"use client";

import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";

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
    description: "High-fidelity volatility modeling. This dashboard demonstrates the bridge between raw telemetry and strategic awareness.",
    tech: ["Next.js", "D3.js", "Python"]
  }
];

export function StrategicOutput() {
  return (
    <section id="analyses" className="py-32 bg-[#0c0c0c] border-y border-white/5">
      <div className="container mx-auto px-6 max-w-[1200px]">
        <div className="mb-20 space-y-4">
          <p className="font-mono text-[10px] text-primary tracking-[0.4em] uppercase">Selected Output</p>
          <h2 className="text-5xl md:text-7xl font-poppins font-black tracking-tighter uppercase text-white">
            STRATEGIC <span className="text-white/20 italic">OUTPUT</span>
          </h2>
          <p className="text-white/40 text-sm font-mono tracking-widest max-w-md">
            A COLLECTION OF RIGOROUS ANALYTICAL FRAMEWORKS COMMUNICATING TANGIBLE VALUE.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {PROJECTS.map((project, idx) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="luxury-card p-10 flex flex-col justify-between min-h-[400px]"
            >
              <div className="space-y-6">
                <div className="flex justify-between items-start">
                  <Badge className="bg-primary/10 text-primary border-primary/20 text-[9px] font-mono tracking-widest px-3 py-1 rounded-none">
                    {project.metric}
                  </Badge>
                </div>
                <h3 className="text-2xl font-poppins font-bold text-white leading-tight">
                  {project.title}
                </h3>
                <p className="text-white/50 font-light leading-relaxed">
                  {project.description}
                </p>
              </div>
              
              <div className="flex flex-wrap gap-2 pt-8 border-t border-white/5">
                {project.tech.map(t => (
                  <span key={t} className="text-[9px] font-mono text-white/30 tracking-widest uppercase">
                    [{t}]
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
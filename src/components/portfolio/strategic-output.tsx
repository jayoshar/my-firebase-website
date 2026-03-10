"use client";

import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { InteractiveCard } from "./interactive-card";
import { Haptics } from "@/lib/haptics";
import { ArrowUpRight } from "lucide-react";

const PROJECTS = [
  {
    id: "01",
    title: "Healthcare Logistics",
    metric: "18% EFFICIENCY GAIN",
    description: "Reduced delivery latency by 18% using Bayesian predictive modeling.",
    tech: ["Python", "PyMC3", "SQL"]
  },
  {
    id: "02",
    title: "Luxury Retail Behavior",
    metric: "94% MODEL ACCURACY",
    description: "Mapped consumer behavior patterns for a $2B turnover luxury retailer.",
    tech: ["SQL", "Tableau", "Pandas"]
  },
  {
    id: "03",
    title: "Data Dynamics",
    metric: "DYNAMIC ANALYTICS",
    description: "High-fidelity volatility modeling. A dashboard bridging raw telemetry and strategic awareness.",
    tech: ["Next.js", "D3.js", "Python"]
  }
];

export function StrategicOutput() {
  return (
    <section id="analyses" className="py-32 bg-[#050505] relative border-y border-white/[0.03]">
      <div className="section-container">
        <div className="mb-20 space-y-6">
          <motion.p 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="font-mono text-[10px] text-primary tracking-[0.6em] uppercase"
          >
            STRATEGIC_OUTPUT // TECHNICAL_CASE
          </motion.p>
          <div className="overflow-hidden">
            <motion.h2 
              initial={{ y: 100 }}
              whileInView={{ y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
              className="h2-section text-white"
            >
              SELECTED <br /><span className="text-white/10 italic font-light">ANALYSES</span>
            </motion.h2>
          </div>
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 0.3 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
            className="max-w-xl text-lg font-light leading-relaxed text-white"
          >
            A collection of rigorous analytical frameworks communicating tangible value through data-driven strategic clarity.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {PROJECTS.map((project, idx) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ 
                delay: idx * 0.15, 
                duration: 1, 
                ease: [0.22, 1, 0.36, 1] 
              }}
              onMouseEnter={() => Haptics.lightTap()}
              onTouchStart={() => Haptics.lightTap()}
              className="haptic-hover"
            >
              <InteractiveCard className="liquid-glass p-10 flex flex-col justify-between h-full min-h-[460px] group border-white/[0.03] rounded-[12px] relative overflow-hidden">
                <div className="space-y-8 relative z-20">
                  <div className="flex justify-between items-start">
                    <Badge variant="outline" className="border-primary/20 bg-primary/10 text-primary text-[10px] font-mono tracking-[0.2em] px-4 py-1.5 rounded-none uppercase font-black">
                      {project.metric}
                    </Badge>
                    <span className="text-[10px] font-mono text-white/10 tracking-[0.2em]">NO_{project.id}</span>
                  </div>
                  <h3 className="text-2xl font-black text-white leading-tight transition-colors group-hover:text-primary tracking-tight">
                    {project.title}
                  </h3>
                  <p className="text-white/40 font-light text-sm leading-relaxed">
                    {project.description}
                  </p>
                </div>
                
                <div className="space-y-8 relative z-20">
                  <div className="flex flex-wrap gap-4 pt-8 border-t border-white/[0.05]">
                    {project.tech.map(t => (
                      <span key={t} className="text-[9px] font-mono text-white/20 tracking-[0.3em] uppercase">
                        [{t}]
                      </span>
                    ))}
                  </div>
                  <motion.div 
                    whileHover={{ x: 5 }}
                    className="flex items-center gap-2 text-[10px] font-mono text-primary tracking-[0.4em] font-black uppercase opacity-0 group-hover:opacity-100 transition-all cursor-pointer"
                  >
                    DEPLOY_FRAMEWORK <ArrowUpRight className="h-3 w-3" />
                  </motion.div>
                </div>

                {/* Technical Assembly Spectrum Glow */}
                <div className="absolute -top-10 -right-10 w-40 h-40 bg-spectrum opacity-0 group-hover:opacity-[0.05] blur-[80px] rounded-full transition-opacity duration-700" />
              </InteractiveCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
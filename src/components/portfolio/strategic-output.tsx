"use client";

import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { InteractiveCard } from "./interactive-card";
import { Haptics } from "@/lib/haptics";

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
    <section id="analyses" className="py-32 bg-[#0A0A0A] relative border-y border-white/5">
      <div className="section-container">
        <div className="mb-20 space-y-6">
          <p className="font-mono text-[10px] text-primary tracking-[0.5em] uppercase">STRATEGIC OUTPUT</p>
          <h2 className="h2-section text-white">
            SELECTED <br /><span className="text-white/20 italic">ANALYSES</span>
          </h2>
          <p className="text-white/40 max-w-xl text-lg font-light leading-relaxed">
            A collection of rigorous analytical frameworks communicating tangible value through data-driven strategic clarity.
          </p>
        </div>

        {/* Bulletproof Grid Alignment */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {PROJECTS.map((project, idx) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.8 }}
              onMouseEnter={() => Haptics.lightTap()}
              onTouchStart={() => Haptics.lightTap()}
              className="haptic-hover"
            >
              <InteractiveCard className="luxury-glass p-8 flex flex-col justify-between h-full min-h-[440px] group">
                <div className="space-y-6 relative z-20">
                  <div className="flex justify-between items-start">
                    <Badge variant="outline" className="border-primary/20 bg-primary/5 text-primary text-[10px] font-mono tracking-widest px-4 py-1 rounded-none uppercase">
                      {project.metric}
                    </Badge>
                  </div>
                  <h3 className="text-2xl font-bold text-white leading-tight transition-colors group-hover:text-primary">
                    {project.title}
                  </h3>
                  <p className="text-white/50 font-light text-sm leading-relaxed">
                    {project.description}
                  </p>
                </div>
                
                <div className="flex flex-wrap gap-3 pt-8 border-t border-white/5 relative z-20">
                  {project.tech.map(t => (
                    <span key={t} className="text-[9px] font-mono text-white/30 tracking-[0.2em] uppercase">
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

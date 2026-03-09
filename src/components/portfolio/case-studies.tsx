"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, BarChart3, Database, TrendingUp } from "lucide-react";

const PROJECTS = [
  {
    id: "001",
    title: "Healthcare Logistics",
    metric: "18% Efficiency Gain",
    desc: "Reduced delivery latency by 18% using Bayesian predictive modeling.",
    tech: ["Python", "PyMC3", "SQL"],
    icon: BarChart3
  },
  {
    id: "002",
    title: "Luxury Retail Behavior",
    metric: "94% Model Accuracy",
    desc: "Mapped consumer behavior patterns for a $2B turnover luxury retailer.",
    tech: ["SQL", "Tableau", "Pandas"],
    icon: Database
  },
  {
    id: "003",
    title: "Data Dynamics",
    metric: "Real-time Telemetry",
    desc: "High-fidelity volatility modeling. A dashboard bridging raw telemetry and strategic awareness.",
    tech: ["Next.js", "D3.js", "Python"],
    icon: TrendingUp
  }
];

export function CaseStudies() {
  return (
    <section id="work" className="py-32 relative">
      <div className="container mx-auto px-6 max-w-[1200px]">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
          <div className="space-y-4">
            <p className="font-technical text-primary">Strategic Output</p>
            <h2 className="text-5xl md:text-7xl font-heading font-black tracking-tighter uppercase leading-none">
              Selected <br />Analyses: <span className="text-primary">Tangible Value</span>
            </h2>
          </div>
          <p className="text-muted-foreground text-sm max-w-[300px] leading-relaxed font-light">
            A COLLECTION OF RIGOROUS ANALYTICAL FRAMEWORKS COMMUNICATING CLEAR STRATEGIC VALUE.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {PROJECTS.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="luxury-glass p-8 group hover:border-primary/30"
            >
              <div className="space-y-8">
                <div className="flex justify-between items-start">
                  <div className="h-12 w-12 rounded-lg bg-white/5 flex items-center justify-center text-primary border border-white/5 group-hover:bg-primary group-hover:text-white transition-colors">
                    <project.icon className="h-6 w-6" />
                  </div>
                  <span className="font-technical text-white/20">Project_{project.id}</span>
                </div>

                <div className="space-y-4">
                  <div className="metric-tag w-fit">{project.metric}</div>
                  <h3 className="text-2xl font-heading font-bold">{project.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed font-light">
                    {project.desc}
                  </p>
                </div>

                <div className="pt-8 border-t border-white/5 flex flex-wrap gap-2">
                  {project.tech.map(t => (
                    <span key={t} className="text-[9px] font-mono px-2 py-1 bg-white/5 text-white/40 rounded border border-white/5 uppercase">
                      [{t}]
                    </span>
                  ))}
                </div>

                <button className="flex items-center gap-2 text-[10px] font-technical text-primary opacity-0 group-hover:opacity-100 transition-all translate-y-2 group-hover:translate-y-0">
                  VIEW CASE STUDY <ArrowUpRight className="h-3 w-3" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
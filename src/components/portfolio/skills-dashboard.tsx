"use client";

import { motion } from "framer-motion";
import { Code2, Database, Layout, Globe, Cpu, BarChart2 } from "lucide-react";

const CATEGORIES = [
  {
    name: "Data Manipulation",
    icon: Database,
    techs: ["SQL", "Python (Pandas/NumPy)", "ETL Pipelines", "PostgreSQL"],
    desc: "Structuring complex data architectures for scalability."
  },
  {
    name: "Visualization",
    icon: BarChart2,
    techs: ["Tableau", "PowerBI", "D3.js", "Looker"],
    desc: "Translating raw telemetry into intuitive strategic dashboards."
  },
  {
    name: "Modeling",
    icon: Cpu,
    techs: ["Scikit-Learn", "R", "Bayesian Inference", "Hypothesis Testing"],
    desc: "Applying rigorous statistical frameworks to predict outcomes."
  }
];

export function SkillsDashboard() {
  return (
    <section id="skills" className="py-32 relative bg-white/[0.02] border-y border-white/5">
      <div className="container mx-auto px-6 max-w-[1200px]">
        <div className="max-w-4xl mb-24">
          <p className="font-technical text-primary mb-4">Core Stack</p>
          <h2 className="text-5xl md:text-7xl font-heading font-black tracking-tighter uppercase leading-none">
            The Foundation: <br /><span className="text-primary">Analytical Precision</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {CATEGORIES.map((cat, idx) => (
            <motion.div
              key={cat.name}
              initial={{ opacity: 0, scale: 0.98 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="p-10 luxury-glass hover:bg-white/[0.04] group"
            >
              <div className="space-y-8">
                <div className="flex items-center gap-4">
                  <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                    <cat.icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-xl font-heading font-bold">{cat.name}</h3>
                </div>

                <p className="text-muted-foreground text-sm font-light leading-relaxed">
                  {cat.desc}
                </p>
                
                <div className="flex flex-wrap gap-2 pt-4">
                  {cat.techs.map(tech => (
                    <span key={tech} className="px-3 py-1.5 rounded-md bg-white/5 text-[10px] text-white/60 font-mono border border-white/5 group-hover:border-primary/20 transition-colors">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
"use client";

import { motion } from "framer-motion";
import { Database, Cpu, BarChart2 } from "lucide-react";
import { InteractiveCard } from "./interactive-card";
import { Haptics } from "@/lib/haptics";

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
      <div className="section-container">
        <div className="max-w-4xl mb-24">
          <p className="tech-label">Core Stack</p>
          <h2 className="h2-section">
            <span className="inline-block px-8 pb-4">The Foundation:</span> <br />
            <span className="text-spectrum inline-block px-8 pb-4 italic font-light">Analytical Precision</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {CATEGORIES.map((cat, idx) => (
            <InteractiveCard key={cat.name} className="h-full">
              <motion.div
                initial={{ opacity: 0, scale: 0.98 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="h-full p-10 liquid-glass hover:bg-white/[0.04] group cursor-pointer"
                onClick={() => Haptics.solidClick()}
                onMouseEnter={() => Haptics.lightTap()}
              >
                <div className="space-y-8">
                  <div className="flex items-center gap-4">
                    <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary border border-primary/20">
                      <cat.icon className="h-5 w-5" />
                    </div>
                    <h3 className="text-xl font-bold uppercase tracking-tight text-white">{cat.name}</h3>
                  </div>

                  <p className="text-white/40 text-sm font-light leading-relaxed">
                    {cat.desc}
                  </p>
                  
                  <div className="flex flex-wrap gap-2 pt-4">
                    {cat.techs.map(tech => (
                      <span key={tech} className="px-3 py-1.5 rounded-md bg-white/5 text-[10px] text-white/60 font-mono border border-white/5 group-hover:border-primary/20 transition-colors uppercase tracking-widest">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            </InteractiveCard>
          ))}
        </div>
      </div>
    </section>
  );
}

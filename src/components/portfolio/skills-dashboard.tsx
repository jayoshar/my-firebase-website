"use client";

import { motion } from "framer-motion";
import { Database, Cpu, BarChart2 } from "lucide-react";
import { InteractiveCard } from "./interactive-card";
import { Haptics } from "@/lib/haptics";

/**
 * @fileOverview High-fidelity Skills Dashboard.
 * Standardized layout: section-padding (80px), section-container (1200px), gap-6 (24px).
 */

const CATEGORIES = [
  {
    name: "Data Manipulation",
    icon: Database,
    techs: ["SQL", "Python", "ETL", "Postgres"],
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
    techs: ["Scikit", "R Stats", "Bayesian", "Hypothesis"],
    desc: "Applying rigorous statistical frameworks to predict outcomes."
  }
];

export function SkillsDashboard() {
  return (
    <section id="skills" className="section-padding relative bg-white/[0.02] border-y border-white/5 overflow-hidden">
      <div className="section-container">
        <motion.div 
          initial={{ opacity: 0, y: 50, filter: "blur(15px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-4xl mb-12 will-change-transform"
        >
          <p className="tech-label inline-block px-8 pb-4">Core Stack</p>
          <h2 className="h2-section">
            <span className="inline-block px-8 pb-4">The Foundation:</span> <br />
            <span className="text-spectrum italic font-light inline-block px-8 pb-4">Analytical Precision</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {CATEGORIES.map((cat, idx) => (
            <InteractiveCard key={cat.name} className="h-full">
              <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 30, filter: "blur(20px)" }}
                whileInView={{ opacity: 1, scale: 1, y: 0, filter: "blur(0px)" }}
                viewport={{ once: false, amount: 0.2 }}
                transition={{ delay: idx * 0.1, duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
                className="h-full p-8 liquid-glass hover:bg-white/[0.04] group cursor-pointer will-change-transform"
                onClick={() => Haptics.solidClick()}
                onMouseEnter={() => Haptics.lightTap()}
              >
                <div className="space-y-6">
                  <div className="flex items-center gap-4">
                    <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary border border-primary/20">
                      <cat.icon className="h-5 w-5" />
                    </div>
                    <h3 className="text-xl font-bold uppercase tracking-tight text-white">
                      <span className="inline-block px-4 pb-2">{cat.name}</span>
                    </h3>
                  </div>

                  <p className="text-white/40 text-sm font-light leading-relaxed">
                    <span className="inline-block px-4 pb-2">{cat.desc}</span>
                  </p>
                  
                  <div className="flex flex-wrap gap-2 pt-2">
                    {cat.techs.map(tech => (
                      <span key={tech} className="px-3 py-1 rounded-md bg-white/5 text-[9px] text-white/60 font-mono border border-white/5 group-hover:border-primary/20 transition-colors uppercase tracking-widest inline-block px-4 pb-2">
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
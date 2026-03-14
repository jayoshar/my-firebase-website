"use client";

import { motion } from "framer-motion";

/**
 * @fileOverview Core Stack section with GPU-accelerated materialization and typographic stabilization.
 */

const SKILLS = [
  { category: "Data Manipulation", items: ["SQL", "Pandas", "PySpark", "ETL Pipelines"] },
  { category: "Visualization", items: ["Tableau", "PowerBI", "D3.js", "Looker"] },
  { category: "Modeling", items: ["R", "Python", "Scikit-Learn", "Statistical Modeling"] }
];

export function CoreStack() {
  return (
    <section id="stack" className="py-32 bg-[#080808]">
      <div className="section-container">
        <div className="flex flex-col md:flex-row gap-16 lg:gap-24 items-start">
          <div className="md:w-1/3 space-y-6">
            <p className="font-mono text-[10px] text-primary tracking-[0.4em] uppercase inline-block px-8 pb-4">Core Foundation</p>
            <h2 className="text-4xl font-black tracking-tighter leading-none text-white uppercase">
              <span className="inline-block px-8 pb-4">THE FOUNDATION:</span> <br />
              <span className="text-primary italic inline-block px-8 pb-4">ANALYTICAL PRECISION</span>
            </h2>
          </div>

          <div className="md:w-2/3 grid gap-12 w-full">
            {SKILLS.map((skill, idx) => (
              <motion.div
                key={skill.category}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1, duration: 0.6 }}
                className="group"
              >
                <h4 className="font-mono text-[9px] text-white/30 tracking-[0.3em] uppercase mb-4 group-hover:text-primary transition-colors inline-block px-8 pb-4">
                  {skill.category}
                </h4>
                <div className="flex flex-wrap gap-x-10 gap-y-4">
                  {skill.items.map(item => (
                    <span 
                      key={item}
                      className="text-lg md:text-2xl font-bold text-white/40 hover:text-white transition-colors cursor-default inline-block px-8 pb-4"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

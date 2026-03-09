"use client";

import { motion } from "framer-motion";

const SKILLS = [
  { category: "Core Stack", items: ["Python", "SQL", "Pandas", "NumPy", "R"] },
  { category: "Visualization", items: ["Tableau", "PowerBI", "D3.js", "Matplotlib"] },
  { category: "Strategy", items: ["Statistical Modeling", "Bayesian Inference", "ETL Pipelines", "A/B Testing"] }
];

export function CoreStack() {
  return (
    <section id="stack" className="py-32 bg-[#111111]">
      <div className="container mx-auto px-6 max-w-[1200px]">
        <div className="flex flex-col md:flex-row gap-20 items-start">
          <div className="md:w-1/3 space-y-6">
            <p className="font-mono text-[10px] text-white/30 tracking-[0.4em] uppercase">Core Foundation</p>
            <h2 className="text-4xl font-poppins font-black tracking-tighter leading-none text-white">
              THE FOUNDATION: <br /><span className="text-primary italic">ANALYTICAL PRECISION</span>
            </h2>
          </div>

          <div className="md:w-2/3 grid gap-12 w-full">
            {SKILLS.map((skill, idx) => (
              <motion.div
                key={skill.category}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="group"
              >
                <h4 className="font-mono text-[9px] text-white/20 tracking-[0.3em] uppercase mb-6 group-hover:text-primary transition-colors">
                  {skill.category}
                </h4>
                <div className="flex flex-wrap gap-4">
                  {skill.items.map(item => (
                    <span 
                      key={item}
                      className="text-lg md:text-2xl font-poppins font-bold text-white/40 hover:text-white transition-colors cursor-default"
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
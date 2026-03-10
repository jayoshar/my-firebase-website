"use client";

import { motion } from "framer-motion";

export function IdentityProfile() {
  return (
    <section id="identity" className="py-32 bg-[#050505] relative overflow-hidden border-y border-white/[0.03]">
      <div className="section-container">
        <div className="flex flex-col gap-16">
          <div className="overflow-hidden">
            <motion.div
              initial={{ opacity: 0, y: 100 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
              className="space-y-6"
            >
              <p className="font-mono text-[10px] text-primary tracking-[0.6em] uppercase">
                IDENTITY PROFILE // ARCHIVE_2026
              </p>
              <h2 className="text-6xl md:text-[11rem] font-black tracking-tighter leading-[0.8] max-w-6xl text-white">
                ANALYTICAL <br />
                <span className="text-spectrum italic">PRECISION</span>.
              </h2>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4, duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-4xl"
          >
            <div className="overflow-hidden">
              <motion.p 
                initial={{ y: 50 }}
                whileInView={{ y: 0 }}
                transition={{ duration: 0.8, delay: 0.6 }}
                className="text-2xl md:text-5xl font-light text-white/90 leading-[1.8] tracking-tight"
              >
                Turning{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#6366f1] via-[#8b5cf6] to-[#d946ef] font-medium italic">
                  complexity
                </span>{" "}
                into{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00f2ff] via-[#3B82F6] to-[#00f2ff] font-medium italic">
                  clarity
                </span>{" "}
                through rigorous statistical modeling and editorial precision.
              </motion.p>
            </div>
          </motion.div>
        </div>
      </div>

      <motion.div 
        initial={{ opacity: 0, x: 100 }}
        whileInView={{ opacity: 0.015, x: 0 }}
        transition={{ duration: 2.5, ease: "easeOut" }}
        className="absolute -right-20 top-1/2 -translate-y-1/2 text-[24rem] font-black text-white select-none pointer-events-none"
      >
        STRAT
      </motion.div>
    </section>
  );
}

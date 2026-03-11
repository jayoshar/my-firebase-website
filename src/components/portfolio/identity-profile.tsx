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
              <p className="tech-label text-primary">
                IDENTITY PROFILE // ARCHIVE_2026
              </p>
              <h2 className="text-[3rem] font-black uppercase text-white leading-[1.2]">
                <span className="inline-block px-8 pb-4">ANALYTICAL</span> <br />
                <span className="text-spectrum italic font-medium tracking-normal inline-block px-8 pb-4">PRECISION</span>.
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
                className="text-2xl md:text-5xl font-light text-white/90 leading-[1.2] tracking-tight"
              >
                Turning{" "}
                <span className="text-spectrum font-medium italic inline-block px-8 pb-4">
                  complexity
                </span>{" "}
                into{" "}
                <span className="text-spectrum font-medium italic inline-block px-8 pb-4">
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
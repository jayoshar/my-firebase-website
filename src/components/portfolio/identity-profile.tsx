"use client";

import { motion } from "framer-motion";

export function IdentityProfile() {
  return (
    <section id="identity" className="py-48 bg-[#050505] relative overflow-hidden border-y border-white/5">
      <div className="container mx-auto px-6 max-w-[1200px]">
        <div className="flex flex-col gap-16">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-6"
          >
            <p className="font-mono text-[10px] text-primary tracking-[0.5em] uppercase">
              IDENTITY PROFILE // 2026
            </p>
            <h2 className="text-6xl md:text-[11rem] font-headline font-black tracking-tighter leading-[0.8] max-w-6xl text-white">
              ANALYTICAL <br />
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary via-white to-primary italic">PRECISION</span>.
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-4xl"
          >
            <p className="text-2xl md:text-5xl font-light text-white leading-[1.1] tracking-tight">
              Turning <span className="text-white font-medium italic underline decoration-primary/50 underline-offset-[12px]">complexity</span> into 
              <span className="text-primary font-medium italic underline decoration-white/50 underline-offset-[12px] ml-3">clarity</span> through 
              rigorous statistical modeling and editorial precision.
            </p>
          </motion.div>
        </div>
      </div>

      {/* Background Decorative Element */}
      <div className="absolute -right-20 top-1/2 -translate-y-1/2 text-[20rem] font-black text-white/[0.02] select-none pointer-events-none font-headline">
        STRAT
      </div>
    </section>
  );
}

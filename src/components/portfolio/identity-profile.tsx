"use client";

import { motion } from "framer-motion";

export function IdentityProfile() {
  return (
    <section id="identity" className="py-32 bg-[#111111] relative overflow-hidden">
      <div className="container mx-auto px-6 max-w-[1200px]">
        <div className="flex flex-col gap-12">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-4"
          >
            <p className="font-mono text-[10px] text-white/30 tracking-[0.4em] uppercase">
              IDENTITY PROFILE // 2026
            </p>
            <h2 className="text-4xl md:text-7xl font-poppins font-black tracking-tighter leading-[0.9] max-w-4xl text-white">
              TURNING <span className="text-white/20 italic">COMPLEXITY</span> <br />
              INTO <span className="text-primary italic">CLARITY</span>.
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="max-w-2xl"
          >
            <p className="text-lg md:text-2xl font-light text-white/50 leading-relaxed tracking-tight">
              Through rigorous <span className="text-white">statistical modeling</span> and 
              <span className="text-white"> editorial precision</span>, I bridge the gap between raw data 
              telemetry and strategic organizational awareness.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
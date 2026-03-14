"use client";

import { motion } from "framer-motion";

/**
 * @fileOverview Identity Profile section with high-fidelity typographic stabilization.
 * Standardized spacing: section-padding (80px), section-container (1200px).
 */

export function IdentityProfile() {
  return (
    <section id="identity" className="section-padding bg-[#050505] relative overflow-hidden border-y border-white/[0.03]">
      <div className="section-container">
        <div className="flex flex-col gap-12">
          <motion.div
            initial={{ opacity: 0, y: 50, filter: "blur(20px)" }}
            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            viewport={{ once: false, amount: 0.3 }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-6"
          >
            <p className="tech-label inline-block px-8 pb-4">
              IDENTITY PROFILE // ARCHIVE_2026
            </p>
            <h2 className="h2-section">
              <span className="inline-block px-8 pb-4">ANALYTICAL</span> <br />
              <span className="text-spectrum italic font-light inline-block px-8 pb-4">PRECISION</span>
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.98, y: 30, filter: "blur(10px)" }}
            whileInView={{ opacity: 1, scale: 1, y: 0, filter: "blur(0px)" }}
            viewport={{ once: false, amount: 0.3 }}
            transition={{ delay: 0.2, duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-4xl"
          >
            <p className="text-2xl md:text-5xl font-light text-white/90 leading-[1.2] tracking-tight">
              <span className="inline-block px-2 pb-4">Turning</span>{" "}
              <span className="text-spectrum italic font-light px-2 pb-4">
                complexity
              </span>{" "}
              <span className="inline-block px-2 pb-4">into</span>{" "}
              <span className="text-spectrum italic font-light px-2 pb-4">
                clarity
              </span>{" "}
              <span className="inline-block px-2 pb-4">through rigorous statistical modeling and editorial precision.</span>
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
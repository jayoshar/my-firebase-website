"use client";

import { motion } from "framer-motion";
import { Gamepad2, Camera, Palette, Cpu } from "lucide-react";
import { Haptics } from "@/lib/haptics";

const HOBBIES = [
  {
    title: "Strategic Systems",
    subtitle: "High-Complexity Gaming",
    description: "Analyzing move-trees in competitive chess and grand strategy titles.",
    icon: Gamepad2,
    tag: "LOGIC_CORE"
  },
  {
    title: "Aerial Recon",
    subtitle: "Drone Cinematography",
    description: "Capturing high-altitude perspectives using advanced telemetry.",
    icon: Camera,
    tag: "VISUAL_INTEL"
  },
  {
    title: "Generative synthesis",
    subtitle: "Creative Coding",
    description: "Engineering digital art through procedural algorithms and shaders.",
    icon: Palette,
    tag: "ALGO_ART"
  },
  {
    title: "Hardware Arch",
    subtitle: "PC Engineering",
    description: "Optimizing thermal dynamics in high-performance computing clusters.",
    icon: Cpu,
    tag: "SYSTEM_BUILD"
  }
];

export function HobbiesSection() {
  return (
    <section id="hobbies" className="section-padding relative overflow-hidden bg-black border-y border-white/[0.03]">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(59,130,246,0.03)_0%,transparent_70%)] pointer-events-none" />
      
      <div className="section-container relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 50, filter: "blur(20px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-4xl mb-12 space-y-6"
        >
          <p className="tech-label inline-block px-8 pb-4">
            TACTICAL_SUBSYSTEMS // OFF_DUTY
          </p>
          <h2 className="h2-section">
            <span className="inline-block px-8 pb-4">PERSONAL</span> <br /><span className="text-spectrum italic font-light inline-block px-8 pb-4">RECONNAISSANCE</span>
          </h2>
          <p className="text-white/40 max-w-xl text-lg font-light leading-[1.2] inline-block px-8 pb-4">
            When not engaged in analytical rigor, I optimize various personal subsystems to maintain peak cognitive performance.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {HOBBIES.map((hobby, idx) => (
            <motion.div
              key={hobby.title}
              initial={{ opacity: 0, scale: 0.8, y: 30, filter: "blur(20px)" }}
              whileInView={{ opacity: 1, scale: 1, y: 0, filter: "blur(0px)" }}
              viewport={{ once: false, amount: 0.2 }}
              transition={{ delay: idx * 0.1, duration: 1, ease: [0.22, 1, 0.36, 1] }}
              onMouseEnter={() => Haptics.lightTap()}
              onClick={() => Haptics.solidClick()}
              className="liquid-glass p-8 group hover:border-primary/40 cursor-default"
            >
              <div className="space-y-6">
                <div className="flex justify-between items-start">
                  <div className="h-10 w-10 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary group-hover:scale-110 transition-transform duration-500">
                    <hobby.icon className="h-5 w-5" />
                  </div>
                  <span className="font-mono text-[9px] text-white/20 tracking-widest uppercase">
                    [{hobby.tag}]
                  </span>
                </div>

                <div className="space-y-2">
                  <h3 className="text-lg font-black text-white tracking-tighter uppercase group-hover:text-primary transition-colors">
                    {hobby.title}
                  </h3>
                  <p className="font-mono text-[9px] text-primary/60 tracking-widest uppercase">
                    {hobby.subtitle}
                  </p>
                  <p className="text-white/40 text-sm font-light leading-relaxed">
                    {hobby.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-white/[0.05] flex items-center gap-2">
                  <div className="h-1 w-1 rounded-full bg-primary" />
                  <span className="font-mono text-[8px] text-white/20 tracking-widest uppercase">ACTIVE_ENGAGEMENT</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

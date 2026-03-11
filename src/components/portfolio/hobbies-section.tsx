"use client";

import { motion } from "framer-motion";
import { Gamepad2, Camera, Palette, Cpu } from "lucide-react";
import { Haptics } from "@/lib/haptics";

const HOBBIES = [
  {
    title: "Strategic Systems",
    subtitle: "High-Complexity Gaming",
    description: "Analyzing move-trees in competitive chess and grand strategy titles to refine tactical decision-making under pressure.",
    icon: Gamepad2,
    tag: "LOGIC_CORE"
  },
  {
    title: "Aerial Recon",
    subtitle: "Drone Cinematography",
    description: "Capturing high-altitude perspectives and geometric landscapes using advanced telemetry and stabilized optics.",
    icon: Camera,
    tag: "VISUAL_INTEL"
  },
  {
    title: "Generative Synthesis",
    subtitle: "Creative Coding",
    description: "Engineering digital art through procedural algorithms and GLSL shaders to explore the intersection of math and aesthetics.",
    icon: Palette,
    tag: "ALGO_ART"
  },
  {
    title: "Hardware Arch",
    subtitle: "PC Engineering",
    description: "Optimizing thermal dynamics and bus-speeds in custom high-performance computing clusters.",
    icon: Cpu,
    tag: "SYSTEM_BUILD"
  }
];

export function HobbiesSection() {
  return (
    <section id="hobbies" className="py-32 relative overflow-hidden bg-black border-y border-white/[0.03]">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(59,130,246,0.03)_0%,transparent_70%)] pointer-events-none" />
      
      <div className="section-container relative z-10">
        <div className="max-w-4xl mb-24 space-y-6">
          <motion.p 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="font-mono text-[10px] text-primary tracking-[0.6em] uppercase"
          >
            TACTICAL_SUBSYSTEMS // OFF_DUTY
          </motion.p>
          <div className="overflow-hidden">
            <motion.h2 
              initial={{ y: 100 }}
              whileInView={{ y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
              className="text-[2rem] font-black uppercase text-white leading-[1.2]"
            >
              <span className="inline-block px-8 pb-4">PERSONAL</span> <br /><span className="text-spectrum italic font-light inline-block px-8 pb-4">RECONNAISSANCE</span>
            </motion.h2>
          </div>
          <p className="text-white/40 max-w-xl text-lg font-light leading-[1.2]">
            When not engaged in analytical rigor, I optimize various personal subsystems to maintain peak cognitive performance.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {HOBBIES.map((hobby, idx) => (
            <motion.div
              key={hobby.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.6 }}
              onMouseEnter={() => Haptics.lightTap()}
              onClick={() => Haptics.solidClick()}
              className="liquid-glass p-8 group hover:border-primary/40 cursor-default"
            >
              <div className="space-y-8">
                <div className="flex justify-between items-start">
                  <div className="h-12 w-12 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary group-hover:scale-110 transition-transform duration-500">
                    <hobby.icon className="h-6 w-6" />
                  </div>
                  <span className="font-mono text-[9px] text-white/20 tracking-widest uppercase">
                    [{hobby.tag}]
                  </span>
                </div>

                <div className="space-y-3">
                  <h3 className="text-xl font-black text-white tracking-tighter uppercase group-hover:text-primary transition-colors">
                    {hobby.title}
                  </h3>
                  <p className="font-mono text-[10px] text-primary/60 tracking-widest uppercase">
                    {hobby.subtitle}
                  </p>
                  <p className="text-white/40 text-sm font-light leading-relaxed">
                    {hobby.description}
                  </p>
                </div>

                <div className="pt-6 border-t border-white/[0.05] flex items-center gap-2">
                  <div className="h-1 w-1 rounded-full bg-primary" />
                  <span className="font-mono text-[8px] text-white/20 tracking-widest uppercase">ACTIVE_ENGAGEMENT</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <div className="absolute -bottom-20 -right-20 w-96 h-96 bg-primary/5 opacity-[0.03] blur-[120px] rounded-full" />
    </section>
  );
}
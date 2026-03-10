"use client";

import { motion } from "framer-motion";
import { Cpu, Zap, Shield, Target, Gauge } from "lucide-react";

const SYSTEM_NODES = [
  { id: "avionics", label: "AVIONICS_SUITE", icon: Cpu, pos: { top: "15%", left: "45%" }, desc: "Centralized processing unit handling 4.2TB/s of sensor fusion data." },
  { id: "propulsion", label: "THERMAL_ENGINE", icon: Zap, pos: { top: "75%", left: "50%" }, desc: "Vector-thrust capability with 98.4% efficiency rating in sub-zero environments." },
  { id: "stealth", label: "RADAR_ABS_COAT", icon: Shield, pos: { top: "40%", left: "20%" }, desc: "Nanoscale composite layering for multi-spectral signal suppression." },
  { id: "targeting", label: "OPTIC_TARGETING", icon: Target, pos: { top: "30%", left: "75%" }, desc: "High-fidelity LIDAR arrays for 360-degree environmental awareness." },
  { id: "telemetry", label: "PRECISION_GAUGE", icon: Gauge, pos: { top: "60%", left: "80%" }, desc: "Real-time structural integrity monitoring via fiber-optic sensors." },
];

export function AircraftDesegmentation() {
  return (
    <section id="engineering" className="py-32 px-6 relative overflow-hidden bg-black">
      <div className="section-container">
        <div className="mb-24 space-y-6 text-center lg:text-left">
          <div className="tech-label opacity-40 text-white/40 font-mono text-[10px]">Industrial Visualization // Object_X_01</div>
          <h2 className="text-5xl md:text-8xl font-headline font-bold tracking-[-0.05em] luxury-text-gradient text-white">
            TECHNICAL <br /><span className="text-primary italic font-light">DESEGMENTATION</span>
          </h2>
          <p className="text-white/40 max-w-2xl text-lg font-light leading-relaxed">
            Exploded view of the strategic architecture. Every component is optimized for maximum operational fidelity and structural resilience.
          </p>
        </div>

        <div className="relative aspect-square lg:aspect-[16/9] w-full border border-white/[0.05] bg-white/[0.01] overflow-hidden flex items-center justify-center p-8 rounded-[12px]">
          {/* Scanning Line */}
          <motion.div
            animate={{ top: ["0%", "100%", "0%"] }}
            transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
            className="absolute left-0 right-0 h-px bg-primary/30 z-20 shadow-[0_0_15px_rgba(255,100,0,0.5)]"
          />

          {/* Technical Diagram Container */}
          <div className="relative w-full h-full max-w-4xl perspective-3d">
            <motion.div 
              className="relative w-full h-full transform-style-3d"
              initial={{ rotateY: -10, rotateX: 5 }}
              animate={{ rotateY: 10, rotateX: -5 }}
              transition={{ duration: 10, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" }}
            >
              {/* Fighter Jet SVG (Simplified Silhouette) */}
              <motion.svg
                viewBox="0 0 100 100"
                className="w-full h-full fill-none stroke-[0.3]"
                initial={{ pathLength: 0, opacity: 0.1 }}
                whileInView={{ pathLength: 1, opacity: 0.35 }}
                transition={{ duration: 3, ease: "easeInOut" }}
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="jet-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity="0.8" />
                    <stop offset="50%" stopColor="white" stopOpacity="0.4" />
                    <stop offset="100%" stopColor="hsl(var(--primary))" stopOpacity="0.8" />
                  </linearGradient>
                </defs>
                <path d="M50 10 L60 40 L90 60 L85 85 L50 80 L15 85 L10 60 L40 40 Z" stroke="url(#jet-gradient)" />
                <path d="M40 40 L10 60 L15 70 M60 40 L90 60 L85 70" stroke="url(#jet-gradient)" />
                <path d="M40 80 L35 90 L50 85 L65 90 L60 80" stroke="url(#jet-gradient)" />
                <path d="M0 50 L100 50 M50 0 L50 100" stroke="white" strokeWidth="0.05" strokeDasharray="1 1" opacity="0.2" />
              </motion.svg>

              {/* Exploded System Nodes */}
              {SYSTEM_NODES.map((node, idx) => (
                <motion.div
                  key={node.id}
                  initial={{ opacity: 0, scale: 0.8, translateZ: -50 }}
                  whileInView={{ opacity: 1, scale: 1, translateZ: 50 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.2 }}
                  style={{ top: node.pos.top, left: node.pos.left }}
                  className="absolute group z-30"
                >
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 border-primary/20 border-dashed border rounded-full pointer-events-none group-hover:scale-110 transition-transform duration-700" />
                  
                  <div className="relative flex items-center">
                    <div className="h-10 w-10 rounded-lg bg-black border border-primary/30 flex items-center justify-center text-primary shadow-xl group-hover:bg-primary group-hover:text-black transition-all duration-500 cursor-crosshair">
                      <node.icon className="h-5 w-5" />
                    </div>
                    
                    <div className="ml-4 opacity-0 group-hover:opacity-100 transition-all duration-500 translate-x-4 group-hover:translate-x-0 w-64 bg-black/90 backdrop-blur-xl border border-white/10 p-4 rounded-xl shadow-2xl">
                      <div className="font-heading text-[10px] text-primary mb-2">{node.label}</div>
                      <p className="text-[11px] text-white/60 leading-relaxed">{node.desc}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Background Technical Text */}
          <div className="absolute top-10 right-10 font-mono text-[8px] opacity-20 space-y-1 text-right text-white">
            <p>REF_ID: AERO_STRAT_01</p>
            <p>LOC_DATA: 40.7128_N_74.0060_W</p>
            <p>SYNC_STATE: VERIFIED</p>
          </div>
        </div>
      </div>
    </section>
  );
}
"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Aircraft3D } from "./aircraft-3d";
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle, 
  DialogDescription 
} from "@/components/ui/dialog";
import { Haptics } from "@/lib/haptics";
import { Badge } from "@/components/ui/badge";
import { Database, Code2, LineChart, BrainCircuit, Activity, Cpu } from "lucide-react";

const SKILL_BADGES = [
  { 
    name: "Python", 
    angleOffset: 0, 
    icon: Code2,
    description: "Advanced data processing, automation, and statistical modeling using Scikit-learn, Pandas, and NumPy.",
    details: ["Machine Learning Pipelines", "Automated Reporting", "Scripting & Tooling"]
  },
  { 
    name: "SQL", 
    angleOffset: 60, 
    icon: Database,
    description: "Complex query optimization, relational database design, and large-scale data extraction from distributed systems.",
    details: ["BigQuery & Snowflake", "Window Functions", "Schema Architecture"]
  },
  { 
    name: "Bayesian Models", 
    angleOffset: 120, 
    icon: BrainCircuit,
    description: "Probabilistic programming for predictive analytics, uncertainty quantification, and risk assessment.",
    details: ["PyMC3 / Stan", "A/B Testing Rigor", "Markov Chain Monte Carlo"]
  },
  { 
    name: "Tableau", 
    angleOffset: 180, 
    icon: LineChart,
    description: "High-fidelity interactive dashboards and strategic visual storytelling for executive decision-making.",
    details: ["LOD Expressions", "Interactive Mapping", "Performance Tuning"]
  },
  { 
    name: "Data Dynamics", 
    angleOffset: 240, 
    icon: Activity,
    description: "Real-time telemetry processing and high-velocity streaming data analysis for tactical awareness.",
    details: ["Stream Processing", "Event-Driven Logic", "Low-Latency Viz"]
  },
  { 
    name: "R Stats", 
    angleOffset: 300, 
    icon: Cpu,
    description: "Rigorous statistical computing, hypothesis testing, and academic-grade data research and modeling.",
    details: ["Tidyverse Ecosystem", "Regression Analysis", "Data Mining"]
  },
];

export function AircraftDesegmentation() {
  const [mounted, setMounted] = useState(false);
  const [selectedSkill, setSelectedSkill] = useState<typeof SKILL_BADGES[0] | null>(null);
  const badgeRefs = useRef<(HTMLDivElement | null)[]>([]);
  const requestRef = useRef<number>(null);
  const sectionRef = useRef<HTMLDivElement>(null);
  
  // Set once: false to trigger entry effects every time
  const isInView = useInView(sectionRef, { once: false, amount: 0.4 });
  
  const globalRotationRef = useRef<number>(0);
  const rollStartTimeRef = useRef<number>(0);
  const rollDurationRef = useRef<number>(950);
  const rollMultiplierRef = useRef<number>(22);
  const currentExtraVelocityRef = useRef<number>(0);

  useEffect(() => {
    setMounted(true);

    if (isInView) {
      // Trigger a "Sonic Entry" barrel roll every time it comes into view
      window.dispatchEvent(new CustomEvent('aircraft-roll', { 
        detail: { duration: 1500, multiplier: 32 } 
      }));
    }

    const handleAircraftRoll = (e: any) => {
      rollStartTimeRef.current = performance.now();
      rollDurationRef.current = e.detail?.duration || 950;
      rollMultiplierRef.current = e.detail?.multiplier || 22;
    };

    window.addEventListener('aircraft-roll', handleAircraftRoll);

    const animate = () => {
      const now = performance.now();
      const elapsed = now - rollStartTimeRef.current;
      let targetExtraVelocity = 0;
      
      if (elapsed < rollDurationRef.current) {
        const p = elapsed / rollDurationRef.current;
        // Quintic ease for the velocity multiplier
        targetExtraVelocity = Math.sin(p * Math.PI) * rollMultiplierRef.current;
      }

      const lerpFactor = targetExtraVelocity > currentExtraVelocityRef.current ? 0.15 : 0.04;
      currentExtraVelocityRef.current += (targetExtraVelocity - currentExtraVelocityRef.current) * lerpFactor;

      const currentTotalVelocity = 1 + currentExtraVelocityRef.current;
      const BASE_SPEED = 0.0022;
      globalRotationRef.current += BASE_SPEED * currentTotalVelocity;

      badgeRefs.current.forEach((badge, index) => {
        if (!badge) return;
        const skill = SKILL_BADGES[index];
        if (!skill) return;

        const angle = globalRotationRef.current + (skill.angleOffset * Math.PI) / 180;
        const distanceX = 380;
        const distanceY = 160;
        
        const x = Math.cos(angle) * distanceX;
        const y = Math.sin(angle) * distanceY;
        const z = Math.sin(angle); 

        const screenScale = window.innerWidth < 768 ? 0.45 : 1;
        const finalX = x * screenScale;
        const finalY = y * screenScale;

        const scale = 1 + (z * 0.22); 
        const opacity = z > 0 ? 1 : 0.12; 
        const zIndex = z > 0 ? 30 : 1; 

        badge.style.transform = `translate3d(${finalX}px, ${finalY}px, 0) scale(${scale})`;
        badge.style.opacity = opacity.toString();
        badge.style.zIndex = zIndex.toString();
      });

      requestRef.current = requestAnimationFrame(animate);
    };

    requestRef.current = requestAnimationFrame(animate);

    return () => {
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
      window.removeEventListener('aircraft-roll', handleAircraftRoll);
    };
  }, [isInView]);

  const handleSkillClick = (skill: typeof SKILL_BADGES[0]) => {
    Haptics.solidClick();
    setSelectedSkill(skill);
  };

  return (
    <section id="engineering" ref={sectionRef} className="py-32 px-6 relative overflow-hidden bg-black border-y border-white/5">
      <div className="section-container">
        <div className="mb-24 space-y-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false }}
            className="tech-label"
          >
            Stealth Analytics // Technical_Desegmentation
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: false }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="h2-section text-center"
          >
            <span className="inline-block px-8 pb-4">STEALTH</span> <br /><span className="text-spectrum italic font-light inline-block px-8 pb-4">ANALYTICS</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: false }}
            transition={{ delay: 0.3 }}
            className="text-white/40 max-w-2xl mx-auto text-lg font-light leading-relaxed text-center"
          >
            Technical competencies orbit the F-22 Raptor core in a synchronized gravitational data field. Trigger overdrive with a triple-tap for super-sonic performance.
          </motion.p>
        </div>

        {/* 3D Container with Sophisticated Materialization Effect triggered every view */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.8, filter: "blur(20px)" }}
          whileInView={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ 
            duration: 1.5, 
            ease: [0.22, 1, 0.36, 1],
            filter: { duration: 2 } 
          }}
          className="relative aspect-square lg:aspect-[16/9] w-full liquid-glass overflow-hidden flex items-center justify-center p-8 rounded-[24px]"
        >
          {/* Internal Radar Grid Overlay */}
          <div className="absolute inset-0 z-[5] pointer-events-none opacity-10">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(0,242,255,0.15)_0%,transparent_70%)]" />
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:20px_20px]" />
          </div>

          <div className="absolute inset-0 z-10">
            <Aircraft3D />
          </div>

          <div className="absolute inset-0 z-20 pointer-events-none flex items-center justify-center">
            {mounted && SKILL_BADGES.map((skill, index) => (
              <div
                key={skill.name}
                ref={el => { badgeRefs.current[index] = el; }}
                className="absolute pointer-events-auto cursor-pointer"
                onClick={() => handleSkillClick(skill)}
                onMouseEnter={() => Haptics.lightTap()}
                style={{
                  willChange: 'transform, opacity',
                  zIndex: 1,
                  transition: 'opacity 0.4s ease'
                }}
              >
                <div className="liquid-glass px-6 py-2.5 rounded-full border border-primary/20 whitespace-nowrap shadow-2xl backdrop-blur-[12px] hover:border-primary/60 transition-colors group">
                  <span className="font-mono text-[10px] font-bold text-white tracking-[0.3em] uppercase group-hover:text-primary transition-colors">
                    {skill.name}
                  </span>
                </div>
              </div>
            ))}
          </div>

          <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff02_1px,transparent_1px),linear-gradient(to_bottom,#ffffff02_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none opacity-20" />
        </motion.div>
      </div>

      <Dialog open={!!selectedSkill} onOpenChange={() => setSelectedSkill(null)}>
        <DialogContent className="liquid-glass border-primary/20 bg-[#050505]/95 backdrop-blur-[60px] text-white max-w-md rounded-[24px]">
          <DialogHeader>
            <div className="flex items-center gap-4 mb-4">
              <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary border border-primary/20">
                {selectedSkill && <selectedSkill.icon className="h-6 w-6" />}
              </div>
              <div>
                <DialogTitle className="text-2xl font-black tracking-tighter uppercase text-white">
                  {selectedSkill?.name}
                </DialogTitle>
                <Badge variant="outline" className="border-primary/20 text-primary text-[9px] font-mono tracking-widest uppercase mt-1">
                  Core Technical Stack
                </Badge>
              </div>
            </div>
            <DialogDescription className="text-white/60 font-light leading-[1.2] text-base pt-2">
              {selectedSkill?.description}
            </DialogDescription>
          </DialogHeader>
          
          <div className="pt-6 space-y-4">
            <p className="font-mono text-[10px] text-primary/40 tracking-[0.3em] uppercase">Core Competencies</p>
            <div className="grid gap-2">
              {selectedSkill?.details.map((detail, idx) => (
                <div 
                  key={idx} 
                  className="flex items-center gap-3 p-3 rounded-lg bg-white/5 border border-white/[0.03] hover:bg-white/[0.08] transition-colors"
                >
                  <div className="h-1.5 w-1.5 rounded-full bg-primary" />
                  <span className="text-sm font-medium text-white/80">{detail}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-primary/10 blur-[100px] rounded-full pointer-events-none" />
        </DialogContent>
      </Dialog>
    </section>
  );
}
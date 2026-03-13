"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, BarChart3, Database, TrendingUp } from "lucide-react";
import { Haptics } from "@/lib/haptics";

/**
 * @fileOverview High-Fidelity Hero Section with Kinetic Typography and Integrated 3D-Feel.
 */

const SKILLS = [
  { name: "Python", icon: BarChart3, top: "15%", left: "10%", delay: 0.1 },
  { name: "SQL", icon: Database, top: "25%", right: "12%", delay: 0.2 },
  { name: "Bayesian Models", icon: TrendingUp, top: "65%", left: "8%", delay: 0.3 },
  { name: "Tableau", icon: BarChart3, bottom: "20%", right: "15%", delay: 0.4 },
];

export function Hero() {
  const handleCTA = () => {
    Haptics.solidClick();
  };

  return (
    <section 
      id="home" 
      className="relative min-h-[100dvh] w-full flex items-center justify-center bg-[#070707] overflow-hidden px-6"
    >
      {/* Dynamic Skill Badges - Floating Layer */}
      <div className="absolute inset-0 pointer-events-none select-none hidden md:block">
        {SKILLS.map((skill, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ 
              opacity: 1, 
              scale: 1, 
              y: [0, -20, 0],
            }}
            transition={{ 
              delay: skill.delay,
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="absolute dark-glass-badge px-6 py-2.5 rounded-full flex items-center gap-3 border-white/5"
            style={{
              top: skill.top,
              left: skill.left,
              right: skill.right,
              bottom: skill.bottom,
            }}
          >
            <skill.icon className="h-4 w-4 text-primary" />
            <span className="font-mono text-[9px] text-white/40 tracking-[0.2em] uppercase whitespace-nowrap">
              {skill.name}
            </span>
          </motion.div>
        ))}
      </div>

      {/* Main Content: Kinetic Typography */}
      <div className="relative z-10 flex flex-col items-center text-center max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 30, filter: "blur(20px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col items-center gap-2 mb-6"
        >
          <span className="font-mono text-[10px] tracking-[0.5em] text-white/30 uppercase inline-block px-8 pb-4">
            Hello, I'm
          </span>
          <h1 className="text-[clamp(3.5rem,12vw,9rem)] font-black text-white leading-[0.85] tracking-tight uppercase">
            <span className="inline-block px-8 pb-4">Jay Sharma</span>
          </h1>
          <motion.span 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="text-primary font-mono text-sm md:text-2xl font-black tracking-[0.25em] uppercase mt-2 inline-block px-8 pb-4"
          >
            Data Analyst
          </motion.span>
        </motion.div>

        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 1 }}
          className="text-white/40 text-sm md:text-lg font-light leading-relaxed max-w-[600px] mb-12 inline-block px-8 pb-4"
        >
          Turning complexity into clarity through rigorous statistical modeling and editorial precision.
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1, duration: 0.8 }}
          className="flex flex-col sm:flex-row gap-4 w-full max-w-md"
        >
          <Button 
            size="lg" 
            onClick={handleCTA}
            className="flex-1 h-[56px] bg-primary hover:bg-primary/90 text-white font-bold tracking-[0.2em] uppercase rounded-[12px] shadow-[0_10px_30px_rgba(59,130,246,0.3)] active:scale-[0.98]"
            asChild
          >
            <a href="#analyses">Explore Work <ArrowRight className="ml-2 h-4 w-4" /></a>
          </Button>
          <Button 
            variant="outline" 
            size="lg" 
            onClick={() => Haptics.lightTap()}
            className="flex-1 h-[56px] border-white/10 hover:bg-white/[0.05] text-white font-bold tracking-[0.2em] uppercase rounded-[12px] active:scale-[0.98]"
            asChild
          >
            <a href="#engineering">View Stack</a>
          </Button>
        </motion.div>
      </div>

      {/* Center-Aligned Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 pointer-events-none opacity-20 flex flex-col items-center">
        <div className="w-[1px] h-12 bg-gradient-to-b from-white to-transparent" />
      </div>
    </section>
  );
}


"use client";

import { useEffect, useState, useCallback, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MagneticButton } from "./magnetic-button";
import { Button } from "@/components/ui/button";
import { Haptics } from "@/lib/haptics";
import { ArrowRight, Code2, Database, BrainCircuit, LineChart, Activity, Cpu } from "lucide-react";
import { Aircraft3D } from "./aircraft-3d";

const ROLES = [
  "DATA ANALYST",
  "STRATEGIC INSIGHTS",
  "SYSTEMS OPTIMIZER",
  "QUANT ARCHITECT",
  "BI SPECIALIST"
];

const SKILL_ORBITS = [
  { name: "Python", angleOffset: 0, icon: Code2 },
  { name: "SQL", angleOffset: 60, icon: Database },
  { name: "Bayesian", angleOffset: 120, icon: BrainCircuit },
  { name: "Tableau", angleOffset: 180, icon: LineChart },
  { name: "Data Ops", angleOffset: 240, icon: Activity },
  { name: "R Stats", angleOffset: 300, icon: Cpu },
];

const CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789$#@&";

function ScrambleName({ text }: { text: string }) {
  const [displayText, setDisplayText] = useState(text);
  const [isHovering, setIsHovering] = useState(false);
  const animationRef = useRef<NodeJS.Timeout | null>(null);

  const scramble = useCallback(() => {
    let iteration = 0;
    if (animationRef.current) clearInterval(animationRef.current);

    animationRef.current = setInterval(() => {
      setDisplayText(
        text
          .split("")
          .map((char, index) => {
            if (index < iteration) return text[index];
            if (char === " ") return " ";
            return CHARS[Math.floor(Math.random() * CHARS.length)];
          })
          .join("")
      );

      if (iteration >= text.length) {
        if (animationRef.current) clearInterval(animationRef.current);
      }
      iteration += 1 / 3;
    }, 30);
  }, [text]);

  useEffect(() => {
    scramble();
    return () => {
      if (animationRef.current) clearInterval(animationRef.current);
    };
  }, [scramble]);

  return (
    <div 
      className="relative group cursor-default flex w-full min-h-[1.2em] font-mono"
      onMouseEnter={() => {
        setIsHovering(true);
        scramble();
        Haptics.lightTap();
      }}
      onMouseLeave={() => setIsHovering(false)}
    >
      <motion.h1 
        initial={{ opacity: 0, x: -20, filter: "blur(20px)" }}
        animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
        transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        className="text-[clamp(2.5rem,8vw,6rem)] font-black text-white leading-[0.85] tracking-tight uppercase mb-8 relative z-10 whitespace-nowrap"
      >
        <span className="inline-block px-8 pb-4">{displayText}</span>
      </motion.h1>

      <AnimatePresence>
        {isHovering && (
          <div className="absolute inset-0 pointer-events-none">
            <motion.h1
              initial={{ opacity: 0, x: -5, y: 2 }}
              animate={{ opacity: 0.4, x: -12, y: 4 }}
              exit={{ opacity: 0, x: 0, y: 0 }}
              className="text-[clamp(2.5rem,8vw,6rem)] font-black text-primary leading-[0.85] tracking-tight uppercase mb-8 blur-[1px] whitespace-nowrap"
            >
              <span className="inline-block px-8 pb-4">{displayText}</span>
            </motion.h1>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

function DecodingText({ text }: { text: string }) {
  const [displayText, setDisplayText] = useState("");

  useEffect(() => {
    let iteration = 0;
    const interval = setInterval(() => {
      setDisplayText(
        text
          .split("")
          .map((char, index) => {
            if (index < iteration) return text[index];
            return CHARS[Math.floor(Math.random() * CHARS.length)];
          })
          .join("")
      );
      if (iteration >= text.length) clearInterval(interval);
      iteration += 1 / 3;
    }, 40);
    return () => clearInterval(interval);
  }, [text]);

  return (
    <span className="relative inline-block px-8 pb-4 text-white font-black tracking-[0.25em] uppercase text-lg md:text-2xl font-mono">
      {displayText}
      <motion.span 
        animate={{ opacity: [1, 0, 1] }}
        transition={{ duration: 0.1, repeat: Infinity, repeatType: "mirror" }}
        className="ml-2 inline-block w-[3px] h-[0.8em] bg-primary align-middle shadow-[0_0_10px_rgba(59,130,246,0.8)]"
      />
    </span>
  );
}

export function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const badgeRefs = useRef<(HTMLDivElement | null)[]>([]);
  const requestRef = useRef<number>(null);
  const globalRotationRef = useRef<number>(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % ROLES.length);
    }, 4000);

    const animateOrbits = () => {
      const BASE_SPEED = 0.0018;
      globalRotationRef.current += BASE_SPEED;

      badgeRefs.current.forEach((badge, index) => {
        if (!badge) return;
        const skill = SKILL_ORBITS[index];
        if (!skill) return;

        const angle = globalRotationRef.current + (skill.angleOffset * Math.PI) / 180;
        const distanceX = 280;
        const distanceY = 120;
        
        const x = Math.cos(angle) * distanceX;
        const y = Math.sin(angle) * distanceY;
        const z = Math.sin(angle); 

        const scale = 1 + (z * 0.2); 
        const opacity = z > 0 ? 1 : 0.15; 
        const zIndex = z > 0 ? 30 : 1; 

        badge.style.transform = `translate3d(${x}px, ${y}px, 0) scale(${scale})`;
        badge.style.opacity = opacity.toString();
        badge.style.zIndex = zIndex.toString();
      });

      requestRef.current = requestAnimationFrame(animateOrbits);
    };

    requestRef.current = requestAnimationFrame(animateOrbits);
    return () => {
      clearInterval(timer);
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
    };
  }, []);

  const handleCTA = useCallback(() => {
    Haptics.solidClick();
  }, []);

  return (
    <section 
      id="home" 
      className="relative min-h-screen w-full flex items-center bg-[#080808] overflow-hidden"
    >
      <div className="section-container relative z-10 grid lg:grid-cols-2 gap-12 items-center">
        {/* Left Column: Typography */}
        <motion.div
          initial={{ opacity: 0, x: -50, filter: "blur(30px)" }}
          whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
          viewport={{ once: false, amount: 0.1 }}
          transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
          className="space-y-4"
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="h-[1px] w-12 bg-primary/40" />
            <p className="font-mono text-[10px] tracking-[0.5em] text-primary uppercase inline-block px-8 pb-4">
              TACTICAL // DATA ARCHITECT
            </p>
          </div>
          
          <ScrambleName text="JAY SHARMA" />

          <div className="h-20 flex items-center mb-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={roleIndex}
                initial={{ opacity: 0, filter: "blur(10px)" }}
                animate={{ opacity: 1, filter: "blur(0px)" }}
                exit={{ opacity: 0, filter: "blur(10px)" }}
                transition={{ duration: 0.4 }}
                className="relative"
              >
                <div className="absolute inset-0 bg-primary/10 blur-[60px] rounded-full pointer-events-none" />
                <DecodingText text={ROLES[roleIndex]} />
              </motion.div>
            </AnimatePresence>
          </div>

          <p className="text-white/40 text-lg font-light leading-relaxed max-w-lg mb-12">
            Turning complexity into clarity through rigorous statistical modeling and high-fidelity precision engineering.
          </p>

          <div className="flex flex-col sm:flex-row gap-6 max-w-xl">
            <MagneticButton className="flex-1">
              <Button 
                size="lg" 
                className="w-full h-[60px] rounded-[12px] bg-primary hover:bg-primary/90 text-[11px] font-bold tracking-[0.2em] uppercase group shadow-[0_10px_30px_rgba(59,130,246,0.3)]" 
                onClick={handleCTA}
                asChild
              >
                <a href="#analyses">
                  EXPLORE OUTPUT <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </a>
              </Button>
            </MagneticButton>
            
            <MagneticButton className="flex-1">
              <Button 
                variant="outline" 
                size="lg" 
                className="w-full h-[60px] rounded-[12px] text-[11px] font-bold tracking-[0.2em] uppercase" 
                onClick={handleCTA}
                asChild
              >
                <a href="#identity">IDENTITY PROFILE</a>
              </Button>
            </MagneticButton>
          </div>
        </motion.div>

        {/* Right Column: Centerpiece Visual with Orbiting Skills */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8, filter: "blur(40px)" }}
          whileInView={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
          viewport={{ once: false, amount: 0.1 }}
          transition={{ delay: 0.2, duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
          className="relative aspect-square w-full lg:h-[600px] flex items-center justify-center"
        >
          {/* F-22 Aircraft - Center Position */}
          <div className="absolute inset-0 z-10">
            <Aircraft3D />
          </div>

          {/* Orbiting Competencies - Revolutionary Technical Subsystem */}
          <div className="absolute inset-0 z-20 pointer-events-none flex items-center justify-center">
            {SKILL_ORBITS.map((skill, index) => (
              <div
                key={skill.name}
                ref={el => { badgeRefs.current[index] = el; }}
                className="absolute pointer-events-auto cursor-pointer"
                onMouseEnter={() => Haptics.lightTap()}
                style={{
                  willChange: 'transform, opacity',
                  transition: 'opacity 0.4s ease'
                }}
              >
                <div className="dark-glass-badge px-6 py-2.5 rounded-full whitespace-nowrap hover:border-primary/60 transition-colors group">
                  <span className="font-mono text-[10px] font-bold text-white tracking-[0.3em] uppercase group-hover:text-primary transition-colors block text-shadow-sm">
                    {skill.name}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* High-Definition Glow Overlay */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(59,130,246,0.08)_0%,transparent_70%)] pointer-events-none" />
        </motion.div>
      </div>

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 cursor-pointer group z-20"
        onClick={() => {
          document.getElementById('identity')?.scrollIntoView({ behavior: 'smooth' });
          Haptics.lightTap();
        }}
      >
        <div className="mouse-icon group-hover:border-primary/60 transition-colors">
          <div className="mouse-wheel" />
        </div>
      </motion.div>
    </section>
  );
}

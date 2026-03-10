"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Aircraft3D } from "./aircraft-3d";

const SKILL_BADGES = [
  { name: "Python", angle: 0 },
  { name: "SQL", angle: 60 },
  { name: "Bayesian Modeling", angle: 120 },
  { name: "Tableau", angle: 180 },
  { name: "Data Dynamics", angle: 240 },
  { name: "R Stats", angle: 300 },
];

export function AircraftDesegmentation() {
  const [time, setTime] = useState(0);
  const [mounted, setMounted] = useState(false);
  const requestRef = useRef<number>(null);

  useEffect(() => {
    setMounted(true);
    const animate = (t: number) => {
      setTime(t * 0.001);
      requestRef.current = requestAnimationFrame(animate);
    };
    requestRef.current = requestAnimationFrame(animate);
    return () => {
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
    };
  }, []);

  return (
    <section id="engineering" className="py-32 px-6 relative overflow-hidden bg-black">
      <div className="section-container">
        <div className="mb-24 space-y-6 text-center">
          <div className="tech-label opacity-40 text-white/40 font-mono text-[10px]">Strategic Architecture // Vertical_Centerpiece</div>
          <h2 className="text-5xl md:text-8xl font-headline font-bold tracking-[-0.05em] text-white">
            TECHNICAL <br /><span className="text-primary italic font-light">ORBIT</span>
          </h2>
          <p className="text-white/40 max-w-2xl mx-auto text-lg font-light leading-relaxed">
            A 3D visualization of the analytical core. Core competencies orbit the strategic engine in a synchronized data field.
          </p>
        </div>

        <div className="relative aspect-square lg:aspect-[16/9] w-full border border-white/[0.05] bg-white/[0.01] overflow-hidden flex items-center justify-center p-8 rounded-[12px]">
          {/* 3D Model Layer */}
          <div className="absolute inset-0 z-10">
            <Aircraft3D />
          </div>

          {/* Orbiting Badges Layer - Defer rendering until client-side mount to avoid hydration mismatch */}
          <div className="absolute inset-0 z-20 pointer-events-none flex items-center justify-center">
            {mounted && SKILL_BADGES.map((skill) => {
              const currentAngle = (skill.angle * Math.PI) / 180 + time * 0.5;
              
              // Responsive radius calculations (Client-only safe)
              const radiusX = window.innerWidth < 768 ? 140 : 380;
              const radiusY = window.innerWidth < 768 ? 80 : 160;

              const x = Math.cos(currentAngle) * radiusX;
              const y = Math.sin(currentAngle) * radiusY;
              const z = Math.sin(currentAngle); // Used for depth simulation

              const scale = 1 + z * 0.2;
              const opacity = z > 0 ? 1 : 0.35;
              const zIndex = z > 0 ? 30 : 5;

              return (
                <div
                  key={skill.name}
                  className="absolute pointer-events-auto"
                  style={{
                    transform: `translate(${x}px, ${y}px) scale(${scale})`,
                    opacity: opacity,
                    zIndex: zIndex,
                    transition: 'transform 0.016s linear, opacity 0.3s ease',
                  }}
                >
                  <div className="liquid-glass px-6 py-2.5 rounded-full border border-primary/30 whitespace-nowrap shadow-2xl backdrop-blur-[12px]">
                    <span className="font-mono text-[10px] md:text-xs font-bold text-white tracking-widest uppercase">
                      {skill.name}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Technical Grid Overlay */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none" />
        </div>
      </div>
    </section>
  );
}

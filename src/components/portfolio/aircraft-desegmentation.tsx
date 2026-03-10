"use client";

import { useEffect, useRef, useState } from "react";
import { Aircraft3D } from "./aircraft-3d";

const SKILL_BADGES = [
  { name: "Python", angleOffset: 0 },
  { name: "SQL", angleOffset: 60 },
  { name: "Bayesian Models", angleOffset: 120 },
  { name: "Tableau", angleOffset: 180 },
  { name: "Data Dynamics", angleOffset: 240 },
  { name: "R Stats", angleOffset: 300 },
];

export function AircraftDesegmentation() {
  const [mounted, setMounted] = useState(false);
  const requestRef = useRef<number>(null);
  
  // High-precision synchronization state
  const globalRotationRef = useRef<number>(0);
  const rollStartTimeRef = useRef<number>(0);
  const rollDurationRef = useRef<number>(950);
  const rollMultiplierRef = useRef<number>(22);
  
  // Kinetic momentum state
  const currentExtraVelocityRef = useRef<number>(0);

  useEffect(() => {
    setMounted(true);

    const handleAircraftRoll = (e: any) => {
      rollStartTimeRef.current = performance.now();
      rollDurationRef.current = e.detail?.duration || 950;
      rollMultiplierRef.current = e.detail?.multiplier || 22;
    };

    window.addEventListener('aircraft-roll', handleAircraftRoll);

    const animate = () => {
      const now = performance.now();
      const badges = document.querySelectorAll('.orbit-skill-badge');
      
      const elapsed = now - rollStartTimeRef.current;
      let targetExtraVelocity = 0;
      
      if (elapsed < rollDurationRef.current) {
        const p = elapsed / rollDurationRef.current;
        // Centrifugal Torque Pulse (Sine-Pulse)
        targetExtraVelocity = Math.sin(p * Math.PI) * rollMultiplierRef.current;
      }

      // Sophisticated Kinetic Decay
      // Use a faster lerp for acceleration (0.15) and a much slower one for deceleration (0.04)
      // This creates the "sophisticated slow down" requested
      const lerpFactor = targetExtraVelocity > currentExtraVelocityRef.current ? 0.15 : 0.04;
      currentExtraVelocityRef.current += (targetExtraVelocity - currentExtraVelocityRef.current) * lerpFactor;

      // Base orbital speed (1.0) + the smooth kinetic momentum
      const currentTotalVelocity = 1 + currentExtraVelocityRef.current;
      const BASE_SPEED = 0.0022;
      globalRotationRef.current += BASE_SPEED * currentTotalVelocity;

      badges.forEach((badge: any, index) => {
        const skill = SKILL_BADGES[index];
        if (!skill) return;

        // Unified orbital path with fixed offsets to prevent overlap
        const angle = globalRotationRef.current + (skill.angleOffset * Math.PI) / 180;

        const distanceX = 380;
        const distanceY = 160;
        
        const x = Math.cos(angle) * distanceX;
        const y = Math.sin(angle) * distanceY;
        const z = Math.sin(angle); 

        const screenScale = window.innerWidth < 768 ? 0.45 : 1;
        const finalX = x * screenScale;
        const finalY = y * screenScale;

        // Depth & Visual Cohesion (Scaling based on Z)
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
  }, []);

  return (
    <section id="engineering" className="py-32 px-6 relative overflow-hidden bg-black border-y border-white/5">
      <div className="section-container">
        <div className="mb-24 space-y-6 text-center">
          <div className="tech-label opacity-40 text-white/40 font-mono text-[10px] tracking-[0.4em] uppercase">Stealth Analytics // Technical_Desegmentation</div>
          <h2 className="text-5xl md:text-8xl font-headline font-bold tracking-[-0.05em] text-white uppercase">
            STEALTH <br /><span className="text-primary italic font-light">ANALYTICS</span>
          </h2>
          <p className="text-white/40 max-w-2xl mx-auto text-lg font-light leading-relaxed">
            Technical competencies orbit the F-22 Raptor core in a synchronized gravitational data field. Trigger overdrive with a triple-tap for super-sonic performance.
          </p>
        </div>

        <div className="relative aspect-square lg:aspect-[16/9] w-full border border-white/[0.05] bg-white/[0.01] overflow-hidden flex items-center justify-center p-8 rounded-[12px]">
          <div className="absolute inset-0 z-10">
            <Aircraft3D />
          </div>

          <div className="absolute inset-0 z-20 pointer-events-none flex items-center justify-center">
            {mounted && SKILL_BADGES.map((skill) => (
              <div
                key={skill.name}
                className="orbit-skill-badge absolute pointer-events-auto"
                style={{
                  willChange: 'transform, opacity',
                  zIndex: 1,
                  transition: 'opacity 0.4s ease'
                }}
              >
                <div className="liquid-glass px-6 py-2.5 rounded-full border border-primary/20 whitespace-nowrap shadow-2xl backdrop-blur-[12px]">
                  <span className="font-mono text-[10px] font-bold text-white tracking-[0.3em] uppercase">
                    {skill.name}
                  </span>
                </div>
              </div>
            ))}
          </div>

          <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff02_1px,transparent_1px),linear-gradient(to_bottom,#ffffff02_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none" />
        </div>
      </div>
    </section>
  );
}
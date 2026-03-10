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
  const orbitDataRef = useRef<any[]>([]);
  const rollStartTimeRef = useRef<number>(0);
  const rollDurationRef = useRef<number>(1200);

  useEffect(() => {
    setMounted(true);

    // Initialize individual orbit data for organic movement
    orbitDataRef.current = SKILL_BADGES.map((skill) => ({
      name: skill.name,
      angle: (skill.angleOffset * Math.PI) / 180,
      speed: 0.0012 + Math.random() * 0.0008,
      distanceX: 380 + Math.random() * 60,
      distanceY: 160 + Math.random() * 30,
    }));

    const handleAircraftRoll = (e: any) => {
      rollStartTimeRef.current = performance.now();
      rollDurationRef.current = e.detail?.duration || 1200;
    };

    window.addEventListener('aircraft-roll', handleAircraftRoll);

    const animate = () => {
      const now = performance.now();
      const badges = document.querySelectorAll('.orbit-skill-badge');
      
      // Calculate global roll multiplier
      let rollMultiplier = 1;
      const elapsed = now - rollStartTimeRef.current;
      if (elapsed < rollDurationRef.current) {
        const p = elapsed / rollDurationRef.current;
        // Ease-out quintic for the multiplier curve
        const curve = 1 - Math.pow(1 - p, 5);
        // Peaking at 20x speed boost for visual impact
        rollMultiplier = 1 + (Math.sin(p * Math.PI) * 15);
      }

      badges.forEach((badge: any, index) => {
        const data = orbitDataRef.current[index];
        if (!data) return;

        data.angle += data.speed * rollMultiplier;

        // Elliptical math for orbit
        const x = Math.cos(data.angle) * data.distanceX;
        const y = Math.sin(data.angle) * data.distanceY;
        const z = Math.sin(data.angle); 

        // Responsive radius adjustments
        const screenScale = window.innerWidth < 768 ? 0.45 : 1;
        const finalX = x * screenScale;
        const finalY = y * screenScale;

        // Depth effects
        const scale = 1 + (z * 0.22); 
        const opacity = z > 0 ? 1 : 0.15; // Pass behind aircraft (dim heavily)
        const zIndex = z > 0 ? 30 : 1; 

        badge.style.transform = `translate(${finalX}px, ${finalY}px) scale(${scale})`;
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
            Technical competencies orbit the F-22 Raptor stealth core in a synchronized gravitational data field, representing the fusion of aerospace precision and analytical rigor.
          </p>
        </div>

        <div className="relative aspect-square lg:aspect-[16/9] w-full border border-white/[0.05] bg-white/[0.01] overflow-hidden flex items-center justify-center p-8 rounded-[12px]">
          {/* 3D Aircraft Layer */}
          <div className="absolute inset-0 z-10">
            <Aircraft3D />
          </div>

          {/* Orbiting Badges Layer */}
          <div className="absolute inset-0 z-20 pointer-events-none flex items-center justify-center">
            {mounted && SKILL_BADGES.map((skill) => (
              <div
                key={skill.name}
                className="orbit-skill-badge absolute pointer-events-auto transition-opacity duration-300"
                style={{
                  willChange: 'transform, opacity',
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

          {/* Technical Grid Overlay */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff02_1px,transparent_1px),linear-gradient(to_bottom,#ffffff02_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none" />
        </div>
      </div>
    </section>
  );
}
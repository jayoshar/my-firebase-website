
"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useEffect, useState } from "react";

export function BackgroundEffects() {
  const { scrollY } = useScroll();
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth - 0.5) * 40,
        y: (e.clientY / window.innerHeight - 0.5) * 40,
      });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  const y1 = useTransform(scrollY, [0, 1000], [0, 200]);
  const y2 = useTransform(scrollY, [0, 1000], [0, -100]);

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden bg-[#0b0f1a]">
      {/* Layer 1: Animated Gradient Mesh */}
      <div className="mesh-gradient absolute inset-0 opacity-40" />
      
      {/* Layer 2: Grid Lines */}
      <motion.div 
        style={{ y: y1 }}
        className="animated-grid absolute inset-0 opacity-20" 
      />

      {/* Layer 3: Particle Orbs */}
      <motion.div
        animate={{
          x: mousePosition.x * 0.5,
          y: mousePosition.y * 0.5,
        }}
        className="absolute top-[10%] left-[20%] w-[500px] h-[500px] bg-primary/20 rounded-full blur-[120px] mix-blend-screen"
      />
      <motion.div
        animate={{
          x: mousePosition.x * -0.3,
          y: mousePosition.y * -0.3,
        }}
        className="absolute bottom-[20%] right-[10%] w-[400px] h-[400px] bg-secondary/20 rounded-full blur-[120px] mix-blend-screen"
      />
      <motion.div
        animate={{
          x: mousePosition.x * 0.2,
          y: mousePosition.y * -0.4,
        }}
        className="absolute top-[60%] left-[50%] w-[300px] h-[300px] bg-accent/20 rounded-full blur-[100px] mix-blend-screen"
      />

      {/* Static Grain Overlay */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />
    </div>
  );
}

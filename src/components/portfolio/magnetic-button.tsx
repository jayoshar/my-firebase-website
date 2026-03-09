"use client";

import { useRef, ReactNode } from "react";
import { motion, useSpring, useMotionValue } from "framer-motion";
import { Haptics } from "@/lib/haptics";

interface MagneticButtonProps {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
}

export function MagneticButton({ children, className, onClick }: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null);
  
  // High-performance motion values for path tracking
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  // Standardized spring physics to maintain uniformity and prevent erratic movement
  const springConfig = { damping: 20, stiffness: 150, mass: 0.5 };
  const springX = useSpring(x, springConfig);
  const springY = useSpring(y, springConfig);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const { clientX, clientY } = e;
    const { left, top, width, height } = ref.current.getBoundingClientRect();
    const centerX = left + width / 2;
    const centerY = top + height / 2;
    
    // Constrain pull to a strict 12px radius to ensure a fixed path and zero collision
    const MAX_PULL = 12;
    const diffX = (clientX - centerX) * 0.15;
    const diffY = (clientY - centerY) * 0.15;
    
    x.set(Math.max(-MAX_PULL, Math.min(MAX_PULL, diffX)));
    y.set(Math.max(-MAX_PULL, Math.min(MAX_PULL, diffY)));
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  const handleClick = () => {
    Haptics.solidClick();
    if (onClick) onClick();
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={handleClick}
      onMouseEnter={() => Haptics.lightTap()}
      style={{ x: springX, y: springY }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

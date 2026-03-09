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
  
  // Use Motion Values for high-performance fixed-path tracking
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  // Standardized spring physics for uniformity
  const springConfig = { damping: 20, stiffness: 150, mass: 0.5 };
  const springX = useSpring(x, springConfig);
  const springY = useSpring(y, springConfig);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const { clientX, clientY } = e;
    const { left, top, width, height } = ref.current.getBoundingClientRect();
    const centerX = left + width / 2;
    const centerY = top + height / 2;
    
    // Constrain movement to a maximum radius of 12px to prevent collision and maintain fixed path
    const MAX_PULL = 12;
    const diffX = (clientX - centerX) * 0.2;
    const diffY = (clientY - centerY) * 0.2;
    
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

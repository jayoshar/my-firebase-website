"use client";

import React, { useEffect, useRef } from "react";

interface NexusPoint {
  x: number;
  y: number;
  startTime: number;
  maxRadius: number;
  color: string;
}

interface BurstParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  alpha: number;
  size: number;
}

export function ParticlesBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const nexusPoints = useRef<NexusPoint[]>([]);
  const burstParticles = useRef<BurstParticle[]>([]);
  const mouseRef = useRef({ x: -1000, y: -1000 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;

    let particles: Particle[] = [];
    let stardust: Particle[] = [];
    let animationFrameId: number;

    const isMobile = window.innerWidth < 768;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = window.innerWidth;
      const height = window.innerHeight;
      
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    class Particle {
      x: number;
      y: number;
      size: number;
      speedX: number;
      speedY: number;
      originX: number;
      originY: number;
      density: number;
      color: string;
      jostleX: number = 0;
      jostleY: number = 0;

      constructor(isStardust = false) {
        this.x = Math.random() * window.innerWidth;
        this.y = Math.random() * window.innerHeight;
        this.originX = this.x;
        this.originY = this.y;
        this.size = isStardust ? Math.random() * 2 + 0.5 : Math.random() * 1.2 + 0.4;
        this.speedX = (Math.random() * 0.3 - 0.15) * (isStardust ? 0.4 : 1);
        this.speedY = (Math.random() * 0.3 - 0.15) * (isStardust ? 0.4 : 1);
        this.density = Math.random() * 25 + 8;
        this.color = isStardust ? "rgba(59, 130, 246, 0.06)" : "rgba(59, 130, 246, 0.2)";
      }

      update(now: number) {
        this.originX += this.speedX;
        this.originY += this.speedY;

        if (this.originX > window.innerWidth) this.originX = 0;
        else if (this.originX < 0) this.originX = window.innerWidth;
        if (this.originY > window.innerHeight) this.originY = 0;
        else if (this.originY < 0) this.originY = window.innerHeight;

        this.jostleX *= 0.94;
        this.jostleY *= 0.94;

        nexusPoints.current.forEach(point => {
          const elapsed = now - point.startTime;
          const duration = 1800;
          const progress = Math.max(0, Math.min(1, elapsed / duration));
          const waveRadius = point.maxRadius * (1 - Math.pow(1 - progress, 5));
          
          const dx = this.originX - point.x;
          const dy = this.originY - point.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          
          if (Math.abs(dist - waveRadius) < 50) {
            const push = (1 - Math.abs(dist - waveRadius) / 50) * (1 - progress) * 15;
            this.jostleX += (dx / dist) * push;
            this.jostleY += (dy / dist) * push;
          }
        });

        let dx = mouseRef.current.x - (this.originX + this.jostleX);
        let dy = mouseRef.current.y - (this.originY + this.jostleY);
        let distance = Math.sqrt(dx * dx + dy * dy);
        let maxDistance = isMobile ? 80 : 160;
        
        if (distance < maxDistance) {
          let force = (maxDistance - distance) / maxDistance;
          let directionX = (dx / distance) * force * this.density;
          let directionY = (dy / distance) * force * this.density;
          this.x = (this.originX + this.jostleX) - directionX;
          this.y = (this.originY + this.jostleY) - directionY;
        } else {
          const targetX = this.originX + this.jostleX;
          const targetY = this.originY + this.jostleY;
          this.x += (targetX - this.x) * 0.12;
          this.y += (targetY - this.y) * 0.12;
        }
      }

      draw() {
        if (!ctx) return;
        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    const init = () => {
      particles = [];
      stardust = [];
      // VETERAN FIX: Lower density on mobile for massive battery savings
      const baseDivisor = isMobile ? 32000 : 14000;
      const numberOfParticles = (window.innerWidth * window.innerHeight) / baseDivisor;
      const numberOfStardust = (window.innerWidth * window.innerHeight) / (baseDivisor * 2);
      
      for (let i = 0; i < numberOfParticles; i++) {
        particles.push(new Particle());
      }
      for (let i = 0; i < numberOfStardust; i++) {
        stardust.push(new Particle(true));
      }
    };

    const handleGlobalClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const isInteractive = target.closest('button, a, .interactive-target, [role="button"]');
      if (isInteractive) return;

      nexusPoints.current.push({
        x: e.clientX,
        y: e.clientY,
        startTime: performance.now(),
        maxRadius: isMobile ? 300 : 500 + Math.random() * 150,
        color: '0, 242, 255' 
      });

      const burstCount = isMobile ? 15 : 35;
      for (let i = 0; i < burstCount; i++) {
        const angle = Math.random() * Math.PI * 2;
        const force = Math.random() * (isMobile ? 5 : 8) + 3;
        burstParticles.current.push({
          x: e.clientX,
          y: e.clientY,
          vx: Math.cos(angle) * force,
          vy: Math.sin(angle) * force,
          life: 1.0,
          alpha: 1.0,
          size: Math.random() * 2 + 0.5
        });
      }
    };

    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current = { x: e.clientX, y: e.clientY };
    };

    window.addEventListener("mousedown", handleGlobalClick);
    window.addEventListener("mousemove", handleMouseMove);

    const drawNexus = (now: number) => {
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      
      nexusPoints.current = nexusPoints.current.filter(point => {
        const elapsed = now - point.startTime;
        const duration = 1800;
        let progress = Math.max(0, Math.min(1, elapsed / duration));

        if (progress >= 1) return false;

        const opacity = Math.pow(1 - progress, 2); 
        const pRadius = point.maxRadius * (1 - Math.pow(1 - progress, 5));

        ctx.strokeStyle = `rgba(0, 242, 255, ${opacity * 0.45})`;
        ctx.lineWidth = 1;
        ctx.setLineDash([]);
        ctx.beginPath();
        ctx.arc(point.x, point.y, Math.max(0.1, pRadius), 0, Math.PI * 2);
        ctx.stroke();

        if (progress > 0.08 && !isMobile) {
          const sOpacity = Math.pow(1 - (progress - 0.08) / 0.92, 2);
          const sRadius = pRadius * 0.88;
          ctx.strokeStyle = `rgba(59, 130, 246, ${sOpacity * 0.25})`;
          ctx.setLineDash([8, 12]);
          ctx.beginPath();
          ctx.arc(point.x, point.y, Math.max(0.1, sRadius), 0, Math.PI * 2);
          ctx.stroke();
        }

        const markerProgress = Math.min(1, progress * 3.5);
        const markerOpacity = 1 - markerProgress;
        
        if (markerOpacity > 0) {
          ctx.setLineDash([]);
          ctx.lineWidth = 0.5;
          ctx.strokeStyle = `rgba(0, 242, 255, ${markerOpacity * 0.6})`;
          
          const size = (isMobile ? 12 : 18) - (markerProgress * 5);
          const gap = 3;
          
          ctx.beginPath();
          ctx.moveTo(point.x, point.y - size); ctx.lineTo(point.x, point.y - gap);
          ctx.moveTo(point.x, point.y + size); ctx.lineTo(point.x, point.y + gap);
          ctx.moveTo(point.x - size, point.y); ctx.lineTo(point.x - gap, point.y);
          ctx.moveTo(point.x + size, point.y); ctx.lineTo(point.x + gap, point.y);
          ctx.stroke();

          const bSize = size * 0.7;
          ctx.lineWidth = 1;
          ctx.beginPath(); ctx.moveTo(point.x - size, point.y - bSize); ctx.lineTo(point.x - size, point.y - size); ctx.lineTo(point.x - bSize, point.y - size); ctx.stroke();
          ctx.beginPath(); ctx.moveTo(point.x + size, point.y - bSize); ctx.lineTo(point.x + size, point.y - size); ctx.lineTo(point.x + bSize, point.y - size); ctx.stroke();
          ctx.beginPath(); ctx.moveTo(point.x - size, point.y + bSize); ctx.lineTo(point.x - size, point.y + size); ctx.lineTo(point.x - bSize, point.y + size); ctx.stroke();
          ctx.beginPath(); ctx.moveTo(point.x + size, point.y + bSize); ctx.lineTo(point.x + size, point.y + size); ctx.lineTo(point.x + bSize, point.y + size); ctx.stroke();
        }

        return true;
      });
      ctx.restore();
    };

    const drawBursts = () => {
      burstParticles.current = burstParticles.current.filter(p => {
        p.x += p.vx;
        p.y += p.vy;
        p.vx *= 0.93;
        p.vy *= 0.93;
        p.life -= 0.012;
        p.alpha -= 0.012;

        if (p.life <= 0) return false;

        ctx.fillStyle = `rgba(59, 130, 246, ${Math.max(0, p.alpha * 0.8)})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();

        return true;
      });
    };

    const connect = () => {
      if (isMobile) return; // VETERAN FIX: Disable connection lines on mobile to save significant CPU cycles
      for (let a = 0; a < particles.length; a++) {
        for (let b = a + 1; b < particles.length; b++) {
          const dx = particles[a].x - particles[b].x;
          const dy = particles[a].y - particles[b].y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < 170) {
            const baseAlpha = 0.08 * (1 - distance / 170);
            
            let mdx = mouseRef.current.x - (particles[a].x + particles[b].x) / 2;
            let mdy = mouseRef.current.y - (particles[a].y + particles[b].y) / 2;
            let mDist = Math.sqrt(mdx * mdx + mdy * mdy);
            let mouseInfluence = mDist < 180 ? (1 - mDist / 180) * 0.1 : 0;

            ctx.strokeStyle = `rgba(255, 255, 255, ${baseAlpha + mouseInfluence})`;
            ctx.lineWidth = 0.4;
            ctx.beginPath();
            ctx.moveTo(particles[a].x, particles[a].y);
            ctx.lineTo(particles[b].x, particles[b].y);
            ctx.stroke();
          }
        }
      }
    };

    const animate = (time: number) => {
      ctx.fillStyle = "#050505";
      ctx.fillRect(0, 0, window.innerWidth, window.innerHeight);
      
      for (let i = 0; i < stardust.length; i++) {
        stardust[i].update(time);
        stardust[i].draw();
      }

      for (let i = 0; i < particles.length; i++) {
        particles[i].update(time);
        particles[i].draw();
      }
      
      connect();
      drawNexus(time);
      drawBursts();
      
      animationFrameId = requestAnimationFrame(animate);
    };

    window.addEventListener("resize", resize);
    resize();
    init();
    animate(performance.now());

    return () => {
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousedown", handleGlobalClick);
      window.removeEventListener("mousemove", handleMouseMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0 bg-[#050505]"
      style={{ touchAction: 'none' }}
    />
  );
}

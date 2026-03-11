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

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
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
        this.x = Math.random() * canvas!.width;
        this.y = Math.random() * canvas!.height;
        this.originX = this.x;
        this.originY = this.y;
        this.size = isStardust ? Math.random() * 2.5 + 1 : Math.random() * 1.5 + 0.5;
        this.speedX = (Math.random() * 0.4 - 0.2) * (isStardust ? 0.5 : 1);
        this.speedY = (Math.random() * 0.4 - 0.2) * (isStardust ? 0.5 : 1);
        this.density = Math.random() * 30 + 10;
        this.color = isStardust ? "rgba(59, 130, 246, 0.08)" : "rgba(59, 130, 246, 0.25)";
      }

      update(now: number) {
        this.originX += this.speedX;
        this.originY += this.speedY;

        if (this.originX > canvas!.width) this.originX = 0;
        else if (this.originX < 0) this.originX = canvas!.width;
        if (this.originY > canvas!.height) this.originY = 0;
        else if (this.originY < 0) this.originY = canvas!.height;

        this.jostleX *= 0.95;
        this.jostleY *= 0.95;

        nexusPoints.current.forEach(point => {
          const elapsed = now - point.startTime;
          const duration = 1800;
          const progress = Math.max(0, Math.min(1, elapsed / duration));
          const waveRadius = point.maxRadius * (1 - Math.pow(1 - progress, 5));
          
          const dx = this.originX - point.x;
          const dy = this.originY - point.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          
          if (Math.abs(dist - waveRadius) < 40) {
            const push = (1 - Math.abs(dist - waveRadius) / 40) * (1 - progress) * 12;
            this.jostleX += (dx / dist) * push;
            this.jostleY += (dy / dist) * push;
          }
        });

        let dx = mouseRef.current.x - (this.originX + this.jostleX);
        let dy = mouseRef.current.y - (this.originY + this.jostleY);
        let distance = Math.sqrt(dx * dx + dy * dy);
        let maxDistance = 180;
        
        if (distance < maxDistance) {
          let force = (maxDistance - distance) / maxDistance;
          let directionX = (dx / distance) * force * this.density;
          let directionY = (dy / distance) * force * this.density;
          this.x = (this.originX + this.jostleX) - directionX;
          this.y = (this.originY + this.jostleY) - directionY;
        } else {
          const targetX = this.originX + this.jostleX;
          const targetY = this.originY + this.jostleY;
          this.x += (targetX - this.x) * 0.1;
          this.y += (targetY - this.y) * 0.1;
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
      const numberOfParticles = (canvas.width * canvas.height) / 12000;
      const numberOfStardust = (canvas.width * canvas.height) / 35000;
      
      for (let i = 0; i < numberOfParticles; i++) {
        particles.push(new Particle());
      }
      for (let i = 0; i < numberOfStardust; i++) {
        stardust.push(new Particle(true));
      }
    };

    const handleGlobalClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const isInteractive = target.closest('button, a, .interactive-target');
      if (isInteractive) return;

      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      nexusPoints.current.push({
        x,
        y,
        startTime: performance.now(),
        maxRadius: 450 + Math.random() * 200,
        color: '59, 130, 246' 
      });

      for (let i = 0; i < 30; i++) {
        const angle = Math.random() * Math.PI * 2;
        const force = Math.random() * 10 + 4;
        burstParticles.current.push({
          x,
          y,
          vx: Math.cos(angle) * force,
          vy: Math.sin(angle) * force,
          life: 1.0,
          alpha: 1.0,
          size: Math.random() * 2.5 + 0.5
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

        // 1. Primary Precision Shockwave (Solid)
        ctx.strokeStyle = `rgba(0, 242, 255, ${opacity * 0.4})`;
        ctx.lineWidth = 1.2;
        ctx.setLineDash([]);
        ctx.beginPath();
        ctx.arc(point.x, point.y, Math.max(0.1, pRadius), 0, Math.PI * 2);
        ctx.stroke();

        // 2. Technical Harmonic Ring (Dashed)
        if (progress > 0.05) {
          const sProgress = Math.max(0, Math.min(1, (progress - 0.05) / 0.95));
          const sRadius = pRadius * 0.92;
          ctx.strokeStyle = `rgba(59, 130, 246, ${opacity * 0.25})`;
          ctx.lineWidth = 0.8;
          ctx.setLineDash([10, 15]);
          ctx.beginPath();
          ctx.arc(point.x, point.y, Math.max(0.1, sRadius), 0, Math.PI * 2);
          ctx.stroke();
        }

        // 3. Grid Echo Pulse (Large Dashes)
        if (progress > 0.15) {
          const eProgress = Math.max(0, Math.min(1, (progress - 0.15) / 0.85));
          const eRadius = pRadius * 0.75;
          ctx.strokeStyle = `rgba(139, 92, 246, ${opacity * 0.15})`;
          ctx.lineWidth = 0.5;
          ctx.setLineDash([40, 60]);
          ctx.beginPath();
          ctx.arc(point.x, point.y, Math.max(0.1, eRadius), 0, Math.PI * 2);
          ctx.stroke();
        }

        // 4. Origin HUD Marker
        const markerOpacity = Math.max(0, (1 - progress * 2.5));
        if (markerOpacity > 0) {
          ctx.setLineDash([]);
          ctx.strokeStyle = `rgba(0, 242, 255, ${markerOpacity * 0.5})`;
          ctx.lineWidth = 1;
          const size = 15;
          // Crosshair
          ctx.beginPath();
          ctx.moveTo(point.x - size, point.y); ctx.lineTo(point.x + size, point.y);
          ctx.moveTo(point.x, point.y - size); ctx.lineTo(point.x, point.y + size);
          ctx.stroke();
          // Precise circle
          ctx.beginPath();
          ctx.arc(point.x, point.y, 4, 0, Math.PI * 2);
          ctx.stroke();
        }

        return true;
      });
      ctx.restore();
    };

    const drawBursts = () => {
      burstParticles.current = burstParticles.current.filter(p => {
        p.x += p.vx;
        p.y += p.vy;
        p.vx *= 0.92;
        p.vy *= 0.92;
        p.life -= 0.015;
        p.alpha -= 0.015;

        if (p.life <= 0) return false;

        ctx.fillStyle = `rgba(59, 130, 246, ${Math.max(0, p.alpha)})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();

        return true;
      });
    };

    const connect = () => {
      for (let a = 0; a < particles.length; a++) {
        for (let b = a + 1; b < particles.length; b++) {
          const dx = particles[a].x - particles[b].x;
          const dy = particles[a].y - particles[b].y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < 180) {
            const baseAlpha = 0.1 * (1 - distance / 180);
            
            let mdx = mouseRef.current.x - (particles[a].x + particles[b].x) / 2;
            let mdy = mouseRef.current.y - (particles[a].y + particles[b].y) / 2;
            let mDist = Math.sqrt(mdx * mdx + mdy * mdy);
            let mouseInfluence = mDist < 200 ? (1 - mDist / 200) * 0.12 : 0;

            ctx.strokeStyle = `rgba(255, 255, 255, ${baseAlpha + mouseInfluence})`;
            ctx.lineWidth = 0.6;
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
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      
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

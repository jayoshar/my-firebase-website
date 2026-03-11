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
}

export function ParticlesBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const nexusPoints = useRef<NexusPoint[]>([]);
  const burstParticles = useRef<BurstParticle[]>([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;

    let particles: Particle[] = [];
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
      baseX: number;
      baseY: number;

      constructor() {
        this.x = Math.random() * canvas!.width;
        this.y = Math.random() * canvas!.height;
        this.baseX = this.x;
        this.baseY = this.y;
        this.size = Math.random() * 1.5 + 0.5;
        this.speedX = Math.random() * 0.4 - 0.2;
        this.speedY = Math.random() * 0.4 - 0.2;
      }

      update() {
        this.x += this.speedX;
        this.y += this.speedY;

        // Wrap around
        if (this.x > canvas!.width) this.x = 0;
        else if (this.x < 0) this.x = canvas!.width;
        if (this.y > canvas!.height) this.y = 0;
        else if (this.y < 0) this.y = canvas!.height;
      }

      draw() {
        if (!ctx) return;
        ctx.fillStyle = "rgba(59, 130, 246, 0.2)";
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    const init = () => {
      particles = [];
      const numberOfParticles = (canvas.width * canvas.height) / 12000;
      for (let i = 0; i < numberOfParticles; i++) {
        particles.push(new Particle());
      }
    };

    const handleGlobalClick = (e: MouseEvent) => {
      // Ignore clicks on interactive elements
      const target = e.target as HTMLElement;
      const isInteractive = target.closest('button, a, canvas, .haptic-click, .interactive-target');
      
      if (isInteractive && !target.classList.contains('z-0')) return;

      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      // Add Nexus Ripple
      nexusPoints.current.push({
        x,
        y,
        startTime: performance.now(),
        maxRadius: 180 + Math.random() * 100,
        color: '59, 130, 246'
      });

      // Add Localized Burst
      for (let i = 0; i < 15; i++) {
        const angle = Math.random() * Math.PI * 2;
        const force = Math.random() * 4 + 2;
        burstParticles.current.push({
          x,
          y,
          vx: Math.cos(angle) * force,
          vy: Math.sin(angle) * force,
          life: 1.0,
          alpha: 0.8
        });
      }
    };

    window.addEventListener("mousedown", handleGlobalClick);

    const drawNexus = (now: number) => {
      nexusPoints.current = nexusPoints.current.filter(point => {
        const elapsed = now - point.startTime;
        const duration = 1200;
        let progress = elapsed / duration;

        // Handle jitter and completion boundaries
        if (progress >= 1) return false;
        if (progress < 0) return true; // Hold until startTime is reached

        // Safety Clamp Progress
        progress = Math.max(0, Math.min(1, progress));

        const ease = 1 - Math.pow(1 - progress, 4); // Quintic Out
        const radius = Math.max(0.1, point.maxRadius * ease); // Safety Clamp Radius
        const opacity = Math.max(0, 1 - progress); // Safety Clamp Opacity

        ctx.strokeStyle = `rgba(${point.color}, ${opacity * 0.4})`;
        ctx.lineWidth = 1;
        
        // Main Ring
        ctx.beginPath();
        ctx.arc(point.x, point.y, radius, 0, Math.PI * 2);
        ctx.stroke();

        // Secondary Delayed Ring
        if (progress > 0.1) {
          const innerProgress = Math.max(0, Math.min(1, (progress - 0.1) / 0.9));
          const innerEase = 1 - Math.pow(1 - innerProgress, 4);
          const innerRadius = Math.max(0.1, radius * 0.7 * innerEase);
          
          ctx.strokeStyle = `rgba(${point.color}, ${opacity * 0.2})`;
          ctx.beginPath();
          ctx.arc(point.x, point.y, innerRadius, 0, Math.PI * 2);
          ctx.stroke();
        }

        return true;
      });
    };

    const drawBursts = () => {
      burstParticles.current = burstParticles.current.filter(p => {
        p.x += p.vx;
        p.y += p.vy;
        p.vx *= 0.96;
        p.vy *= 0.96;
        p.life -= 0.015;
        p.alpha -= 0.015;

        if (p.life <= 0) return false;

        ctx.fillStyle = `rgba(59, 130, 246, ${Math.max(0, p.alpha)})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, 1, 0, Math.PI * 2);
        ctx.fill();

        return true;
      });
    };

    const connect = () => {
      for (let a = 0; a < particles.length; a++) {
        for (let b = a; b < particles.length; b++) {
          const dx = particles[a].x - particles[b].x;
          const dy = particles[a].y - particles[b].y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < 150) {
            ctx.strokeStyle = `rgba(255, 255, 255, ${0.08 * (1 - distance / 150)})`;
            ctx.lineWidth = 0.5;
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
      
      for (let i = 0; i < particles.length; i++) {
        particles[i].update();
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
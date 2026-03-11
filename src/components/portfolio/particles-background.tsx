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

      constructor(isStardust = false) {
        this.x = Math.random() * canvas!.width;
        this.y = Math.random() * canvas!.height;
        this.originX = this.x;
        this.originY = this.y;
        this.size = isStardust ? Math.random() * 2.5 + 1 : Math.random() * 1.5 + 0.5;
        this.speedX = (Math.random() * 0.4 - 0.2) * (isStardust ? 0.5 : 1);
        this.speedY = (Math.random() * 0.4 - 0.2) * (isStardust ? 0.5 : 1);
        this.density = Math.random() * 30 + 10;
        this.color = isStardust ? "rgba(59, 130, 246, 0.05)" : "rgba(59, 130, 246, 0.2)";
      }

      update() {
        // Basic movement
        this.originX += this.speedX;
        this.originY += this.speedY;

        // Wrap around for the original paths
        if (this.originX > canvas!.width) this.originX = 0;
        else if (this.originX < 0) this.originX = canvas!.width;
        if (this.originY > canvas!.height) this.originY = 0;
        else if (this.originY < 0) this.originY = canvas!.height;

        // Mouse Repulsion Logic
        let dx = mouseRef.current.x - this.originX;
        let dy = mouseRef.current.y - this.originY;
        let distance = Math.sqrt(dx * dx + dy * dy);
        let forceDirectionX = dx / distance;
        let forceDirectionY = dy / distance;
        let maxDistance = 150;
        let force = (maxDistance - distance) / maxDistance;
        let directionX = forceDirectionX * force * this.density;
        let directionY = forceDirectionY * force * this.density;

        if (distance < maxDistance) {
          this.x -= directionX;
          this.y -= directionY;
        } else {
          // Spring back to origin
          if (this.x !== this.originX) {
            let dx = this.x - this.originX;
            this.x -= dx / 15;
          }
          if (this.y !== this.originY) {
            let dy = this.y - this.originY;
            this.y -= dy / 15;
          }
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
      const numberOfParticles = (canvas.width * canvas.height) / 15000;
      const numberOfStardust = (canvas.width * canvas.height) / 40000;
      
      for (let i = 0; i < numberOfParticles; i++) {
        particles.push(new Particle());
      }
      for (let i = 0; i < numberOfStardust; i++) {
        stardust.push(new Particle(true));
      }
    };

    const handleGlobalClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const isInteractive = target.closest('button, a, .haptic-click, .interactive-target');
      if (isInteractive && !target.classList.contains('z-0')) return;

      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      // Add High-Fidelity Nexus Ripple
      nexusPoints.current.push({
        x,
        y,
        startTime: performance.now(),
        maxRadius: 220 + Math.random() * 100,
        color: '59, 130, 246'
      });

      // Add Cinematic Burst
      for (let i = 0; i < 20; i++) {
        const angle = Math.random() * Math.PI * 2;
        const force = Math.random() * 6 + 2;
        burstParticles.current.push({
          x,
          y,
          vx: Math.cos(angle) * force,
          vy: Math.sin(angle) * force,
          life: 1.0,
          alpha: 0.8,
          size: Math.random() * 1.5 + 0.5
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
        const duration = 1500;
        let progress = Math.max(0, Math.min(1, elapsed / duration));

        if (progress >= 1) return false;

        const ease = 1 - Math.pow(1 - progress, 5); // Quintic Out
        const radius = Math.max(0.1, point.maxRadius * ease);
        const opacity = 1 - progress;

        // Stage 1: Primary Precision Wave
        ctx.strokeStyle = `rgba(${point.color}, ${opacity * 0.3})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(point.x, point.y, radius, 0, Math.PI * 2);
        ctx.stroke();

        // Stage 2: Secondary Harmonic Wave
        if (progress > 0.08) {
          const sProgress = Math.max(0, Math.min(1, (progress - 0.08) / 0.92));
          const sEase = 1 - Math.pow(1 - sProgress, 4);
          const sRadius = Math.max(0.1, radius * 0.85 * sEase);
          ctx.strokeStyle = `rgba(${point.color}, ${opacity * 0.15})`;
          ctx.beginPath();
          ctx.arc(point.x, point.y, sRadius, 0, Math.PI * 2);
          ctx.stroke();
        }

        // Stage 3: Visual Echo
        if (progress > 0.15) {
          const eProgress = Math.max(0, Math.min(1, (progress - 0.15) / 0.85));
          const eEase = 1 - Math.pow(1 - eProgress, 3);
          const eRadius = Math.max(0.1, radius * 0.6 * eEase);
          ctx.strokeStyle = `rgba(${point.color}, ${opacity * 0.08})`;
          ctx.beginPath();
          ctx.arc(point.x, point.y, eRadius, 0, Math.PI * 2);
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
        p.vx *= 0.92; // Friction
        p.vy *= 0.92;
        p.life -= 0.012;
        p.alpha -= 0.012;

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

          if (distance < 160) {
            // Neural-Link Visual Language
            const baseAlpha = 0.08 * (1 - distance / 160);
            
            // Influence alpha by mouse proximity
            let mdx = mouseRef.current.x - (particles[a].x + particles[b].x) / 2;
            let mdy = mouseRef.current.y - (particles[a].y + particles[b].y) / 2;
            let mDist = Math.sqrt(mdx * mdx + mdy * mdy);
            let mouseInfluence = mDist < 150 ? (1 - mDist / 150) * 0.1 : 0;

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
      // Deep Obsidian Background Clear
      ctx.fillStyle = "#050505";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      
      // Draw Stardust Layer (Parallax Background)
      for (let i = 0; i < stardust.length; i++) {
        stardust[i].update();
        stardust[i].draw();
      }

      // Draw Main Particle Neural Network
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
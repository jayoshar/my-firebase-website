"use client";

import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

/**
 * @fileOverview High-fidelity Realistic Holographic Spectrum F-22 Raptor.
 * Optimizations: WebGL Pixel Ratio Capping, Memory Disposal, and Ultra-Smooth Kinetic Locking.
 */

export function Aircraft3D() {
  const containerRef = useRef<HTMLDivElement>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const aircraftRef = useRef<THREE.Group | null>(null);
  const requestRef = useRef<number>(null);

  // Interaction State
  const clickCountRef = useRef(0);
  const lastClickTimeRef = useRef(0);
  const rollRotationsRef = useRef(1);
  const clickTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  
  // Kinetic Locking & Persistence State
  const isRollingRef = useRef(false);
  const rollStartTimeRef = useRef(0);
  const rollDurationRef = useRef(950);
  const rollStartRotYRef = useRef(0);
  const persistentRotationOffsetRef = useRef(0); 

  useEffect(() => {
    if (!containerRef.current) return;

    const scene = new THREE.Scene();
    sceneRef.current = scene;

    const camera = new THREE.PerspectiveCamera(
      45, 
      containerRef.current.clientWidth / containerRef.current.clientHeight, 
      0.1, 
      1000
    );
    camera.position.z = 15;
    cameraRef.current = camera;

    const renderer = new THREE.WebGLRenderer({ 
      antialias: true, 
      alpha: true,
      powerPreference: 'high-performance',
      precision: 'highp'
    });
    renderer.setSize(containerRef.current.clientWidth, containerRef.current.clientHeight);
    // VETERAN FIX: Cap pixel ratio for high-perf retina efficiency
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    
    containerRef.current.appendChild(renderer.domElement);
    rendererRef.current = renderer;

    const aircraft = new THREE.Group();
    scene.add(aircraft);
    aircraftRef.current = aircraft;

    const createF22Geometry = () => {
      const geometry = new THREE.BufferGeometry();
      const vertices = new Float32Array([
        0, 6, 0, 0, 1.5, 0.8, -1, 1, 0.4, 1, 1, 0.4, 0, -1, 0.6,
        -4.5, -2, 0.1, 4.5, -2, 0.1, -1.5, -5, 0.1, 1.5, -5, 0.1,
        -2.5, -4.5, 2.5, 2.5, -4.5, 2.5, -0.8, -4.8, 0.2, 0.8, -4.8, 0.2,
        -0.6, -5.5, 0.1, 0.6, -5.5, 0.1, 0, -5.2, -0.2,
        -1.2, 0.5, -0.4, 1.2, 0.5, -0.4, 0, -2, -0.6,
      ]);

      const indices = [
        0, 1, 0, 2, 0, 3, 1, 2, 1, 3, 2, 3,
        1, 4, 2, 5, 3, 6, 4, 11, 4, 12,
        2, 5, 5, 7, 7, 11, 3, 6, 6, 8, 8, 12,
        11, 9, 12, 10, 9, 10, 7, 9, 8, 10,
        11, 13, 12, 14, 13, 15, 14, 15, 13, 14,
        0, 16, 0, 17, 16, 18, 17, 18, 18, 13, 18, 14
      ];

      geometry.setAttribute('position', new THREE.BufferAttribute(vertices, 3));
      geometry.setIndex(indices);

      const colors = [];
      const spectrum = [
        new THREE.Color(0x00f2ff), new THREE.Color(0x3B82F6),
        new THREE.Color(0x8b5cf6), new THREE.Color(0xf43f5e),
      ];
      
      for (let i = 0; i < vertices.length; i += 3) {
        const y = vertices[i + 1];
        const t = THREE.MathUtils.clamp((y + 5.5) / 11.5, 0, 1);
        const mixedColor = new THREE.Color();
        if (t < 0.33) mixedColor.lerpColors(spectrum[3], spectrum[2], t / 0.33);
        else if (t < 0.66) mixedColor.lerpColors(spectrum[2], spectrum[1], (t - 0.33) / 0.33);
        else mixedColor.lerpColors(spectrum[1], spectrum[0], (t - 0.66) / 0.34);
        colors.push(mixedColor.r, mixedColor.g, mixedColor.b);
      }
      geometry.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
      return geometry;
    };

    const f22Geom = createF22Geometry();
    const lineMaterial = new THREE.LineBasicMaterial({ vertexColors: true, transparent: true, opacity: 0.9 });
    const wireframe = new THREE.LineSegments(f22Geom, lineMaterial);
    aircraft.add(wireframe);

    const meshMaterial = new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, opacity: 0.08, side: THREE.DoubleSide });
    const skin = new THREE.Mesh(f22Geom, meshMaterial);
    aircraft.add(skin);

    const handleResize = () => {
      if (!containerRef.current || !cameraRef.current || !rendererRef.current) return;
      const width = containerRef.current.clientWidth;
      const height = containerRef.current.clientHeight;
      cameraRef.current.aspect = width / height;
      cameraRef.current.updateProjectionMatrix();
      rendererRef.current.setSize(width, height);
    };
    window.addEventListener('resize', handleResize);

    let mouseX = 0;
    let mouseY = 0;
    const handleMouseMove = (e: MouseEvent) => {
      mouseX = (e.clientX / window.innerWidth) - 0.5;
      mouseY = (e.clientY / window.innerHeight) - 0.5;
    };
    window.addEventListener('mousemove', handleMouseMove);

    const startRoll = (rotations: number, duration: number, multiplier: number) => {
      if (!aircraftRef.current) return;
      isRollingRef.current = true;
      rollStartTimeRef.current = performance.now();
      rollDurationRef.current = duration;
      rollRotationsRef.current = rotations;
      rollStartRotYRef.current = aircraftRef.current.rotation.y;
      window.dispatchEvent(new CustomEvent('aircraft-roll', { 
        detail: { duration: duration, multiplier: multiplier } 
      }));
    };

    const handleMouseClick = () => {
      const now = performance.now();
      const timeDiff = now - lastClickTimeRef.current;
      
      if (clickTimeoutRef.current) clearTimeout(clickTimeoutRef.current);

      if (timeDiff < 400) clickCountRef.current++;
      else clickCountRef.current = 1;
      lastClickTimeRef.current = now;

      if (clickCountRef.current === 3) {
        startRoll(15, 4500, 85);
        clickCountRef.current = 0;
      } else {
        clickTimeoutRef.current = setTimeout(() => {
          if (clickCountRef.current === 1 && !isRollingRef.current) {
            startRoll(1, 950, 22);
          } else if (clickCountRef.current === 2 && !isRollingRef.current) {
            startRoll(2, 1800, 38);
          }
          clickCountRef.current = 0;
        }, 250);
      }
    };
    
    containerRef.current.addEventListener('click', handleMouseClick);

    const clock = new THREE.Clock();
    const animate = (time: number) => {
      const elapsedTime = clock.getElapsedTime();
      
      if (aircraftRef.current) {
        // High-precision floating motion
        aircraftRef.current.position.y = Math.sin(elapsedTime * 1.5) * 0.25;
        aircraftRef.current.rotation.z = Math.sin(elapsedTime * 1.1) * 0.04;

        const baseRotX = -Math.PI * 0.05 + (mouseY * 0.4);
        const baseRotY = persistentRotationOffsetRef.current + (mouseX * 0.6);
        let targetRotY = baseRotY;

        if (isRollingRef.current) {
          const elapsedRoll = time - rollStartTimeRef.current;
          const progress = Math.min(elapsedRoll / rollDurationRef.current, 1);
          
          // Smooth quintic in-out easing for "butter" feel
          const p = progress < 0.5 
            ? 16 * Math.pow(progress, 5) 
            : 1 - Math.pow(-2 * progress + 2, 5) / 2;

          targetRotY = rollStartRotYRef.current + (p * Math.PI * 2 * rollRotationsRef.current);
          
          if (progress >= 1) {
            isRollingRef.current = false;
            persistentRotationOffsetRef.current += Math.PI * 2 * rollRotationsRef.current;
            rollRotationsRef.current = 1;
          }
        }

        // Industry standard fluent lerp factors for zero-lag interaction
        aircraftRef.current.rotation.x = THREE.MathUtils.lerp(aircraftRef.current.rotation.x, baseRotX, 0.12);
        const lerpSpeed = isRollingRef.current ? 1 : 0.08;
        aircraftRef.current.rotation.y = THREE.MathUtils.lerp(aircraftRef.current.rotation.y, targetRotY, lerpSpeed);
      }

      if (rendererRef.current && sceneRef.current && cameraRef.current) {
        rendererRef.current.render(sceneRef.current, cameraRef.current);
      }
      requestRef.current = requestAnimationFrame(animate);
    };
    requestRef.current = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      if (containerRef.current) containerRef.current.removeEventListener('click', handleMouseClick);
      if (clickTimeoutRef.current) clearTimeout(clickTimeoutRef.current);
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
      
      // MEMORY DISPOSAL: Prevent critical leaks
      f22Geom.dispose();
      lineMaterial.dispose();
      meshMaterial.dispose();
      
      if (rendererRef.current) {
        rendererRef.current.dispose();
        rendererRef.current.forceContextLoss();
      }
    };
  }, []);

  return (
    <div 
      className="relative w-full h-full flex items-center justify-center will-change-transform"
      aria-label="Interactive 3D Stealth Aircraft symbolizing precision engineering"
      role="img"
    >
      <div ref={containerRef} className="w-full h-full cursor-pointer pointer-events-auto" />
      <div className="absolute inset-0 pointer-events-none border border-primary/5 rounded-[12px]">
        <div className="absolute top-4 left-4 font-mono text-[9px] text-primary/60 uppercase tracking-[0.3em]">
          CORESYS_V5: SPECTRUM_ACTIVE
        </div>
      </div>
    </div>
  );
}

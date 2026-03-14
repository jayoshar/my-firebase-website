"use client";

import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

/**
 * @fileOverview High-fidelity Realistic Holographic Spectrum F-22 Raptor.
 * Color Theme: Cybernetic Cobalt (Electric Blue, Cyan, Deep Violet).
 * Optimized for rhythmic rotation and zero-jitter performance.
 */

export function Aircraft3D() {
  const containerRef = useRef<HTMLDivElement>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const aircraftRef = useRef<THREE.Group | null>(null);
  const requestRef = useRef<number>(null);

  // Kinetic State - Target-based rotation for rhythmic landing
  const isSpinningRef = useRef(false);
  const spinStartTimeRef = useRef(0);
  const spinDurationRef = useRef(1200); // 1.2s for a full satisfying roll
  const currentRotationRef = useRef(0);
  const targetRotationRef = useRef(0);
  const lastBaseRotationRef = useRef(0);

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
    
    // Performance Lock: Cap pixel ratio for fluid 90FPS+ experience
    const dpr = typeof window !== 'undefined' ? window.devicePixelRatio : 1;
    renderer.setPixelRatio(Math.min(dpr, 2));
    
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
        new THREE.Color(0x3b82f6), // Cobalt Blue
        new THREE.Color(0x06b6d4), // Cyan
        new THREE.Color(0x8b5cf6), // Violet
        new THREE.Color(0x1e3a8a), // Deep Space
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

    const meshMaterial = new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, opacity: 0.1, side: THREE.DoubleSide });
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

    const handleMouseClick = () => {
      if (isSpinningRef.current) return; // Maintain rhythm: one spin at a time
      isSpinningRef.current = true;
      spinStartTimeRef.current = performance.now();
      targetRotationRef.current += Math.PI * 2; // Always a full 360 rhythmic rotation
    };
    
    containerRef.current.addEventListener('click', handleMouseClick);

    const clock = new THREE.Clock();
    const animate = (time: number) => {
      const elapsedTime = clock.getElapsedTime();
      
      if (aircraftRef.current) {
        // Subtle rhythmic floating
        aircraftRef.current.position.y = Math.sin(elapsedTime * 1.5) * 0.2;
        aircraftRef.current.rotation.z = Math.sin(elapsedTime * 1.1) * 0.03;

        // Base hover rotation tracking
        const baseRotX = -Math.PI * 0.05 + (mouseY * 0.4);
        const baseRotY = mouseX * 0.6;
        
        if (isSpinningRef.current) {
          const elapsedSpin = time - spinStartTimeRef.current;
          const progress = Math.min(elapsedSpin / spinDurationRef.current, 1);
          
          // Smooth rhythmic quintic easing for perfect landing
          const easedProgress = progress < 0.5 
            ? 16 * Math.pow(progress, 5) 
            : 1 - Math.pow(-2 * progress + 2, 5) / 2;

          // Interpolate only the spin component
          const currentSpin = lastBaseRotationRef.current + (easedProgress * (targetRotationRef.current - lastBaseRotationRef.current));
          aircraftRef.current.rotation.y = currentSpin + baseRotY;

          if (progress >= 1) {
            isSpinningRef.current = false;
            lastBaseRotationRef.current = targetRotationRef.current;
          }
        } else {
          // Normal state: lerp base rotation for zero jitter
          aircraftRef.current.rotation.y = THREE.MathUtils.lerp(aircraftRef.current.rotation.y, lastBaseRotationRef.current + baseRotY, 0.08);
        }

        aircraftRef.current.rotation.x = THREE.MathUtils.lerp(aircraftRef.current.rotation.x, baseRotX, 0.08);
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
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
      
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
      aria-label="Rhythmic 3D Interactive Aircraft"
    >
      <div ref={containerRef} className="w-full h-full cursor-pointer pointer-events-auto" />
      <div className="absolute inset-0 pointer-events-none border border-primary/5 rounded-[12px]">
        <div className="absolute top-4 left-4 font-mono text-[8px] md:text-[9px] text-primary/60 uppercase tracking-[0.3em]">
          AVIONICS_SYNC: RYTHMIC_V4
        </div>
      </div>
    </div>
  );
}

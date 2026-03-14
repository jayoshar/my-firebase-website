"use client";

import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

/**
 * @fileOverview High-fidelity Realistic Holographic Spectrum F-22 Raptor.
 * Updated with a Kinetic Momentum Accumulator for rhythmic, stacked spinning.
 * Color Theme: Cybernetic Cobalt.
 */

export function Aircraft3D() {
  const containerRef = useRef<HTMLDivElement>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const aircraftRef = useRef<THREE.Group | null>(null);
  const requestRef = useRef<number>(null);

  // Kinetic State - Cumulative rotation for stacked rhythmic spinning
  const targetRotationYRef = useRef(0);
  const currentRotationYRef = useRef(0);
  const lastTimeRef = useRef(0);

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
        new THREE.Color(0x3b82f6),
        new THREE.Color(0x06b6d4),
        new THREE.Color(0x8b5cf6),
        new THREE.Color(0x1e3a8a),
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

    // Multi-click Accumulator Logic
    const handleMouseClick = () => {
      // Stack exactly one full 360 rotation (2*PI) per click
      targetRotationYRef.current += Math.PI * 2;
    };
    
    containerRef.current.addEventListener('click', handleMouseClick);

    const animate = (time: number) => {
      if (lastTimeRef.current === 0) lastTimeRef.current = time;
      const deltaTime = (time - lastTimeRef.current) / 1000;
      lastTimeRef.current = time;

      if (aircraftRef.current) {
        // 1. Subtle rhythmic floating (always active)
        const floatingY = Math.sin(time * 0.0015) * 0.2;
        const floatingZ = Math.sin(time * 0.0011) * 0.03;
        aircraftRef.current.position.y = floatingY;
        aircraftRef.current.rotation.z = floatingZ;

        // 2. Base hover tilt from mouse (always active)
        const baseRotX = -Math.PI * 0.05 + (mouseY * 0.4);
        const baseRotY = mouseX * 0.6;
        
        // 3. Stacked Rotation Momentum Logic
        // Calculate the "gap" to our target.
        const gap = targetRotationYRef.current - currentRotationYRef.current;
        
        // If there's a gap (spinning requested)
        if (Math.abs(gap) > 0.001) {
          // Dynamic speed based on stacked clicks.
          // If clicked 3+ times, the gap will be > 6*PI, keeping it spinning longer.
          // Using a high-precision lerp for zero jitter and rhythmic landing.
          const lerpFactor = 0.08; 
          currentRotationYRef.current += gap * lerpFactor;
        } else {
          // Snap once close enough to zero to prevent microscopic jitter
          currentRotationYRef.current = targetRotationYRef.current;
        }

        // Apply final orientation: Stacked Rotation + Mouse Follow
        aircraftRef.current.rotation.y = currentRotationYRef.current + baseRotY;
        
        // Smooth tilt interpolation
        aircraftRef.current.rotation.x = THREE.MathUtils.lerp(aircraftRef.current.rotation.x, baseRotX, 0.1);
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
      aria-label="Stacked Kinetic 3D Interactive Aircraft"
    >
      <div ref={containerRef} className="w-full h-full cursor-pointer pointer-events-auto" />
      <div className="absolute inset-0 pointer-events-none border border-primary/5 rounded-[12px]">
        <div className="absolute top-4 left-4 font-mono text-[8px] md:text-[9px] text-primary/60 uppercase tracking-[0.3em]">
          AVIONICS_SYNC: KINETIC_MOMENTUM_V2
        </div>
      </div>
    </div>
  );
}

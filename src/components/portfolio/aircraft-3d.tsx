"use client";

import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

/**
 * @fileOverview High-fidelity Realistic Holographic Spectrum F-22 Raptor.
 * Features: Precision stealth geometry, locked-axis rotation, and physics-based hovering.
 * Optimized for single-click 360-degree rotation and triple-tap Overdrive.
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
  
  // Kinetic Locking State
  const isRollingRef = useRef(false);
  const rollStartTimeRef = useRef(0);
  const rollDurationRef = useRef(950);
  const rollStartRotYRef = useRef(0);

  useEffect(() => {
    if (!containerRef.current) return;

    // --- Scene Setup ---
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

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(containerRef.current.clientWidth, containerRef.current.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    containerRef.current.appendChild(renderer.domElement);
    rendererRef.current = renderer;

    // --- Aircraft Construction (Procedural F-22 Raptor) ---
    const aircraft = new THREE.Group();
    scene.add(aircraft);
    aircraftRef.current = aircraft;

    const createF22Geometry = () => {
      const geometry = new THREE.BufferGeometry();
      
      const vertices = new Float32Array([
        // Nose / Fuselage
        0, 6, 0,          // 0: Nose Tip
        0, 1.5, 0.8,      // 1: Cockpit Top
        -1, 1, 0.4,       // 2: Cockpit L
        1, 1, 0.4,        // 3: Cockpit R
        0, -1, 0.6,       // 4: Mid Fuselage Top
        
        // Wings
        -4.5, -2, 0.1,    // 5: Left Wing Tip
        4.5, -2, 0.1,     // 6: Right Wing Tip
        -1.5, -5, 0.1,    // 7: Left Aft Wing/Engine
        1.5, -5, 0.1,     // 8: Right Aft Wing/Engine
        
        // Stabilizers
        -2.5, -4.5, 2.5,  // 9: Left Tail Top
        2.5, -4.5, 2.5,   // 10: Right Tail Top
        -0.8, -4.8, 0.2,  // 11: Left Tail Base
        0.8, -4.8, 0.2,   // 12: Right Tail Base
        
        // Engines
        -0.6, -5.5, 0.1,  // 13: Left Engine
        0.6, -5.5, 0.1,   // 14: Right Engine
        0, -5.2, -0.2,    // 15: Engine Center Aft
        
        // Underbody
        -1.2, 0.5, -0.4,  // 16: Left Intake
        1.2, 0.5, -0.4,   // 17: Right Intake
        0, -2, -0.6,      // 18: Belly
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
        new THREE.Color(0x00f2ff), // Cyan
        new THREE.Color(0x3B82F6), // Blue
        new THREE.Color(0x8b5cf6), // Purple
        new THREE.Color(0xf43f5e), // Rose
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

    const lineMaterial = new THREE.LineBasicMaterial({
      vertexColors: true,
      transparent: true,
      opacity: 0.9,
    });
    const wireframe = new THREE.LineSegments(f22Geom, lineMaterial);
    aircraft.add(wireframe);

    const meshMaterial = new THREE.MeshBasicMaterial({
      vertexColors: true,
      transparent: true,
      opacity: 0.08,
      side: THREE.DoubleSide
    });
    const skin = new THREE.Mesh(f22Geom, meshMaterial);
    aircraft.add(skin);

    // --- Animation & Interaction ---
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
      const now = performance.now();
      const timeDiff = now - lastClickTimeRef.current;
      
      if (clickTimeoutRef.current) clearTimeout(clickTimeoutRef.current);

      if (timeDiff < 400) {
        clickCountRef.current++;
      } else {
        clickCountRef.current = 1;
      }
      lastClickTimeRef.current = now;

      if (clickCountRef.current === 3) {
        // OVERDRIVE MODE (Instant Trigger)
        isRollingRef.current = true;
        rollStartTimeRef.current = performance.now();
        rollDurationRef.current = 3500;
        rollRotationsRef.current = 10;
        rollStartRotYRef.current = aircraft.rotation.y;
        window.dispatchEvent(new CustomEvent('aircraft-roll', { 
          detail: { duration: rollDurationRef.current, multiplier: 75 } 
        }));
        clickCountRef.current = 0;
      } else {
        // Standard Roll (Wait for potential triple)
        clickTimeoutRef.current = setTimeout(() => {
          if (clickCountRef.current === 1 && !isRollingRef.current) {
            isRollingRef.current = true;
            rollStartTimeRef.current = performance.now();
            rollDurationRef.current = 950;
            rollRotationsRef.current = 1;
            rollStartRotYRef.current = aircraft.rotation.y;
            window.dispatchEvent(new CustomEvent('aircraft-roll', { 
              detail: { duration: rollDurationRef.current, multiplier: 22 } 
            }));
          }
          clickCountRef.current = 0;
        }, 220);
      }
    };
    
    containerRef.current.addEventListener('click', handleMouseClick);

    const clock = new THREE.Clock();
    const animate = (time: number) => {
      const elapsedTime = clock.getElapsedTime();
      
      if (aircraftRef.current) {
        // Hover Physics
        aircraftRef.current.position.y = Math.sin(elapsedTime * 1.5) * 0.25;
        aircraftRef.current.rotation.z = Math.sin(elapsedTime * 1.1) * 0.04;

        // Base Tracking
        const baseRotX = -Math.PI * 0.05 + (mouseY * 0.4);
        const baseRotY = mouseX * 0.6;
        let targetRotY = baseRotY;

        if (isRollingRef.current) {
          const elapsedRoll = time - rollStartTimeRef.current;
          const progress = Math.min(elapsedRoll / rollDurationRef.current, 1);
          
          // Kinetic Easing (Quintic In-Out)
          const p = progress < 0.5 
            ? 16 * Math.pow(progress, 5) 
            : 1 - Math.pow(-2 * progress + 2, 5) / 2;

          // Perform rotation relative to the STARTING point to avoid mouse drift during spin
          targetRotY = rollStartRotYRef.current + (p * Math.PI * 2 * rollRotationsRef.current);
          
          if (progress >= 1) {
            isRollingRef.current = false;
            rollRotationsRef.current = 1;
          }
        }

        aircraftRef.current.rotation.x = THREE.MathUtils.lerp(aircraftRef.current.rotation.x, baseRotX, 0.08);
        
        // When not rolling, smoothly follow mouse. When rolling, stick to the physics curve.
        const lerpSpeed = isRollingRef.current ? 1 : 0.15;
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
      if (rendererRef.current) rendererRef.current.dispose();
    };
  }, []);

  return (
    <div className="relative w-full h-full flex items-center justify-center">
      <div ref={containerRef} className="w-full h-full cursor-pointer" />
      <div className="absolute inset-0 pointer-events-none border border-primary/5 rounded-[12px]">
        <div className="absolute top-4 left-4 font-mono text-[9px] text-primary/60 uppercase tracking-[0.3em]">
          CORESYS_V5: SPECTRUM_ACTIVE
        </div>
      </div>
    </div>
  );
}

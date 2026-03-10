"use client";

import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

/**
 * @fileOverview High-fidelity Realistic Gradient Outline F-22 Raptor.
 * Features: Precision stealth geometry, vertex-color gradient, 
 * and physics-based hovering/interaction.
 */

export function Aircraft3D() {
  const containerRef = useRef<HTMLDivElement>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const aircraftRef = useRef<THREE.Group | null>(null);
  const requestRef = useRef<number>(null);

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

    // High-fidelity vertices for a realistic F-22 Raptor silhouette
    const createF22Geometry = () => {
      const geometry = new THREE.BufferGeometry();
      
      // Detailed vertices for F-22 Raptor faceted stealth geometry
      const vertices = new Float32Array([
        // Nose / Fuselage
        0, 6, 0,          // 0: Nose Tip
        0, 1.5, 0.8,      // 1: Cockpit Top
        -1, 1, 0.4,       // 2: Cockpit L
        1, 1, 0.4,        // 3: Cockpit R
        0, -1, 0.6,       // 4: Mid Fuselage Top
        
        // Wings (The signature Diamond planform)
        -4.5, -2, 0.1,    // 5: Left Wing Tip
        4.5, -2, 0.1,     // 6: Right Wing Tip
        -1.5, -5, 0.1,    // 7: Left Aft Wing/Engine
        1.5, -5, 0.1,     // 8: Right Aft Wing/Engine
        
        // Stabilizers (Tails - Canted at 27 degrees)
        -2.5, -4.5, 2.5,  // 9: Left Tail Top
        2.5, -4.5, 2.5,   // 10: Right Tail Top
        -0.8, -4.8, 0.2,  // 11: Left Tail Base
        0.8, -4.8, 0.2,   // 12: Right Tail Base
        
        // Engine Nozzles (Thrust Vectoring Shape)
        -0.6, -5.5, 0.1,  // 13: Left Engine
        0.6, -5.5, 0.1,   // 14: Right Engine
        0, -5.2, -0.2,    // 15: Engine Center Aft
        
        // Underbody / Intakes
        -1.2, 0.5, -0.4,  // 16: Left Intake
        1.2, 0.5, -0.4,   // 17: Right Intake
        0, -2, -0.6,      // 18: Belly
      ]);

      const indices = [
        // Nose to Cockpit
        0, 1, 0, 2, 0, 3, 1, 2, 1, 3, 2, 3,
        // Fuselage
        1, 4, 2, 5, 3, 6, 4, 11, 4, 12,
        // Wings
        2, 5, 5, 7, 7, 11, 3, 6, 6, 8, 8, 12,
        // Canted Tails
        11, 9, 12, 10, 9, 10, 7, 9, 8, 10,
        // Engines
        11, 13, 12, 14, 13, 15, 14, 15, 13, 14,
        // Underside
        0, 16, 0, 17, 16, 18, 17, 18, 18, 13, 18, 14
      ];

      geometry.setAttribute('position', new THREE.BufferAttribute(vertices, 3));
      geometry.setIndex(indices);

      // Create Gradient Colors based on Y position (Nose to Tail)
      const colors = [];
      const colorStart = new THREE.Color(0x3B82F6); // Neon Blue
      const colorEnd = new THREE.Color(0xffffff);   // Pure White
      
      for (let i = 0; i < vertices.length; i += 3) {
        const y = vertices[i + 1];
        const t = THREE.MathUtils.clamp((y + 6) / 12, 0, 1); // Normalized Y from -6 to 6
        const mixedColor = new THREE.Color().lerpColors(colorStart, colorEnd, t);
        colors.push(mixedColor.r, mixedColor.g, mixedColor.b);
      }
      geometry.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));

      return geometry;
    };

    const f22Geom = createF22Geometry();

    // Material: Thin, precise gradient outline
    const lineMaterial = new THREE.LineBasicMaterial({
      vertexColors: true,
      transparent: true,
      opacity: 0.7,
      linewidth: 1, 
    });

    const wireframe = new THREE.LineSegments(f22Geom, lineMaterial);
    aircraft.add(wireframe);

    // Subtle "Skin" for volume (Very low opacity)
    const meshMaterial = new THREE.MeshBasicMaterial({
      color: 0x3B82F6,
      transparent: true,
      opacity: 0.03,
      side: THREE.DoubleSide
    });
    const skin = new THREE.Mesh(f22Geom, meshMaterial);
    aircraft.add(skin);

    // Initial orientation: Pointing UP
    aircraft.rotation.x = -Math.PI * 0.05;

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

    // Mouse movement for parallax
    let mouseX = 0;
    let mouseY = 0;
    const handleMouseMove = (e: MouseEvent) => {
      mouseX = (e.clientX / window.innerWidth) - 0.5;
      mouseY = (e.clientY / window.innerHeight) - 0.5;
    };
    window.addEventListener('mousemove', handleMouseMove);

    // Click for Barrel Roll
    let isRolling = false;
    let rollStartTime = 0;
    const duration = 1200; // ms

    const handleMouseClick = () => {
      if (!isRolling) {
        isRolling = true;
        rollStartTime = performance.now();
        // Dispatch event for skill badges synchronization
        window.dispatchEvent(new CustomEvent('aircraft-roll', { detail: { duration } }));
      }
    };
    containerRef.current.addEventListener('click', handleMouseClick);

    const clock = new THREE.Clock();
    const animate = (time: number) => {
      const elapsedTime = clock.getElapsedTime();
      
      if (aircraftRef.current) {
        // Idle Hover (Aerodynamic Sine)
        aircraftRef.current.position.y = Math.sin(elapsedTime * 1.2) * 0.2;
        aircraftRef.current.rotation.z = Math.sin(elapsedTime * 0.8) * 0.03;

        // Base Target Rotation (Parallax)
        const baseRotX = -Math.PI * 0.05 + (mouseY * 0.3);
        const baseRotY = mouseX * 0.5;
        
        let targetRotY = baseRotY;

        // Barrel Roll Interaction
        if (isRolling) {
          const elapsed = time - rollStartTime;
          const progress = Math.min(elapsed / duration, 1);
          
          // Easing function (Quintic)
          const p = progress < 0.5 
            ? 16 * Math.pow(progress, 5) 
            : 1 - Math.pow(-2 * progress + 2, 5) / 2;

          targetRotY = baseRotY + (p * Math.PI * 2);
          
          if (progress >= 1) {
            isRolling = false;
          }
        }

        aircraftRef.current.rotation.x = THREE.MathUtils.lerp(aircraftRef.current.rotation.x, baseRotX, 0.05);
        aircraftRef.current.rotation.y = THREE.MathUtils.lerp(aircraftRef.current.rotation.y, targetRotY, 0.1);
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
      if (rendererRef.current) rendererRef.current.dispose();
    };
  }, []);

  return (
    <div className="relative w-full h-full flex items-center justify-center">
      <div ref={containerRef} className="w-full h-full cursor-pointer" />
      <div className="absolute inset-0 pointer-events-none border border-primary/5 rounded-[12px]">
        <div className="absolute top-4 left-4 font-mono text-[9px] text-primary/40 uppercase tracking-[0.3em]">
          SYSTEM_CORE: STEALTH_VECTOR_V3
        </div>
      </div>
    </div>
  );
}
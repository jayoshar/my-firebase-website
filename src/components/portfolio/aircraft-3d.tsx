"use client";

import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

/**
 * @fileOverview High-fidelity Gradient Wireframe F-22 Raptor.
 * Features: Ultra-thin technical outline, vertex-color gradient, 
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

    // --- Aircraft Construction (Procedural F-22 Wireframe) ---
    const aircraft = new THREE.Group();
    scene.add(aircraft);
    aircraftRef.current = aircraft;

    // Create custom geometry for F-22 silhouette
    const createF22Geometry = () => {
      const geometry = new THREE.BufferGeometry();
      
      // Precision vertices for F-22 Raptor silhouette
      const vertices = new Float32Array([
        // Fuselage / Nose
        0, 5, 0,        // 0: Nose Tip
        -0.8, 1, 0.4,   // 1: Cockpit L
        0.8, 1, 0.4,    // 2: Cockpit R
        0, 1.2, 0.7,    // 3: Cockpit Top
        
        // Wings
        -4.5, -1.8, 0,  // 4: Left Wing Tip
        4.5, -1.8, 0,   // 5: Right Wing Tip
        -1.2, -4.5, 0,  // 6: Left Aft Body
        1.2, -4.5, 0,   // 7: Right Aft Body
        
        // Stabilizers (Tails)
        -2.2, -4.2, 2.2,// 8: Left Tail Top
        2.2, -4.2, 2.2, // 9: Right Tail Top
        -0.8, -4.5, 0.2, // 10: Left Tail Base
        0.8, -4.5, 0.2,  // 11: Right Tail Base
        
        // Engine Nozzles
        -0.5, -4.8, 0.1, // 12
        0.5, -4.8, 0.1,  // 13
        0, -4.6, -0.3,   // 14 Bottom
        
        // Underside detailing
        0, -1, -0.5,    // 15: Center Belly
      ]);

      const indices = [
        // Nose/Cockpit
        0, 1, 0, 2, 0, 3, 1, 3, 2, 3, 1, 2,
        // Wings
        1, 4, 2, 5, 4, 6, 5, 7, 6, 7,
        // Tails
        6, 10, 7, 11, 10, 8, 11, 9, 8, 9,
        // Rear/Engines
        6, 12, 7, 13, 12, 13, 12, 14, 13, 14
      ];

      geometry.setAttribute('position', new THREE.BufferAttribute(vertices, 3));
      geometry.setIndex(indices);

      // Create Gradient Colors based on Y position
      const colors = [];
      const color1 = new THREE.Color(0x3B82F6); // Blue
      const color2 = new THREE.Color(0xffffff); // White
      
      for (let i = 0; i < vertices.length; i += 3) {
        const y = vertices[i + 1];
        const t = (y + 5) / 10; // Normalized Y
        const mixedColor = new THREE.Color().lerpColors(color1, color2, t);
        colors.push(mixedColor.r, mixedColor.g, mixedColor.b);
      }
      geometry.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));

      return geometry;
    };

    const f22Geom = createF22Geometry();

    // Material: Thin Gradient Wireframe
    const lineMaterial = new THREE.LineBasicMaterial({
      vertexColors: true,
      transparent: true,
      opacity: 0.6,
      linewidth: 1, // Note: WebGL implementation of linewidth is usually fixed at 1
    });

    const wireframe = new THREE.LineSegments(f22Geom, lineMaterial);
    aircraft.add(wireframe);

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

        // Mouse Parallax
        const targetRotX = -Math.PI * 0.05 + (mouseY * 0.3);
        const targetRotY = mouseX * 0.5;
        
        aircraftRef.current.rotation.x = THREE.MathUtils.lerp(aircraftRef.current.rotation.x, targetRotX, 0.05);
        aircraftRef.current.rotation.y = THREE.MathUtils.lerp(aircraftRef.current.rotation.y, targetRotY, 0.05);

        // Barrel Roll Interaction (Immutable fix)
        if (isRolling) {
          const elapsed = time - rollStartTime;
          const progress = Math.min(elapsed / duration, 1);
          
          // Easing function (Quintic)
          const p = progress < 0.5 
            ? 16 * progress * progress * progress * progress * progress 
            : 1 - Math.pow(-2 * progress + 2, 5) / 2;

          aircraftRef.current.rotation.y += p * Math.PI * 2;
          
          if (progress >= 1) {
            isRolling = false;
          }
        }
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
          SYSTEM_CORE: STEALTH_VECTOR_V2
        </div>
      </div>
    </div>
  );
}

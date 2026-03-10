
"use client";

import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

/**
 * @fileOverview Hyper-realistic 3D F-22 Raptor Stealth Centerpiece.
 * Features: Faceted stealth geometry, iridescent gradient materials, 
 * wireframe technical overlay, and physics-based hovering.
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

    // --- Aircraft Construction (Procedural F-22 Shape) ---
    const aircraft = new THREE.Group();
    scene.add(aircraft);
    aircraftRef.current = aircraft;

    // Create custom geometry for F-22 silhouette
    const createF22Geometry = () => {
      const geometry = new THREE.BufferGeometry();
      
      // Basic Faceted Points for F-22 Raptor
      const vertices = new Float32Array([
        // Fuselage / Nose
        0, 5, 0,      // 0: Nose Tip
        -1, 1, 0.5,   // 1: Cockpit L
        1, 1, 0.5,    // 2: Cockpit R
        0, 1, 0.8,    // 3: Cockpit Top
        
        // Wings
        -4.5, -2, 0,  // 4: Left Wing Tip
        4.5, -2, 0,   // 5: Right Wing Tip
        -1.2, -4.5, 0,// 6: Left Aft Body
        1.2, -4.5, 0, // 7: Right Aft Body
        
        // Stabilizers (Tails)
        -2.2, -4.2, 2,// 8: Left Tail Top
        2.2, -4.2, 2, // 9: Right Tail Top
        -0.8, -4.5, 0.2, // 10: Left Tail Base
        0.8, -4.5, 0.2,  // 11: Right Tail Base
        
        // Engine Nozzles
        -0.5, -4.8, 0.1, // 12
        0.5, -4.8, 0.1,  // 13
        0, -4.6, -0.3    // 14 Bottom
      ]);

      const indices = [
        // Nose/Cockpit
        0, 1, 3,  0, 3, 2,  1, 6, 3,  2, 3, 7,
        // Wings
        1, 4, 6,  2, 7, 5,
        // Tails
        6, 8, 10, 7, 11, 9,
        // Rear/Engines
        6, 12, 14, 7, 14, 13, 12, 13, 14
      ];

      geometry.setAttribute('position', new THREE.BufferAttribute(vertices, 3));
      geometry.setIndex(indices);
      geometry.computeVertexNormals();
      return geometry;
    };

    const f22Geom = createF22Geometry();

    // Material 1: Iridescent Solid
    const bodyMaterial = new THREE.MeshStandardMaterial({
      color: 0x3B82F6,
      emissive: 0x1e3a8a,
      emissiveIntensity: 0.5,
      roughness: 0.1,
      metalness: 0.9,
      transparent: true,
      opacity: 0.8,
      flatShading: true
    });

    // Material 2: Technical Wireframe
    const wireframeMaterial = new THREE.MeshBasicMaterial({
      color: 0x60a5fa,
      wireframe: true,
      transparent: true,
      opacity: 0.4
    });

    const mesh = new THREE.Mesh(f22Geom, bodyMaterial);
    const wire = new THREE.Mesh(f22Geom, wireframeMaterial);
    aircraft.add(mesh);
    aircraft.add(wire);

    // Initial orientation: Pointing UP
    aircraft.rotation.x = -Math.PI * 0.05;

    // --- Lighting ---
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.2);
    scene.add(ambientLight);

    const mainLight = new THREE.DirectionalLight(0xffffff, 2);
    mainLight.position.set(5, 10, 5);
    scene.add(mainLight);

    const accentLight = new THREE.PointLight(0x3B82F6, 5, 20);
    accentLight.position.set(-5, 5, 5);
    scene.add(accentLight);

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
    let rollProgress = 0;
    const handleMouseClick = () => {
      if (!isRolling) {
        isRolling = true;
        rollProgress = 0;
      }
    };
    containerRef.current.addEventListener('click', handleMouseClick);

    const clock = new THREE.Clock();
    const animate = () => {
      const elapsedTime = clock.getElapsedTime();
      
      if (aircraftRef.current) {
        // Idle Hover (Sine Wave)
        aircraftRef.current.position.y = Math.sin(elapsedTime * 1.5) * 0.3;
        aircraftRef.current.rotation.z = Math.sin(elapsedTime * 1.2) * 0.05;

        // Mouse Parallax (Follow cursor)
        const targetRotX = -Math.PI * 0.05 + (mouseY * 0.5);
        const targetRotY = mouseX * 0.8;
        
        aircraftRef.current.rotation.x = THREE.MathUtils.lerp(aircraftRef.current.rotation.x, targetRotX, 0.05);
        aircraftRef.current.rotation.y = THREE.MathUtils.lerp(aircraftRef.current.rotation.y, targetRotY, 0.05);

        // Barrel Roll Interaction
        if (isRolling) {
          rollProgress += 0.02;
          const t = rollProgress < 0.5 ? 8 * Math.pow(rollProgress, 4) : 1 - Math.pow(-2 * rollProgress + 2, 4) / 2;
          aircraftRef.current.rotation.y += t * Math.PI * 2;
          
          if (rollProgress >= 1) {
            isRolling = false;
            rollProgress = 0;
          }
        }
      }

      if (rendererRef.current && sceneRef.current && cameraRef.current) {
        rendererRef.current.render(sceneRef.current, cameraRef.current);
      }
      requestRef.current = requestAnimationFrame(animate);
    };
    animate();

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
        <div className="absolute top-4 left-4 font-mono text-[10px] text-primary/30 uppercase tracking-widest">
          SYSTEM: F22_RAPTOR_STEALTH_CORE
        </div>
      </div>
    </div>
  );
}

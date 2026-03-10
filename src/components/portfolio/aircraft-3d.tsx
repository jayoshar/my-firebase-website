"use client";

import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

/**
 * @fileOverview High-fidelity 3D F-22 Raptor stealth fighter.
 * Features: Faceted stealth geometry, RAM coating materials, iridescent canopy, 
 * and dynamic lighting with mouse-parallax interaction.
 */

export function Aircraft3D() {
  const containerRef = useRef<HTMLDivElement>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const aircraftRef = useRef<THREE.Group | null>(null);
  const shadowRef = useRef<THREE.Mesh | null>(null);
  const mouse = useRef({ x: 0, y: 0 });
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
    camera.position.set(0, 1, 8);
    cameraRef.current = camera;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(containerRef.current.clientWidth, containerRef.current.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    containerRef.current.appendChild(renderer.domElement);
    rendererRef.current = renderer;

    // --- High-Performance Lighting ---
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.2);
    scene.add(ambientLight);

    // Key Light
    const keyLight = new THREE.DirectionalLight(0xffffff, 2);
    keyLight.position.set(5, 5, 5);
    scene.add(keyLight);

    // Rim Lighting (Cyan/Blue)
    const rimLight1 = new THREE.PointLight(0x3B82F6, 15, 20);
    rimLight1.position.set(-5, 2, -5);
    scene.add(rimLight1);

    const rimLight2 = new THREE.PointLight(0x8b5cf6, 10, 20);
    rimLight2.position.set(5, -2, -5);
    scene.add(rimLight2);

    // --- Materials ---
    // Stealth RAM Coating (Graphite Grey)
    const ramMaterial = new THREE.MeshPhysicalMaterial({
      color: 0x222222,
      metalness: 0.8,
      roughness: 0.3,
      clearcoat: 0.1,
      clearcoatRoughness: 0.1,
      flatShading: false,
    });

    // Iridescent Canopy (Indium Tin Oxide)
    const canopyMaterial = new THREE.MeshPhysicalMaterial({
      color: 0xffcc33,
      metalness: 1.0,
      roughness: 0.1,
      transmission: 0.2,
      thickness: 0.5,
      iridescence: 1.0,
      iridescenceIOR: 1.5,
      reflectivity: 1.0,
    });

    // Titanium Exhaust
    const exhaustMaterial = new THREE.MeshPhysicalMaterial({
      color: 0x444444,
      metalness: 1.0,
      roughness: 0.5,
      emissive: 0x3B82F6,
      emissiveIntensity: 0.2,
    });

    // --- F-22 Geometry Assembly ---
    const aircraftGroup = new THREE.Group();

    // Fuselage (Chined Nose & Main Body)
    const mainBodyGeo = new THREE.CylinderGeometry(0.3, 0.8, 5, 4); // Faceted diamond cross-section
    mainBodyGeo.rotateX(Math.PI / 2);
    mainBodyGeo.scale(1.2, 0.6, 1);
    const body = new THREE.Mesh(mainBodyGeo, ramMaterial);
    aircraftGroup.add(body);

    // Chined Nose
    const noseGeo = new THREE.ConeGeometry(0.35, 1.8, 4);
    noseGeo.rotateX(Math.PI / 2);
    noseGeo.translate(0, 0, 3.4);
    noseGeo.scale(1.1, 0.4, 1);
    const nose = new THREE.Mesh(noseGeo, ramMaterial);
    aircraftGroup.add(nose);

    // Canopy
    const canopyGeo = new THREE.SphereGeometry(0.4, 16, 16, 0, Math.PI * 2, 0, Math.PI / 2);
    canopyGeo.scale(1, 0.6, 2.2);
    canopyGeo.translate(0, 0.25, 1.2);
    const canopy = new THREE.Mesh(canopyGeo, canopyMaterial);
    aircraftGroup.add(canopy);

    // Wings (Trapezoidal Stealth Sweep)
    const wingShape = new THREE.Shape();
    wingShape.moveTo(0, 0);
    wingShape.lineTo(3.2, -1.8);
    wingShape.lineTo(3.0, -3.2);
    wingShape.lineTo(0, -1.2);
    wingShape.lineTo(0, 0);

    const wingGeo = new THREE.ShapeGeometry(wingShape);
    wingGeo.rotateX(-Math.PI / 2);
    
    const rightWing = new THREE.Mesh(wingGeo, ramMaterial);
    rightWing.position.set(0.6, 0, 0.5);
    aircraftGroup.add(rightWing);

    const leftWing = new THREE.Mesh(wingGeo, ramMaterial);
    leftWing.rotation.y = Math.PI;
    leftWing.position.set(-0.6, 0, 0.5);
    aircraftGroup.add(leftWing);

    // Outward-Canted Vertical Stabilizers (Twin Tails)
    const tailShape = new THREE.Shape();
    tailShape.moveTo(0, 0);
    tailShape.lineTo(1.2, 0);
    tailShape.lineTo(0.8, 1.2);
    tailShape.lineTo(-0.2, 1.2);
    tailShape.lineTo(0, 0);

    const tailGeo = new THREE.ShapeGeometry(tailShape);
    
    const leftTail = new THREE.Mesh(tailGeo, ramMaterial);
    leftTail.rotation.y = -Math.PI / 2;
    leftTail.rotation.x = -Math.PI / 12; // Outward cant
    leftTail.position.set(-0.8, 0, -1.8);
    aircraftGroup.add(leftTail);

    const rightTail = new THREE.Mesh(tailGeo, ramMaterial);
    rightTail.rotation.y = -Math.PI / 2;
    rightTail.rotation.x = Math.PI / 12; // Outward cant
    rightTail.position.set(0.8, 0, -1.8);
    aircraftGroup.add(rightTail);

    // Horizontal Stabilizers
    const hStabShape = new THREE.Shape();
    hStabShape.moveTo(0, 0);
    hStabShape.lineTo(1.5, -0.8);
    hStabShape.lineTo(1.2, -1.5);
    hStabShape.lineTo(0, -0.6);

    const hStabGeo = new THREE.ShapeGeometry(hStabShape);
    hStabGeo.rotateX(-Math.PI / 2);

    const leftHStab = new THREE.Mesh(hStabGeo, ramMaterial);
    leftHStab.rotation.y = Math.PI;
    leftHStab.position.set(-0.6, 0, -1.8);
    aircraftGroup.add(leftHStab);

    const rightHStab = new THREE.Mesh(hStabGeo, ramMaterial);
    rightHStab.position.set(0.6, 0, -1.8);
    aircraftGroup.add(rightHStab);

    // Thrust Vectoring Nozzles (2D Rectangular)
    const nozzleGeo = new THREE.BoxGeometry(0.6, 0.2, 0.4);
    const leftNozzle = new THREE.Mesh(nozzleGeo, exhaustMaterial);
    leftNozzle.position.set(-0.4, 0, -2.5);
    aircraftGroup.add(leftNozzle);

    const rightNozzle = new THREE.Mesh(nozzleGeo, exhaustMaterial);
    rightNozzle.position.set(0.4, 0, -2.5);
    aircraftGroup.add(rightNozzle);

    scene.add(aircraftGroup);
    aircraftRef.current = aircraftGroup;

    // --- Dynamic Shadow ---
    const shadowGeo = new THREE.CircleGeometry(1.2, 32);
    shadowGeo.rotateX(-Math.PI / 2);
    const shadowMat = new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.4 });
    const shadow = new THREE.Mesh(shadowGeo, shadowMat);
    shadow.position.y = -2.8;
    scene.add(shadow);
    shadowRef.current = shadow;

    // --- Interactivity & Lifecycle ---
    const handleMouseMove = (e: MouseEvent) => {
      mouse.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.current.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };

    const handleResize = () => {
      if (!containerRef.current || !cameraRef.current || !rendererRef.current) return;
      const width = containerRef.current.clientWidth;
      const height = containerRef.current.clientHeight;
      cameraRef.current.aspect = width / height;
      cameraRef.current.updateProjectionMatrix();
      rendererRef.current.setSize(width, height);
    };

    const handleInteraction = () => {
      if (aircraftRef.current) {
        // High-G Barrel Roll
        const startTime = Date.now();
        const duration = 1200;
        const animateRoll = () => {
          const elapsed = Date.now() - startTime;
          const progress = Math.min(elapsed / duration, 1);
          
          // Fixed: Immutable easing calculation (Ease in-out quint)
          // Original error was trying to decrement a const variable
          const p = progress - 1;
          const t = progress < 0.5 
            ? 16 * progress * progress * progress * progress * progress 
            : 1 + 16 * p * p * p * p * p;
            
          if (aircraftRef.current) {
            aircraftRef.current.rotation.z = t * Math.PI * 2;
          }
          if (progress < 1) requestAnimationFrame(animateRoll);
        };
        animateRoll();
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('resize', handleResize);
    containerRef.current.addEventListener('click', handleInteraction);

    // --- Animation Loop ---
    const clock = new THREE.Clock();
    const animate = () => {
      const elapsedTime = clock.getElapsedTime();

      if (aircraftRef.current) {
        // Hovering Physics (Aerodynamic Drift)
        aircraftRef.current.position.y = Math.sin(elapsedTime * 1.2) * 0.15;
        aircraftRef.current.position.x = Math.cos(elapsedTime * 0.5) * 0.05;
        
        // Mouse Parallax (Precision Look-at)
        aircraftRef.current.rotation.x += (mouse.current.y * 0.4 - aircraftRef.current.rotation.x) * 0.05;
        aircraftRef.current.rotation.y += (mouse.current.x * 0.6 - aircraftRef.current.rotation.y) * 0.05;
        
        // Dynamic Tilt
        aircraftRef.current.rotation.z = Math.sin(elapsedTime * 0.8) * 0.03 + (mouse.current.x * -0.2);
      }

      if (shadowRef.current) {
        const hoverOffset = Math.sin(elapsedTime * 1.2) * 0.15;
        shadowRef.current.scale.set(1 - hoverOffset * 0.4, 1 - hoverOffset * 0.4, 1);
        (shadowRef.current.material as THREE.MeshBasicMaterial).opacity = 0.4 - hoverOffset * 0.3;
      }

      if (rendererRef.current && sceneRef.current && cameraRef.current) {
        rendererRef.current.render(sceneRef.current, cameraRef.current);
      }
      requestRef.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      containerRef.current?.removeEventListener('click', handleInteraction);
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
      
      // Memory Management
      [mainBodyGeo, noseGeo, canopyGeo, wingGeo, tailGeo, hStabGeo, nozzleGeo, shadowGeo].forEach(g => g.dispose());
      [ramMaterial, canopyMaterial, exhaustMaterial, shadowMat].forEach(m => m.dispose());
      if (rendererRef.current) rendererRef.current.dispose();
    };
  }, []);

  return (
    <div className="relative w-full h-full group">
      <div ref={containerRef} className="w-full h-full cursor-crosshair" />
      
      {/* HUD Overlays */}
      <div className="absolute inset-0 pointer-events-none border border-primary/10 rounded-[12px]">
        <div className="absolute top-4 left-4 font-mono text-[10px] text-primary/40 uppercase tracking-widest">
          SYSTEM: F-22_RAPTOR // ACTIVE
        </div>
        <div className="absolute bottom-4 right-4 font-mono text-[10px] text-primary/40 uppercase tracking-widest">
          VECTOR: THRUST_STABILIZED
        </div>
      </div>
    </div>
  );
}

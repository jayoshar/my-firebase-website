"use client";

import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

/**
 * @fileOverview High-fidelity 3D F-22 Raptor stealth fighter.
 * Features: Vertical orientation, Faceted stealth geometry, RAM coating materials, 
 * iridescent canopy, and dynamic lighting with mouse-parallax interaction.
 */

export function Aircraft3D() {
  const containerRef = useRef<HTMLDivElement>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const aircraftRef = useRef<THREE.Group | null>(null);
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
    camera.position.set(0, 0, 10);
    cameraRef.current = camera;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(containerRef.current.clientWidth, containerRef.current.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    containerRef.current.appendChild(renderer.domElement);
    rendererRef.current = renderer;

    // --- Lighting ---
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.3);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.5);
    keyLight.position.set(5, 10, 5);
    scene.add(keyLight);

    const rimLight = new THREE.PointLight(0x3B82F6, 15, 20);
    rimLight.position.set(-5, 2, 5);
    scene.add(rimLight);

    // --- Materials ---
    const ramMaterial = new THREE.MeshPhysicalMaterial({
      color: 0x222222,
      metalness: 0.9,
      roughness: 0.2,
      clearcoat: 0.2,
      flatShading: false,
    });

    const canopyMaterial = new THREE.MeshPhysicalMaterial({
      color: 0xffcc33,
      metalness: 1.0,
      roughness: 0.1,
      iridescence: 1.0,
      iridescenceIOR: 1.5,
      reflectivity: 1.0,
    });

    const exhaustMaterial = new THREE.MeshPhysicalMaterial({
      color: 0x444444,
      metalness: 1.0,
      emissive: 0x3B82F6,
      emissiveIntensity: 0.4,
    });

    // --- F-22 Geometry (Vertical Orientation) ---
    const aircraftGroup = new THREE.Group();

    // Fuselage (Pointing UP on Y-axis)
    const bodyGeo = new THREE.CylinderGeometry(0.2, 0.7, 5, 4);
    const body = new THREE.Mesh(bodyGeo, ramMaterial);
    aircraftGroup.add(body);

    // Nose
    const noseGeo = new THREE.ConeGeometry(0.2, 1.8, 4);
    const nose = new THREE.Mesh(noseGeo, ramMaterial);
    nose.position.y = 3.4;
    aircraftGroup.add(nose);

    // Canopy
    const canopyGeo = new THREE.SphereGeometry(0.4, 16, 16, 0, Math.PI * 2, 0, Math.PI / 2);
    canopyGeo.scale(1, 1, 2);
    const canopy = new THREE.Mesh(canopyGeo, canopyMaterial);
    canopy.position.set(0, 1.2, 0.35);
    canopy.rotation.x = -Math.PI / 12;
    aircraftGroup.add(canopy);

    // Wings
    const wingShape = new THREE.Shape();
    wingShape.moveTo(0, 0);
    wingShape.lineTo(3.2, -1.8);
    wingShape.lineTo(3.0, -3.2);
    wingShape.lineTo(0, -1.2);
    
    const wingGeo = new THREE.ShapeGeometry(wingShape);
    
    const rightWing = new THREE.Mesh(wingGeo, ramMaterial);
    rightWing.rotation.x = -Math.PI / 2;
    rightWing.position.set(0.6, 0.5, 0);
    aircraftGroup.add(rightWing);

    const leftWing = new THREE.Mesh(wingGeo, ramMaterial);
    leftWing.rotation.x = -Math.PI / 2;
    leftWing.rotation.y = Math.PI;
    leftWing.position.set(-0.6, 0.5, 0);
    aircraftGroup.add(leftWing);

    // Twin Tails (Vertical Stabilizers)
    const tailShape = new THREE.Shape();
    tailShape.moveTo(0, 0);
    tailShape.lineTo(1.2, 0);
    tailShape.lineTo(0.8, 1.2);
    tailShape.lineTo(-0.2, 1.2);

    const tailGeo = new THREE.ShapeGeometry(tailShape);
    
    const leftTail = new THREE.Mesh(tailGeo, ramMaterial);
    leftTail.rotation.y = -Math.PI / 12;
    leftTail.rotation.x = -Math.PI / 2;
    leftTail.position.set(-0.8, -1.8, 0.2);
    aircraftGroup.add(leftTail);

    const rightTail = new THREE.Mesh(tailGeo, ramMaterial);
    rightTail.rotation.y = Math.PI / 12;
    rightTail.rotation.x = -Math.PI / 2;
    rightTail.position.set(0.8, -1.8, 0.2);
    aircraftGroup.add(rightTail);

    scene.add(aircraftGroup);
    aircraftRef.current = aircraftGroup;

    // --- Interactivity ---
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
        const startTime = Date.now();
        const duration = 1200;
        const animateRoll = () => {
          const elapsed = Date.now() - startTime;
          const progress = Math.min(elapsed / duration, 1);
          const p = progress - 1;
          const t = progress < 0.5 
            ? 16 * progress * progress * progress * progress * progress 
            : 1 + 16 * p * p * p * p * p;
          if (aircraftRef.current) aircraftRef.current.rotation.y = t * Math.PI * 2;
          if (progress < 1) requestAnimationFrame(animateRoll);
        };
        animateRoll();
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('resize', handleResize);
    containerRef.current.addEventListener('click', handleInteraction);

    const clock = new THREE.Clock();
    const animate = () => {
      const elapsedTime = clock.getElapsedTime();
      if (aircraftRef.current) {
        aircraftRef.current.position.y = Math.sin(elapsedTime * 1.5) * 0.2;
        aircraftRef.current.rotation.x += (mouse.current.y * 0.2 - aircraftRef.current.rotation.x) * 0.05;
        aircraftRef.current.rotation.z += (mouse.current.x * 0.2 - aircraftRef.current.rotation.z) * 0.05;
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
      if (rendererRef.current) rendererRef.current.dispose();
      [bodyGeo, noseGeo, canopyGeo, wingGeo, tailGeo].forEach(g => g.dispose());
      [ramMaterial, canopyMaterial, exhaustMaterial].forEach(m => m.dispose());
    };
  }, []);

  return (
    <div className="relative w-full h-full">
      <div ref={containerRef} className="w-full h-full cursor-crosshair" />
      <div className="absolute inset-0 pointer-events-none border border-primary/10 rounded-[12px]">
        <div className="absolute top-4 left-4 font-mono text-[10px] text-primary/40 uppercase tracking-widest">
          SYSTEM: F-22_VERTICAL_CENTER
        </div>
      </div>
    </div>
  );
}

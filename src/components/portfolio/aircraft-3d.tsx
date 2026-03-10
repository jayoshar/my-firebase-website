
"use client";

import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

/**
 * @fileOverview Hyper-realistic Textured Sun centerpiece.
 * Features: High-res texture mapping, emissive glow, atmospheric corona, and integrated stellar lighting.
 */

export function Aircraft3D() {
  const containerRef = useRef<HTMLDivElement>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const sunGroupRef = useRef<THREE.Group | null>(null);
  const sunCoreRef = useRef<THREE.Mesh | null>(null);
  const sunGlowRef = useRef<THREE.Mesh | null>(null);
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
    camera.position.z = 16;
    cameraRef.current = camera;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(containerRef.current.clientWidth, containerRef.current.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    containerRef.current.appendChild(renderer.domElement);
    rendererRef.current = renderer;

    // --- Solar System Group ---
    const solarSystem = new THREE.Group();
    scene.add(solarSystem);
    sunGroupRef.current = solarSystem;

    // --- 1. Immediate Sun Core (Fallback) ---
    // We create the sun immediately with a solid color so it's visible while textures load
    const sunGeometry = new THREE.SphereGeometry(3, 64, 64);
    const sunMaterial = new THREE.MeshStandardMaterial({
      color: 0xffaa00,
      emissive: 0xff4400,
      emissiveIntensity: 2,
      roughness: 1,
      metalness: 0
    });
    
    const sunCore = new THREE.Mesh(sunGeometry, sunMaterial);
    solarSystem.add(sunCore);
    sunCoreRef.current = sunCore;

    // --- 2. Atmospheric Corona (The Glow) ---
    const glowGeometry = new THREE.SphereGeometry(3.4, 64, 64);
    const glowMaterial = new THREE.MeshBasicMaterial({
      color: 0xff3300, 
      transparent: true,
      opacity: 0.25,
      blending: THREE.AdditiveBlending,
      side: THREE.BackSide
    });
    
    const sunGlow = new THREE.Mesh(glowGeometry, glowMaterial);
    solarSystem.add(sunGlow);
    sunGlowRef.current = sunGlow;

    // --- 3. Async Texture Loading ---
    const textureLoader = new THREE.TextureLoader();
    // Using a reliable Sun texture
    const sunTextureUrl = "https://raw.githubusercontent.com/mrdoob/three.js/master/examples/textures/planets/sun.jpg";
    
    textureLoader.load(
      sunTextureUrl, 
      (sunTexture) => {
        if (sunCore.material instanceof THREE.MeshStandardMaterial) {
          sunCore.material.map = sunTexture;
          sunCore.material.emissiveMap = sunTexture;
          sunCore.material.emissive = new THREE.Color(0xffffff); // Allow texture colors to glow
          sunCore.material.needsUpdate = true;
        }
      },
      undefined,
      (err) => {
        console.warn("Sun texture failed to load, using procedural fallback.", err);
      }
    );

    // --- 4. Lighting ---
    // Intense central point light
    const sunLight = new THREE.PointLight(0xffaa00, 5, 50);
    solarSystem.add(sunLight);

    // Subtle ambient light to fill shadows
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.1);
    scene.add(ambientLight);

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

    const clock = new THREE.Clock();
    const animate = () => {
      const elapsedTime = clock.getElapsedTime();
      
      // Rotate core slowly
      if (sunCoreRef.current) {
        sunCoreRef.current.rotation.y = elapsedTime * 0.15;
        sunCoreRef.current.rotation.x = Math.sin(elapsedTime * 0.1) * 0.05;
      }

      // Pulse the corona slightly
      if (sunGlowRef.current) {
        const pulse = 1 + Math.sin(elapsedTime * 1.5) * 0.02;
        sunGlowRef.current.scale.set(pulse, pulse, pulse);
      }

      if (rendererRef.current && sceneRef.current && cameraRef.current) {
        rendererRef.current.render(sceneRef.current, cameraRef.current);
      }
      requestRef.current = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      window.removeEventListener('resize', handleResize);
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
      if (rendererRef.current) rendererRef.current.dispose();
    };
  }, []);

  return (
    <div className="relative w-full h-full flex items-center justify-center">
      <div ref={containerRef} className="w-full h-full cursor-default" />
      <div className="absolute inset-0 pointer-events-none border border-primary/5 rounded-[12px]">
        <div className="absolute top-4 left-4 font-mono text-[10px] text-primary/30 uppercase tracking-widest">
          SYSTEM: STELLAR_ENGINE_V2_STABLE
        </div>
      </div>
    </div>
  );
}

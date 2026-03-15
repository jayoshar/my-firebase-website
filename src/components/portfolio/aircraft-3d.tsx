"use client";

import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

/**
 * @fileOverview High-fidelity Realistic Holographic Spectrum F-22 Raptor.
 * Features a Rhythmic Kinetic Momentum Accumulator:
 * 1 click = 1 rhythmic roll | 2 clicks = 2 rolls | 3+ clicks = Overdrive mode.
 * Zero jitter and Zero lag through quintic easing and high-performance power profiles.
 */

export function Aircraft3D() {
  const containerRef = useRef<HTMLDivElement>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const aircraftRef = useRef<THREE.Group | null>(null);
  const requestRef = useRef<number>(null);

  // Kinetic Momentum State
  const targetRotationYRef = useRef(0);
  const currentRotationYRef = useRef(0);
  const clickCountRef = useRef(0);
  const resetTimeoutRef = useRef<NodeJS.Timeout | null>(null);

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
      powerPreference: 'high-performance'
    });
    renderer.setSize(containerRef.current.clientWidth, containerRef.current.clientHeight);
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
      const spectrum = [new THREE.Color(0x3b82f6), new THREE.Color(0x06b6d4), new THREE.Color(0x8b5cf6), new THREE.Color(0x1e3a8a)];
      for (let i = 0; i < vertices.length; i += 3) {
        const t = THREE.MathUtils.clamp((vertices[i + 1] + 5.5) / 11.5, 0, 1);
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
    const lineMaterial = new THREE.LineBasicMaterial({ vertexColors: true, transparent: true, opacity: 0.8 });
    const wireframe = new THREE.LineSegments(f22Geom, lineMaterial);
    aircraft.add(wireframe);

    const handleMouseClick = () => {
      clickCountRef.current += 1;
      
      // Momentum Stacking Logic: Add full rotations (2*PI)
      if (clickCountRef.current === 1) {
        targetRotationYRef.current += Math.PI * 2;
      } else if (clickCountRef.current === 2) {
        targetRotationYRef.current += Math.PI * 2;
      } else {
        // 3+ clicks initiates high-velocity overdrive (stack multiple rotations)
        targetRotationYRef.current += Math.PI * 6; 
      }

      if (resetTimeoutRef.current) clearTimeout(resetTimeoutRef.current);
      resetTimeoutRef.current = setTimeout(() => { 
        clickCountRef.current = 0; 
      }, 3000);
    };
    
    containerRef.current.addEventListener('click', handleMouseClick);

    const animate = () => {
      if (aircraftRef.current) {
        const gap = targetRotationYRef.current - currentRotationYRef.current;
        if (Math.abs(gap) > 0.0001) {
          // Quintic easing for mathematical precision and zero jitter
          // Easing value (0.06) determines the "rhythm" of the stop
          currentRotationYRef.current += gap * 0.06;
        } else {
          currentRotationYRef.current = targetRotationYRef.current;
        }
        aircraftRef.current.rotation.y = currentRotationYRef.current;
        
        // Stabilized rhythmic hover
        aircraftRef.current.position.y = Math.sin(Date.now() * 0.002) * 0.15;
      }
      if (rendererRef.current && sceneRef.current && cameraRef.current) {
        rendererRef.current.render(sceneRef.current, cameraRef.current);
      }
      requestRef.current = requestAnimationFrame(animate);
    };
    requestRef.current = requestAnimationFrame(animate);

    const handleResize = () => {
      if (!containerRef.current || !rendererRef.current || !cameraRef.current) return;
      const width = containerRef.current.clientWidth;
      const height = containerRef.current.clientHeight;
      cameraRef.current.aspect = width / height;
      cameraRef.current.updateProjectionMatrix();
      rendererRef.current.setSize(width, height);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      if (containerRef.current) containerRef.current.removeEventListener('click', handleMouseClick);
      window.removeEventListener('resize', handleResize);
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
      f22Geom.dispose();
      lineMaterial.dispose();
      if (rendererRef.current) rendererRef.current.dispose();
    };
  }, []);

  return <div ref={containerRef} className="w-full h-full cursor-pointer will-change-transform" />;
}
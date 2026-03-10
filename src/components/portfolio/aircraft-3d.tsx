
"use client";

import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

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

    // Scene Setup
    const scene = new THREE.Scene();
    sceneRef.current = scene;

    const camera = new THREE.PerspectiveCamera(75, containerRef.current.clientWidth / containerRef.current.clientHeight, 0.1, 1000);
    camera.position.z = 5;
    cameraRef.current = camera;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(containerRef.current.clientWidth, containerRef.current.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    containerRef.current.appendChild(renderer.domElement);
    rendererRef.current = renderer;

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
    scene.add(ambientLight);

    const pointLight = new THREE.PointLight(0x3B82F6, 15);
    pointLight.position.set(5, 5, 5);
    scene.add(pointLight);

    const spotLight = new THREE.SpotLight(0xffffff, 20);
    spotLight.position.set(-5, 5, 5);
    scene.add(spotLight);

    // Aircraft Geometry (Procedural Low-Poly Jet)
    const aircraftGroup = new THREE.Group();
    
    const material = new THREE.MeshPhysicalMaterial({
      color: 0x3B82F6,
      metalness: 0.9,
      roughness: 0.1,
      iridescence: 1.0,
      iridescenceIOR: 1.5,
      reflectivity: 1.0,
      clearcoat: 1.0,
    });

    // Body
    const bodyGeo = new THREE.CylinderGeometry(0.2, 0.5, 3, 8);
    bodyGeo.rotateX(Math.PI / 2);
    const body = new THREE.Mesh(bodyGeo, material);
    aircraftGroup.add(body);

    // Nose
    const noseGeo = new THREE.ConeGeometry(0.2, 0.8, 8);
    noseGeo.rotateX(Math.PI / 2);
    noseGeo.translate(0, 0, 1.9);
    const nose = new THREE.Mesh(noseGeo, material);
    aircraftGroup.add(nose);

    // Wings
    const wingShape = new THREE.Shape();
    wingShape.moveTo(0, 0);
    wingShape.lineTo(2.5, -0.8);
    wingShape.lineTo(2.5, -1.5);
    wingShape.lineTo(0, -0.5);
    wingShape.lineTo(0, 0);

    const wingGeo = new THREE.ShapeGeometry(wingShape);
    wingGeo.rotateX(-Math.PI / 2);
    
    const rightWing = new THREE.Mesh(wingGeo, material);
    rightWing.position.set(0.2, 0, 0.5);
    aircraftGroup.add(rightWing);

    const leftWing = new THREE.Mesh(wingGeo, material);
    leftWing.rotation.y = Math.PI;
    leftWing.position.set(-0.2, 0, 0.5);
    aircraftGroup.add(leftWing);

    // Tail Fins
    const tailShape = new THREE.Shape();
    tailShape.moveTo(0, 0);
    tailShape.lineTo(0.8, -0.4);
    tailShape.lineTo(0.8, -0.8);
    tailShape.lineTo(0, -0.4);
    
    const tailGeo = new THREE.ShapeGeometry(tailShape);
    
    const verticalFin = new THREE.Mesh(tailGeo, material);
    verticalFin.rotation.y = -Math.PI / 2;
    verticalFin.position.set(0, 0.2, -1.2);
    aircraftGroup.add(verticalFin);

    scene.add(aircraftGroup);
    aircraftRef.current = aircraftGroup;

    // Shadow
    const shadowGeo = new THREE.CircleGeometry(0.6, 32);
    shadowGeo.rotateX(-Math.PI / 2);
    const shadowMat = new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.3 });
    const shadow = new THREE.Mesh(shadowGeo, shadowMat);
    shadow.position.y = -2.5;
    scene.add(shadow);
    shadowRef.current = shadow;

    // Mouse Tracking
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
        // Trigger a barrel roll
        const startTime = Date.now();
        const duration = 1000;
        const animateRoll = () => {
          const elapsed = Date.now() - startTime;
          const progress = Math.min(elapsed / duration, 1);
          if (aircraftRef.current) {
            aircraftRef.current.rotation.z = progress * Math.PI * 2;
          }
          if (progress < 1) requestAnimationFrame(animateRoll);
        };
        animateRoll();
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('resize', handleResize);
    containerRef.current.addEventListener('click', handleInteraction);

    // Animation Loop
    const clock = new THREE.Clock();
    const animate = () => {
      const elapsedTime = clock.getElapsedTime();

      if (aircraftRef.current) {
        // Hovering Physics
        aircraftRef.current.position.y = Math.sin(elapsedTime * 1.5) * 0.2;
        aircraftRef.current.rotation.z = Math.sin(elapsedTime * 0.8) * 0.05;

        // Mouse Parallax
        aircraftRef.current.rotation.x += (mouse.current.y * 0.3 - aircraftRef.current.rotation.x) * 0.05;
        aircraftRef.current.rotation.y += (mouse.current.x * 0.5 - aircraftRef.current.rotation.y) * 0.05;
      }

      if (shadowRef.current) {
        // Dynamic Shadow
        const hoverOffset = Math.sin(elapsedTime * 1.5) * 0.2;
        shadowRef.current.scale.set(1 - hoverOffset * 0.5, 1 - hoverOffset * 0.5, 1);
        (shadowRef.current.material as THREE.MeshBasicMaterial).opacity = 0.3 - hoverOffset * 0.2;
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
      if (rendererRef.current) {
        rendererRef.current.dispose();
      }
      // Clean up geometries and materials
      bodyGeo.dispose();
      noseGeo.dispose();
      wingGeo.dispose();
      tailGeo.dispose();
      shadowGeo.dispose();
      material.dispose();
      shadowMat.dispose();
    };
  }, []);

  return <div ref={containerRef} className="w-full h-full cursor-pointer" />;
}

import React, { useEffect, useRef } from "react";
import * as THREE from "three";

const HeroScene = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2("#020617", 0.08);

    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
    renderer.setPixelRatio(window.devicePixelRatio);
    renderer.setClearColor(0x020617, 0);

    const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 100);
    camera.position.set(0, 0.8, 3.5);

    const ambientLight = new THREE.AmbientLight(0x9cc6ff, 0.9);
    scene.add(ambientLight);

    const pointLight = new THREE.PointLight(0x76e7d2, 1.4, 8);
    pointLight.position.set(2, 2, 2);
    scene.add(pointLight);

    const pointLight2 = new THREE.PointLight(0xf9b4ff, 1.2, 8);
    pointLight2.position.set(-2, -1, 2);
    scene.add(pointLight2);

    const baseMaterial = new THREE.MeshStandardMaterial({
      color: 0x52d2ff,
      roughness: 0.18,
      metalness: 0.7,
      emissive: 0x2a9dbd,
      emissiveIntensity: 0.6,
      transparent: true,
      opacity: 0.95,
    });

    const nucleus = new THREE.Mesh(new THREE.IcosahedronGeometry(1.05, 3), baseMaterial);
    nucleus.castShadow = true;
    scene.add(nucleus);

    const ringMaterial = new THREE.MeshPhysicalMaterial({
      color: 0x8de2ff,
      metalness: 0.4,
      roughness: 0.1,
      transmission: 0.65,
      opacity: 0.75,
      transparent: true,
      side: THREE.DoubleSide,
    });

    const ring = new THREE.Mesh(new THREE.TorusGeometry(1.55, 0.08, 24, 120), ringMaterial);
    ring.rotation.x = Math.PI / 2.3;
    ring.rotation.y = Math.PI / 3;
    scene.add(ring);

    const particleGeometry = new THREE.BufferGeometry();
    const particleCount = 140;
    const positions = new Float32Array(particleCount * 3);

    for (let i = 0; i < particleCount * 3; i += 3) {
      const radius = 2.5 + Math.random() * 0.8;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);

      positions[i] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i + 1] = radius * Math.sin(phi) * Math.sin(theta);
      positions[i + 2] = radius * Math.cos(phi);
    }

    particleGeometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    const particles = new THREE.Points(
      particleGeometry,
      new THREE.PointsMaterial({ color: 0x6de0ff, size: 0.04, transparent: true, opacity: 0.72 })
    );
    scene.add(particles);

    const resizeRenderer = () => {
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
    };

    const handleResize = () => resizeRenderer();
    window.addEventListener("resize", handleResize);
    resizeRenderer();

    let frameId;
    const clock = new THREE.Clock();

    const animate = () => {
      frameId = requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();
      nucleus.rotation.y = elapsed * 0.25;
      ring.rotation.z = elapsed * 0.28;
      particles.rotation.y = elapsed * 0.08;
      particles.rotation.x = elapsed * 0.04;
      renderer.render(scene, camera);
    };

    animate();

    return () => {
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(frameId);
      renderer.dispose();
      particleGeometry.dispose();
      baseMaterial.dispose();
      ringMaterial.dispose();
    };
  }, []);

  return <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />;
};

export default HeroScene;

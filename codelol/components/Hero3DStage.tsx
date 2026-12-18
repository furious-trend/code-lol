'use client';

import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import type { TheaterMood } from './AtmosphericCanvas';

const MOOD_HEX: Record<TheaterMood, number> = {
  neutral: 0x6366f1,
  roast: 0xff2e3b,
  praise: 0xe5b84b,
};

export function Hero3DStage({ className = '' }: { className?: string }) {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container || typeof window === 'undefined') return;

    const prefersReducedMotion =
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    let renderer: THREE.WebGLRenderer | null = null;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    const width = Math.max(280, container.clientWidth || 520);
    const height = Math.max(280, container.clientHeight || 460);

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    camera.position.set(0, 0.35, 6.2);

    // 1. 3-Source Physically Grounded Lighting (Tes-90/Cinematic-3D-Skill)
    const ambient = new THREE.AmbientLight(0x141828, 1.2);
    scene.add(ambient);

    // Cool skylight key (upper-left)
    const coolKey = new THREE.DirectionalLight(0x8bb8ff, 2.4);
    coolKey.position.set(-4.5, 5.5, 4.0);
    scene.add(coolKey);

    // Warm / Mood-reactive practical rim light (lower-right)
    const moodRim = new THREE.PointLight(MOOD_HEX.neutral, 18, 18, 1.6);
    moodRim.position.set(3.4, -0.8, 2.6);
    scene.add(moodRim);

    // Back edge kicker light
    const kicker = new THREE.PointLight(0xe5b84b, 10, 14, 1.8);
    kicker.position.set(-2.8, 2.4, -3.5);
    scene.add(kicker);

    // 2. Central 3D Sculpture Rig
    const rig = new THREE.Group();
    scene.add(rig);

    // Inner glowing energy core
    const coreGeo = new THREE.IcosahedronGeometry(0.95, 1);
    const coreMat = new THREE.MeshStandardMaterial({
      color: 0x101322,
      emissive: MOOD_HEX.neutral,
      emissiveIntensity: 0.75,
      metalness: 0.85,
      roughness: 0.2,
      flatShading: true,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    rig.add(coreMesh);

    // Wireframe cage over core
    const wireGeo = new THREE.IcosahedronGeometry(1.06, 1);
    const wireMat = new THREE.MeshBasicMaterial({
      color: 0xf5f2eb,
      wireframe: true,
      transparent: true,
      opacity: 0.16,
    });
    const wireMesh = new THREE.Mesh(wireGeo, wireMat);
    rig.add(wireMesh);

    // Brushed titanium precision gyroscope rings
    const ringMat = new THREE.MeshStandardMaterial({
      color: 0x222634,
      metalness: 0.94,
      roughness: 0.16,
    });
    const accentRingMat = new THREE.MeshStandardMaterial({
      color: 0xe5b84b,
      metalness: 0.88,
      roughness: 0.22,
    });

    const ring1 = new THREE.Mesh(new THREE.TorusGeometry(1.62, 0.045, 24, 100), ringMat);
    ring1.rotation.x = Math.PI * 0.32;
    rig.add(ring1);

    const ring2 = new THREE.Mesh(new THREE.TorusGeometry(2.05, 0.028, 20, 110), accentRingMat);
    ring2.rotation.y = Math.PI * 0.38;
    ring2.rotation.x = -Math.PI * 0.2;
    rig.add(ring2);

    const ring3 = new THREE.Mesh(new THREE.TorusGeometry(2.48, 0.018, 16, 120), ringMat);
    ring3.rotation.z = Math.PI * 0.25;
    ring3.rotation.x = Math.PI * 0.45;
    rig.add(ring3);

    // Orbiting syntax nodes
    const nodesGroup = new THREE.Group();
    const nodeGeo = new THREE.OctahedronGeometry(0.085, 0);
    const nodeMat = new THREE.MeshStandardMaterial({
      color: 0xf5f2eb,
      emissive: 0x6366f1,
      emissiveIntensity: 0.65,
      metalness: 0.7,
      roughness: 0.25,
    });

    const nodeData: Array<{ mesh: THREE.Mesh; radius: number; speed: number; offset: number; tilt: number }> = [];
    for (let i = 0; i < 14; i++) {
      const mesh = new THREE.Mesh(nodeGeo, nodeMat);
      const radius = 1.85 + (i % 3) * 0.42;
      const speed = 0.28 + (i % 4) * 0.11;
      const offset = (i / 14) * Math.PI * 2;
      const tilt = ((i % 5) - 2) * 0.35;
      nodesGroup.add(mesh);
      nodeData.push({ mesh, radius, speed, offset, tilt });
    }
    rig.add(nodesGroup);

    // Wet obsidian reflective floor plane
    const floorGeo = new THREE.PlaneGeometry(24, 24);
    const floorMat = new THREE.MeshStandardMaterial({
      color: 0x060608,
      metalness: 0.9,
      roughness: 0.18,
      transparent: true,
      opacity: 0.85,
    });
    const floor = new THREE.Mesh(floorGeo, floorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -2.35;
    scene.add(floor);

    // Subtle floor perspective grid
    const grid = new THREE.GridHelper(18, 24, 0x2c3045, 0x12141e);
    grid.position.y = -2.34;
    if (Array.isArray(grid.material)) {
      grid.material.forEach((m) => {
        m.transparent = true;
        m.opacity = 0.28;
      });
    } else {
      grid.material.transparent = true;
      grid.material.opacity = 0.28;
    }
    scene.add(grid);

    // Pointer & Scroll state
    let targetX = 0;
    let targetY = 0;
    let smoothX = 0;
    let smoothY = 0;
    let scrollFactor = 0;
    const targetColor = new THREE.Color(MOOD_HEX.neutral);
    const currentColor = new THREE.Color(MOOD_HEX.neutral);

    const onPointerMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / Math.max(1, rect.width) - 0.5;
      const ny = (e.clientY - rect.top) / Math.max(1, rect.height) - 0.5;
      targetX = Math.max(-0.8, Math.min(0.8, nx));
      targetY = Math.max(-0.6, Math.min(0.6, ny));
    };

    const onScroll = () => {
      scrollFactor = Math.min(1, Math.max(0, window.scrollY / Math.max(1, window.innerHeight)));
    };

    const onMood = (e: Event) => {
      const custom = e as CustomEvent<TheaterMood>;
      if (custom.detail && MOOD_HEX[custom.detail]) {
        targetColor.setHex(MOOD_HEX[custom.detail]);
      }
    };

    const onResize = () => {
      if (!renderer || !container) return;
      const w = Math.max(280, container.clientWidth);
      const h = Math.max(280, container.clientHeight);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener('mousemove', onPointerMove, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('codelol-mood-change', onMood);
    window.addEventListener('resize', onResize, { passive: true });

    let animId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      const t = prefersReducedMotion ? 0 : clock.getElapsedTime();

      smoothX += (targetX - smoothX) * 0.05;
      smoothY += (targetY - smoothY) * 0.05;
      currentColor.lerp(targetColor, 0.04);

      coreMat.emissive.copy(currentColor);
      moodRim.color.copy(currentColor);
      nodeMat.emissive.copy(currentColor);

      // Core & Gyroscope orbital motion
      coreMesh.rotation.y = t * 0.35 + smoothX * 0.8;
      coreMesh.rotation.x = t * 0.22 + smoothY * 0.6;
      wireMesh.rotation.y = -t * 0.2 + smoothX * 0.5;
      wireMesh.rotation.z = t * 0.15;

      ring1.rotation.z = t * 0.42;
      ring1.rotation.y = t * 0.18 + smoothX * 0.4;
      ring2.rotation.z = -t * 0.31;
      ring2.rotation.x = -Math.PI * 0.2 + smoothY * 0.35;
      ring3.rotation.y = t * 0.24;

      for (const n of nodeData) {
        const a = t * n.speed + n.offset;
        n.mesh.position.set(
          Math.cos(a) * n.radius,
          Math.sin(a * 1.2 + n.tilt) * (n.radius * 0.35),
          Math.sin(a) * n.radius
        );
        n.mesh.rotation.x = t * 0.9;
        n.mesh.rotation.y = t * 1.1;
      }

      // Camera dolly & parallax
      camera.position.x = smoothX * 1.15;
      camera.position.y = 0.35 - smoothY * 0.65 - scrollFactor * 0.55;
      camera.position.z = 6.2 - scrollFactor * 1.2;
      camera.lookAt(0, -0.1, 0);

      renderer?.render(scene, camera);

      if (!prefersReducedMotion) {
        animId = requestAnimationFrame(animate);
      }
    };

    animate();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('mousemove', onPointerMove);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('codelol-mood-change', onMood);
      window.removeEventListener('resize', onResize);
      coreGeo.dispose();
      coreMat.dispose();
      wireGeo.dispose();
      wireMat.dispose();
      ringMat.dispose();
      accentRingMat.dispose();
      nodeGeo.dispose();
      nodeMat.dispose();
      floorGeo.dispose();
      floorMat.dispose();
      renderer?.dispose();
      if (renderer?.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={`relative w-full h-full min-h-[300px] sm:min-h-[420px] lg:min-h-[500px] select-none ${className}`}
    />
  );
}

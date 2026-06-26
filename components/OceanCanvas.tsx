'use client';

import { useEffect, useRef, useCallback } from 'react';
import * as THREE from 'three';

interface OceanCanvasProps {
  depthProgress: number; // 0 to 1 (0 = surface, 1 = 11000m)
}

/**
 * Color stop for smooth depth gradient.
 * We define many stops and linearly interpolate between them
 * so the transition is silky smooth as the user scrolls.
 */
interface ColorStop {
  depth: number; // depthProgress value (0–1)
  color: THREE.Color;
}

const COLOR_STOPS: ColorStop[] = [
  { depth: 0.0,   color: new THREE.Color(0x0891b2) },   // Bright cyan — surface
  { depth: 0.005, color: new THREE.Color(0x0786a6) },
  { depth: 0.01,  color: new THREE.Color(0x0e7490) },   // ~110m
  { depth: 0.018, color: new THREE.Color(0x0c6480) },   // ~200m
  { depth: 0.03,  color: new THREE.Color(0x0a5570) },
  { depth: 0.045, color: new THREE.Color(0x0c4a6e) },   // ~500m
  { depth: 0.06,  color: new THREE.Color(0x0b3a58) },
  { depth: 0.075, color: new THREE.Color(0x0d2d48) },
  { depth: 0.09,  color: new THREE.Color(0x0f172a) },   // ~1000m
  { depth: 0.12,  color: new THREE.Color(0x0c1324) },
  { depth: 0.15,  color: new THREE.Color(0x0a101e) },
  { depth: 0.18,  color: new THREE.Color(0x080f1e) },   // ~2000m
  { depth: 0.25,  color: new THREE.Color(0x060b18) },
  { depth: 0.36,  color: new THREE.Color(0x04060f) },   // ~4000m
  { depth: 0.50,  color: new THREE.Color(0x020308) },
  { depth: 0.70,  color: new THREE.Color(0x010204) },
  { depth: 1.0,   color: new THREE.Color(0x000000) },   // Abyss
];

/**
 * Create a circular particle texture on a canvas for round bubbles.
 */
function createCircleTexture(): THREE.CanvasTexture {
  const size = 64;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;

  // Draw a soft radial gradient circle
  const center = size / 2;
  const gradient = ctx.createRadialGradient(center, center, 0, center, center, center);
  gradient.addColorStop(0, 'rgba(255, 255, 255, 1)');
  gradient.addColorStop(0.3, 'rgba(255, 255, 255, 0.8)');
  gradient.addColorStop(0.7, 'rgba(255, 255, 255, 0.3)');
  gradient.addColorStop(1, 'rgba(255, 255, 255, 0)');

  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, size, size);

  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

/**
 * Full-screen WebGL background canvas rendering:
 * - Marine snow particles drifting upward (round, realistic)
 * - Volumetric light shafts near the surface
 * - Smooth scroll-synced depth color gradient
 * - Ambient deep-sea atmosphere
 */
export default function OceanCanvas({ depthProgress }: OceanCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const particlesRef = useRef<THREE.Points | null>(null);
  const lightShaftsRef = useRef<THREE.Mesh[]>([]);
  const frameRef = useRef<number>(0);
  const depthRef = useRef(0);

  // Keep depthRef in sync with prop
  depthRef.current = depthProgress;

  /**
   * Smoothly interpolate between color stops for a given depth.
   * This eliminates the "sudden shift" problem.
   */
  const getOceanColor = useCallback((depth: number): THREE.Color => {
    // Clamp
    if (depth <= COLOR_STOPS[0].depth) return COLOR_STOPS[0].color.clone();
    if (depth >= COLOR_STOPS[COLOR_STOPS.length - 1].depth) return COLOR_STOPS[COLOR_STOPS.length - 1].color.clone();

    // Find the two stops we're between
    for (let i = 0; i < COLOR_STOPS.length - 1; i++) {
      const a = COLOR_STOPS[i];
      const b = COLOR_STOPS[i + 1];
      if (depth >= a.depth && depth <= b.depth) {
        const t = (depth - a.depth) / (b.depth - a.depth);
        return a.color.clone().lerp(b.color, t);
      }
    }
    return COLOR_STOPS[COLOR_STOPS.length - 1].color.clone();
  }, []);

  useEffect(() => {
    if (!containerRef.current) return;

    // --- RENDERER ---
    const renderer = new THREE.WebGLRenderer({
      antialias: false,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    containerRef.current.appendChild(renderer.domElement);
    rendererRef.current = renderer;

    // --- SCENE ---
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x0891b2, 0.0015);
    sceneRef.current = scene;

    // --- CAMERA ---
    const camera = new THREE.PerspectiveCamera(
      60,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    );
    camera.position.z = 50;
    cameraRef.current = camera;

    // --- ROUND PARTICLE TEXTURE ---
    const circleTexture = createCircleTexture();

    // --- MARINE SNOW PARTICLES ---
    const particleCount = 600;
    const particleGeometry = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const sizes = new Float32Array(particleCount);

    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 200;     // x
      positions[i * 3 + 1] = (Math.random() - 0.5) * 200; // y
      positions[i * 3 + 2] = (Math.random() - 0.5) * 100; // z
      sizes[i] = Math.random() * 2 + 0.5;
    }

    particleGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    particleGeometry.setAttribute('size', new THREE.BufferAttribute(sizes, 1));

    const particleMaterial = new THREE.PointsMaterial({
      color: 0xcceeff,
      size: 1.2,
      transparent: true,
      opacity: 0.4,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      sizeAttenuation: true,
      map: circleTexture,         // Round circle texture
      alphaMap: circleTexture,    // Use same for alpha so edges are soft
      alphaTest: 0.01,
    });

    const particles = new THREE.Points(particleGeometry, particleMaterial);
    scene.add(particles);
    particlesRef.current = particles;

    // --- VOLUMETRIC LIGHT SHAFTS (surface only) ---
    const shafts: THREE.Mesh[] = [];
    const shaftCount = 5;
    for (let i = 0; i < shaftCount; i++) {
      const shaftGeometry = new THREE.PlaneGeometry(3, 120);
      const shaftMaterial = new THREE.MeshBasicMaterial({
        color: 0x88ddff,
        transparent: true,
        opacity: 0.04,
        side: THREE.DoubleSide,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      const shaft = new THREE.Mesh(shaftGeometry, shaftMaterial);
      shaft.position.set(
        (Math.random() - 0.5) * 80,
        30,
        (Math.random() - 0.5) * 30 - 10
      );
      shaft.rotation.z = (Math.random() - 0.5) * 0.15;
      scene.add(shaft);
      shafts.push(shaft);
    }
    lightShaftsRef.current = shafts;

    // --- ANIMATION LOOP ---
    const clock = new THREE.Clock();
    let animationId: number;

    // Keep a "current" color that we lerp towards per frame for extra smoothness
    const currentColor = new THREE.Color(0x0891b2);

    const animate = () => {
      animationId = requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();
      const depth = depthRef.current;

      // Smoothly interpolated target color
      const targetColor = getOceanColor(depth);
      // Lerp the current color towards target each frame for buttery transitions
      currentColor.lerp(targetColor, 0.08);

      scene.background = currentColor.clone();
      (scene.fog as THREE.FogExp2).color.copy(currentColor);

      // Fog density increases with depth
      (scene.fog as THREE.FogExp2).density = 0.001 + depth * 0.008;

      // Animate marine snow — slowly rise upwards and sway
      const posAttr = particleGeometry.getAttribute('position') as THREE.BufferAttribute;
      for (let i = 0; i < particleCount; i++) {
        const idx = i * 3;
        posAttr.array[idx + 1] += 0.02 + sizes[i] * 0.005; // Rise speed
        posAttr.array[idx] += Math.sin(elapsed * 0.3 + i) * 0.008; // Sway

        // Reset particles that rise too high
        if (posAttr.array[idx + 1] > 100) {
          posAttr.array[idx + 1] = -100;
          posAttr.array[idx] = (Math.random() - 0.5) * 200;
        }
      }
      posAttr.needsUpdate = true;

      // Particle opacity dims in the deep zones
      const particleOpacity = Math.max(0.05, 0.4 - depth * 0.5);
      (particleMaterial as THREE.PointsMaterial).opacity = particleOpacity;

      // Light shafts fade out below ~200m (depth ~0.018)
      const shaftOpacity = Math.max(0, 0.06 - depth * 3.5);
      lightShaftsRef.current.forEach((shaft, i) => {
        (shaft.material as THREE.MeshBasicMaterial).opacity = shaftOpacity;
        shaft.position.x += Math.sin(elapsed * 0.1 + i * 2) * 0.01;
        shaft.rotation.z = Math.sin(elapsed * 0.05 + i) * 0.05;
      });

      renderer.render(scene, camera);
    };

    animate();

    // --- RESIZE ---
    const handleResize = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', handleResize);
      renderer.dispose();
      circleTexture.dispose();
      if (containerRef.current && renderer.domElement.parentNode === containerRef.current) {
        containerRef.current.removeChild(renderer.domElement);
      }
    };
  }, [getOceanColor]);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 w-full h-full"
      style={{ zIndex: 0, pointerEvents: 'none' }}
      aria-hidden="true"
    />
  );
}

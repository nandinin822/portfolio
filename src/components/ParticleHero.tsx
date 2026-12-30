import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

type Formation = 'core' | 'neural' | 'wave';

const COUNT = 2200;

function generateTargets(formation: Formation): Float32Array {
  const arr = new Float32Array(COUNT * 3);
  for (let i = 0; i < COUNT; i++) {
    const i3 = i * 3;
    if (formation === 'core') {
      // Sorvine-inspired central sphere with sweeping orbital rings
      if (i < COUNT * 0.45) {
        const u = Math.random();
        const v = Math.random();
        const theta = u * 2.0 * Math.PI;
        const phi = Math.acos(2.0 * v - 1.0);
        const r = 1.45 + (Math.random() - 0.5) * 0.16;
        arr[i3] = r * Math.sin(phi) * Math.cos(theta);
        arr[i3 + 1] = r * Math.sin(phi) * Math.sin(theta) - 0.25;
        arr[i3 + 2] = r * Math.cos(phi);
      } else {
        const ringIndex = i % 4;
        const radius = 2.4 + ringIndex * 0.72 + (Math.random() - 0.5) * 0.18;
        const angle = Math.random() * Math.PI * 2;
        const tilt = 0.34 + ringIndex * 0.04;
        const x = Math.cos(angle) * radius;
        const z = Math.sin(angle) * radius;
        arr[i3] = x;
        arr[i3 + 1] = Math.sin(tilt) * z - 0.25 + (Math.random() - 0.5) * 0.08;
        arr[i3 + 2] = Math.cos(tilt) * z;
      }
    } else if (formation === 'neural') {
      // Double-helix / reaching dual arcs inspired by "human intent, machine intelligence"
      const side = i % 2 === 0 ? -1 : 1;
      const t = (i / COUNT) * Math.PI * 2.4;
      const spread = (Math.random() - 0.5) * 0.85;
      const x = side * (1.2 + Math.abs(Math.sin(t * 0.8)) * 2.4) + spread * 0.55;
      const y = (Math.random() - 0.5) * 2.2 + Math.cos(t * 1.4) * 0.9;
      const z = Math.sin(t * 1.2) * 1.5 + spread * 0.6;
      arr[i3] = x;
      arr[i3 + 1] = y;
      arr[i3 + 2] = z;
    } else {
      // Flowing data wave ribbon
      const row = Math.floor(i / 55);
      const col = i % 55;
      const x = (col - 27) * 0.19;
      const z = (row - 20) * 0.19;
      const y = Math.sin(x * 0.65) * 0.7 + Math.cos(z * 0.7) * 0.45 - 0.2;
      arr[i3] = x;
      arr[i3 + 1] = y;
      arr[i3 + 2] = z;
    }
  }
  return arr;
}

export const ParticleHeroCanvas: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [formation, setFormation] = useState<Formation>('core');
  const formationRef = useRef<Formation>('core');
  const targetsRef = useRef<Record<Formation, Float32Array> | null>(null);

  useEffect(() => {
    formationRef.current = formation;
  }, [formation]);

  // Auto-cycle morphing formation every 7s for wow-factor
  useEffect(() => {
    const order: Formation[] = ['core', 'neural', 'wave'];
    const id = window.setInterval(() => {
      setFormation((prev) => order[(order.indexOf(prev) + 1) % order.length]);
    }, 7000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(48, width / height, 0.1, 100);
    camera.position.set(0, 0.7, 8.2);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    const coreTargets = generateTargets('core');
    const neuralTargets = generateTargets('neural');
    const waveTargets = generateTargets('wave');
    targetsRef.current = { core: coreTargets, neural: neuralTargets, wave: waveTargets };

    const positions = new Float32Array(coreTargets);
    const colors = new Float32Array(COUNT * 3);
    const c1 = new THREE.Color('#ffffff');
    const c2 = new THREE.Color('#a78bfa');
    const c3 = new THREE.Color('#22d3ee');

    for (let i = 0; i < COUNT; i++) {
      const i3 = i * 3;
      const pick = i % 7 === 0 ? c3 : i % 3 === 0 ? c2 : c1;
      colors[i3] = pick.r;
      colors[i3 + 1] = pick.g;
      colors[i3 + 2] = pick.b;
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const material = new THREE.PointsMaterial({
      size: 0.048,
      vertexColors: true,
      transparent: true,
      opacity: 0.88,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });

    const points = new THREE.Points(geometry, material);
    scene.add(points);

    const mouse = { x: 0, y: 0, targetX: 0, targetY: 0 };
    const onPointerMove = (e: PointerEvent) => {
      mouse.targetX = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.targetY = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    const clock = new THREE.Clock();
    let rafId = 0;

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();

      mouse.x += (mouse.targetX - mouse.x) * 0.05;
      mouse.y += (mouse.targetY - mouse.y) * 0.05;

      const targetArr = targetsRef.current![formationRef.current];
      const posAttr = geometry.attributes.position as THREE.BufferAttribute;
      const arr = posAttr.array as Float32Array;

      for (let i = 0; i < COUNT; i++) {
        const i3 = i * 3;
        const tx = targetArr[i3];
        const ty = targetArr[i3 + 1];
        const tz = targetArr[i3 + 2];

        // Subtle organic breathing
        const drift = Math.sin(elapsed * 0.9 + i * 0.03) * 0.025;
        arr[i3] += (tx - arr[i3]) * 0.038;
        arr[i3 + 1] += (ty + drift - arr[i3 + 1]) * 0.038;
        arr[i3 + 2] += (tz - arr[i3 + 2]) * 0.038;
      }
      posAttr.needsUpdate = true;

      points.rotation.y = elapsed * 0.14 + mouse.x * 0.35;
      points.rotation.x = 0.12 + mouse.y * 0.16;

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('resize', onResize);
      geometry.dispose();
      material.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div className="relative h-full w-full">
      <div ref={containerRef} className="absolute inset-0 h-full w-full" />
      {/* Subtle morph control pills */}
      <div className="pointer-events-auto absolute bottom-8 right-6 z-20 hidden items-center gap-1.5 rounded-full border border-white/10 bg-black/50 p-1 backdrop-blur-md sm:flex">
        {(
          [
            { id: 'core', label: 'Core' },
            { id: 'neural', label: 'Dual Arc' },
            { id: 'wave', label: 'Signal' },
          ] as { id: Formation; label: string }[]
        ).map((item) => (
          <button
            key={item.id}
            onClick={() => setFormation(item.id)}
            className={`rounded-full px-3 py-1 text-[11px] font-medium transition-all ${
              formation === item.id
                ? 'bg-white text-black shadow-sm'
                : 'text-zinc-400 hover:text-white'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>
    </div>
  );
};

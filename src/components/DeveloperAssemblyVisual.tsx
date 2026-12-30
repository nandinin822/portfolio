import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

/**
 * Lightweight 60fps animated developer & AI assembly visual:
 * - Floating glowing dots & tiny geometric squares assembling into an AI core structure
 * - Animated connecting lines & pulsing automation nodes
 * - Subtle purple & pink ambient lighting on a dark stage
 */
export const DeveloperAssemblyVisual: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Target lattice nodes forming a sleek geometric AI/developer structure
    const targets: { x: number; y: number; kind: 'dot' | 'square'; color: string }[] = [];
    const cols = 6;
    const rows = 5;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        // Diamond / core cutout silhouette
        const dx = Math.abs(c - (cols - 1) / 2);
        const dy = Math.abs(r - (rows - 1) / 2);
        if (dx + dy > 3.2) continue;
        targets.push({
          x: 0.24 + (c / (cols - 1)) * 0.52,
          y: 0.2 + (r / (rows - 1)) * 0.6,
          kind: (r + c) % 2 === 0 ? 'square' : 'dot',
          color: (r + c) % 3 === 0 ? '#e98ae0' : (r + c) % 3 === 1 ? '#a78bfa' : '#22d3ee',
        });
      }
    }

    // Floating particles & assembling nodes
    const nodes = targets.map((t, i) => ({
      tx: t.x,
      ty: t.y,
      x: t.x + (Math.random() - 0.5) * 0.35,
      y: t.y + (Math.random() - 0.5) * 0.35,
      phase: i * 0.65,
      kind: t.kind,
      color: t.color,
    }));

    const ambientDots = Array.from({ length: 24 }, (_, i) => ({
      x: Math.random(),
      y: Math.random(),
      vx: (Math.random() - 0.5) * 0.0007,
      vy: -0.0004 - Math.random() * 0.0006,
      size: 1.5 + Math.random() * 2,
      isSquare: i % 3 === 0,
      color: i % 2 === 0 ? '#e98ae0' : '#a78bfa',
    }));

    let rafId = 0;
    let hidden = document.hidden;
    const onVis = () => {
      hidden = document.hidden;
    };
    document.addEventListener('visibilitychange', onVis);

    const start = performance.now();

    const draw = (now: number) => {
      rafId = requestAnimationFrame(draw);
      if (hidden) return;

      const t = (now - start) / 1000;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      const w = rect.width || 320;
      const h = rect.height || 260;

      if (canvas.width !== Math.floor(w * dpr) || canvas.height !== Math.floor(h * dpr)) {
        canvas.width = Math.floor(w * dpr);
        canvas.height = Math.floor(h * dpr);
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);

      // Soft central purple/pink radial glow
      const glow = ctx.createRadialGradient(w * 0.5, h * 0.5, 10, w * 0.5, h * 0.5, w * 0.52);
      glow.addColorStop(0, 'rgba(233, 138, 224, 0.16)');
      glow.addColorStop(0.5, 'rgba(167, 139, 250, 0.08)');
      glow.addColorStop(1, 'transparent');
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, w, h);

      // Ambient drifting micro dots & squares
      ambientDots.forEach((p) => {
        p.x = (p.x + p.vx + 1) % 1;
        p.y = (p.y + p.vy + 1) % 1;
        const px = p.x * w;
        const py = p.y * h;
        ctx.fillStyle = p.color + '55';
        if (p.isSquare) {
          ctx.fillRect(px - p.size / 2, py - p.size / 2, p.size, p.size);
        } else {
          ctx.beginPath();
          ctx.arc(px, py, p.size * 0.65, 0, Math.PI * 2);
          ctx.fill();
        }
      });

      // Cyclic assembly factor: smoothly gathers into core, breathes, gently disperses & re-assembles
      const assemble = 0.55 + 0.45 * Math.sin(t * 0.85);

      const coords = nodes.map((n) => {
        const orbitX = Math.cos(t * 0.9 + n.phase) * 0.07 * (1 - assemble);
        const orbitY = Math.sin(t * 1.1 + n.phase) * 0.07 * (1 - assemble);
        const nx = (n.tx + orbitX) * w;
        const ny = (n.ty + orbitY) * h;
        return { ...n, nx, ny };
      });

      // Connecting lines between nearby assembling nodes
      ctx.lineWidth = 1;
      for (let i = 0; i < coords.length; i++) {
        for (let j = i + 1; j < coords.length; j++) {
          const dist = Math.hypot(coords[i].nx - coords[j].nx, coords[i].ny - coords[j].ny);
          if (dist < w * 0.19) {
            const alpha = Math.max(0.06, (1 - dist / (w * 0.19)) * 0.42 * assemble);
            ctx.strokeStyle = `rgba(233, 138, 224, ${alpha})`;
            ctx.beginPath();
            ctx.moveTo(coords[i].nx, coords[i].ny);
            ctx.lineTo(coords[j].nx, coords[j].ny);
            ctx.stroke();
          }
        }
      }

      // Draw glowing dots & geometric squares
      coords.forEach((n, idx) => {
        const pulse = 0.7 + 0.3 * Math.sin(t * 2.4 + idx * 0.5);
        ctx.fillStyle = n.color;
        ctx.shadowColor = n.color;
        ctx.shadowBlur = 10 * pulse;

        if (n.kind === 'square') {
          const s = 5.5 + pulse * 1.5;
          ctx.fillRect(n.nx - s / 2, n.ny - s / 2, s, s);
        } else {
          ctx.beginPath();
          ctx.arc(n.nx, n.ny, 3.2 + pulse * 0.9, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.shadowBlur = 0;
      });
    };

    rafId = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(rafId);
      document.removeEventListener('visibilitychange', onVis);
    };
  }, []);

  return (
    <div className="relative mx-auto flex w-full max-w-[440px] flex-col items-center">
      <div className="relative h-[320px] w-full overflow-hidden rounded-2xl border border-white/10 bg-[#07060d]/85 shadow-[0_0_55px_rgba(167,139,250,0.2)] backdrop-blur-md sm:h-[340px]">
        <canvas ref={canvasRef} className="h-full w-full" />

        {/* Subtle assembling code/pipeline status chips */}
        <motion.div
          animate={{ y: [0, -4, 0], opacity: [0.75, 1, 0.75] }}
          transition={{ repeat: Infinity, duration: 3.4, ease: 'easeInOut' }}
          className="pointer-events-none absolute left-3.5 top-3.5 rounded-md border border-violet-400/25 bg-black/60 px-2.5 py-1 font-mono text-[10px] text-violet-300 backdrop-blur-sm"
        >
          ● agent.compile()
        </motion.div>

        <motion.div
          animate={{ y: [0, 4, 0], opacity: [0.75, 1, 0.75] }}
          transition={{ repeat: Infinity, duration: 3.8, delay: 0.6, ease: 'easeInOut' }}
          className="pointer-events-none absolute bottom-3.5 right-3.5 rounded-md border border-pink-400/25 bg-black/60 px-2.5 py-1 font-mono text-[10px] text-pink-300 backdrop-blur-sm"
        >
          workflow: synced ✓
        </motion.div>
      </div>

      {/* Subtle Orbital Ring Accent beneath visual */}
      <div className="pointer-events-none -mt-2 h-5 w-52 rounded-[100%] border border-pink-400/30 bg-gradient-to-r from-violet-500/10 via-pink-500/20 to-violet-500/10 blur-[0.5px]" />
    </div>
  );
};

import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Sparkles } from 'lucide-react';
import { JOURNEY_STEPS } from '../data/portfolio';

/**
 * Inspired directly by the MotionSites.ai "NovaPay" 3-panel showcase template:
 * - Left: Dark violet panel with live glowing particle globe
 * - Middle: Giant stacked violet headline ("ONE MIND, REAL AI.")
 * - Right: Interactive stacked glass card deck with ← / → controls cycling her story
 */
export const StoryDeckShowcase: React.FC = () => {
  const [activeCard, setActiveCard] = useState(0);
  const globeRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = globeRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const pts = Array.from({ length: 420 }, (_, i) => {
      const phi = Math.acos(1 - (2 * (i + 0.5)) / 420);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      return { phi, theta };
    });

    let rafId = 0;
    let rot = 0;
    const render = () => {
      rafId = requestAnimationFrame(render);
      rot += 0.0055;
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      // Soft bottom purple glow
      const glow = ctx.createRadialGradient(w / 2, h * 0.92, 10, w / 2, h * 0.92, w * 0.72);
      glow.addColorStop(0, 'rgba(139, 92, 246, 0.45)');
      glow.addColorStop(1, 'transparent');
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, w, h);

      const cx = w / 2;
      const cy = h * 0.96;
      const r = w * 0.56;

      pts.forEach((p, idx) => {
        const x = Math.sin(p.phi) * Math.cos(p.theta + rot);
        const y = Math.cos(p.phi);
        const z = Math.sin(p.phi) * Math.sin(p.theta + rot);
        if (z < -0.2) return;

        const sx = cx + x * r;
        const sy = cy - y * r;
        const alpha = 0.2 + (z + 0.2) * 0.65;
        ctx.fillStyle =
          idx % 7 === 0
            ? `rgba(34, 211, 238, ${alpha})`
            : `rgba(196, 181, 253, ${alpha})`;
        ctx.beginPath();
        ctx.arc(sx, sy, idx % 11 === 0 ? 1.8 : 1.15, 0, Math.PI * 2);
        ctx.fill();
      });
    };
    render();

    return () => cancelAnimationFrame(rafId);
  }, []);

  const prev = () => setActiveCard((i) => (i - 1 + JOURNEY_STEPS.length) % JOURNEY_STEPS.length);
  const next = () => setActiveCard((i) => (i + 1) % JOURNEY_STEPS.length);
  const current = JOURNEY_STEPS[activeCard];

  return (
    <div className="grid gap-5 lg:grid-cols-3">
      {/* LEFT PANEL: Violet Particle Globe */}
      <motion.div
        initial={{ opacity: 0, x: -50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ type: 'spring', stiffness: 120, damping: 20 }}
        className="relative flex min-h-[370px] flex-col justify-between overflow-hidden rounded-3xl border border-violet-400/20 bg-[#0a0814] p-7 shadow-2xl"
      >
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-violet-400/30 bg-violet-500/10 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-widest text-violet-300">
            <Sparkles className="h-3 w-3" /> Non-Tech → AI
          </span>
          <h3 className="mt-5 text-3xl font-medium leading-[1.05] tracking-tight text-white">
            My AI journey
            <br />
            in practice
          </h3>
          <p className="mt-3 max-w-[240px] text-xs leading-relaxed text-zinc-300">
            From a B.Com degree to Frontend &amp; WordPress, now building AI Agents &amp; Automation.
          </p>
        </div>

        <canvas
          ref={globeRef}
          width={360}
          height={210}
          className="pointer-events-none absolute inset-x-0 bottom-0 h-44 w-full"
        />

        <div className="relative z-10 flex items-center justify-between rounded-xl border border-white/10 bg-black/50 px-3.5 py-2 text-[11px] font-mono text-zinc-200 backdrop-blur-md">
          <span>2022 → 2027</span>
          <span className="text-violet-300">5 Milestones</span>
        </div>
      </motion.div>

      {/* CENTER PANEL: Giant Stacked Display Headline */}
      <motion.div
        initial={{ opacity: 0, y: 50, scale: 0.94 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ type: 'spring', stiffness: 115, damping: 20, delay: 0.08 }}
        className="relative flex min-h-[370px] flex-col justify-end overflow-hidden rounded-3xl border border-violet-400/20 bg-gradient-to-b from-[#07060d] via-[#0e0a1e] to-[#1a1138] p-7 shadow-2xl"
      >
        <div className="pointer-events-none absolute -right-12 -top-12 h-56 w-56 rounded-full bg-violet-600/25 blur-3xl" />
        <p className="mb-auto font-mono text-[11px] uppercase tracking-[0.25em] text-zinc-500">
          Nandini Gayakwad
        </p>
        <h3 className="text-5xl font-medium leading-[0.95] tracking-tighter text-zinc-200 sm:text-6xl">
          One
          <br />
          mind,
          <br />
          real
          <br />
          <span className="text-white">AI.</span>
        </h3>
        <p className="mt-4 text-xs text-zinc-400">
          Pairing commerce intuition with Generative AI, RAG, Voice AI &amp; automation.
        </p>
      </motion.div>

      {/* RIGHT PANEL: Interactive Stacked Glass Card Deck (with ← / → controls) */}
      <motion.div
        initial={{ opacity: 0, x: 50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ type: 'spring', stiffness: 120, damping: 20, delay: 0.14 }}
        className="relative flex min-h-[370px] flex-col justify-between overflow-hidden rounded-3xl border border-violet-400/20 bg-[#0b0916] p-7 shadow-2xl"
      >
        <div className="relative h-52 w-full">
          {/* Background stacked ghost cards for 3D deck feel */}
          <div className="absolute inset-x-3 top-3 h-44 rounded-2xl border border-white/5 bg-white/[0.03]" />
          <div className="absolute inset-x-1.5 top-1.5 h-44 rounded-2xl border border-white/10 bg-white/[0.05]" />

          <AnimatePresence mode="wait">
            <motion.div
              key={current.year}
              initial={{ opacity: 0, x: 40, rotate: 2, scale: 0.96 }}
              animate={{ opacity: 1, x: 0, rotate: 0, scale: 1 }}
              exit={{ opacity: 0, x: -40, rotate: -2, scale: 0.96 }}
              transition={{ type: 'spring', stiffness: 260, damping: 24 }}
              className="absolute inset-0 flex h-44 flex-col justify-between rounded-2xl border border-violet-300/25 bg-[#19142b]/95 p-5 shadow-xl backdrop-blur-md"
            >
              <div>
                <p className="font-mono text-[11px] font-semibold uppercase tracking-widest text-violet-300">
                  0{activeCard + 1} · {current.year}
                </p>
                <h4 className="mt-2 text-lg font-bold text-white">{current.title}</h4>
                <p className="mt-2 text-xs leading-relaxed text-zinc-300">{current.desc}</p>
              </div>
              <div className="flex gap-1">
                {JOURNEY_STEPS.map((s, i) => (
                  <button
                    key={s.year}
                    onClick={() => setActiveCard(i)}
                    aria-label={`View milestone ${s.year}`}
                    className={`h-1 rounded-full transition-all ${
                      i === activeCard ? 'w-6 bg-violet-400' : 'w-2 bg-white/20'
                    }`}
                  />
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-wider text-violet-400">
              How It Evolved
            </p>
            <p className="text-[11px] text-zinc-500">Swipe / click arrows</p>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={prev}
              aria-label="Previous milestone"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white transition hover:scale-105 hover:bg-violet-500"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <button
              onClick={next}
              aria-label="Next milestone"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/15 text-white transition hover:scale-105 hover:bg-violet-500"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

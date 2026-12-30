import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  CheckCircle2,
  Github,
  Layers,
  Sparkles,
  Trophy,
  Workflow,
} from 'lucide-react';
import { PROFILE, ProjectItem } from '../data/portfolio';
import { ProjectVisualSvg } from './ProjectVisualSvg';

interface StepInsideViewProps {
  project: ProjectItem | null;
  onBack: () => void;
}

/**
 * Dedicated immersive "Step Inside" project details experience.
 * Opens cleanly when clicking "Step Inside" on the active Rotunda project card.
 */
export const StepInsideView: React.FC<StepInsideViewProps> = ({ project, onBack }) => {
  useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onBack();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [project, onBack]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.28 }}
          className="fixed inset-0 z-50 overflow-y-auto bg-slate-50/95 backdrop-blur-xl dark:bg-[#040407]/95"
        >
          {/* Ambient radial glow matching the selected project */}
          <div
            className="pointer-events-none fixed inset-0 opacity-40"
            style={{
              background: `radial-gradient(ellipse 70% 45% at 50% 10%, ${project.accent}33 0%, transparent 70%)`,
            }}
          />

          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16 }}
            transition={{ type: 'spring', stiffness: 260, damping: 26 }}
            className="relative z-10 mx-auto max-w-5xl px-5 py-8 sm:px-8 sm:py-12"
          >
            {/* Top Navigation Bar with Back to Exhibition button */}
            <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-5">
              <button
                onClick={onBack}
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold text-white transition hover:bg-white hover:text-black sm:text-sm"
              >
                <ArrowLeft className="h-4 w-4" /> Back to Exhibition
              </button>

              <div className="flex items-center gap-2.5">
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-medium text-zinc-200 transition hover:border-white/35 hover:text-white"
                >
                  <Github className="h-4 w-4" /> GitHub Profile
                </a>
              </div>
            </div>

            {/* Hero Overview Banner */}
            <div className="grid items-center gap-8 rounded-3xl border border-white/10 bg-[#0b0d17]/90 p-6 sm:p-10 lg:grid-cols-12">
              <div className="lg:col-span-8">
                <div className="mb-3 flex flex-wrap items-center gap-2">
                  <span
                    className="rounded-full px-3 py-0.5 font-mono text-xs font-bold text-black"
                    style={{ backgroundColor: project.accent }}
                  >
                    {project.index} · {project.category}
                  </span>
                  {project.badge && (
                    <span className="inline-flex items-center gap-1 rounded-full border border-pink-400/40 bg-pink-400/10 px-3 py-0.5 text-xs font-semibold text-pink-300">
                      <Trophy className="h-3.5 w-3.5" /> {project.badge}
                    </span>
                  )}
                </div>

                <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
                  {project.title}
                </h2>
                <p className="mt-1.5 text-sm font-medium text-zinc-400 sm:text-base">
                  {project.subtitle}
                </p>
                <p className="mt-4 text-base leading-relaxed text-zinc-200 sm:text-lg">
                  {project.tagline}
                </p>
              </div>

              <div className="flex flex-col items-center justify-center rounded-2xl border border-white/10 bg-black/40 p-6 lg:col-span-4">
                <ProjectVisualSvg project={project} size="lg" />
                <p className="mt-3 font-mono text-[10px] uppercase tracking-widest text-zinc-500">
                  System Visual Preview
                </p>
              </div>
            </div>

            {/* Key Metrics */}
            <div className="mt-6 grid grid-cols-3 gap-4">
              {project.metrics.map((m) => (
                <div
                  key={m.label}
                  className="rounded-2xl border border-white/10 bg-[#0b0d17]/80 px-4 py-4 text-center"
                >
                  <p className="font-mono text-[10px] uppercase tracking-widest text-zinc-500">
                    {m.label}
                  </p>
                  <p className="mt-1 text-base font-bold text-white sm:text-lg">{m.value}</p>
                </div>
              ))}
            </div>

            {/* Problem Statement & Solution */}
            <div className="mt-6 grid gap-5 md:grid-cols-2">
              <div className="rounded-2xl border border-white/10 bg-[#0b0d17]/85 p-6">
                <h3 className="mb-2.5 flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-rose-300">
                  <Sparkles className="h-4 w-4" /> Problem Statement
                </h3>
                <p className="text-sm leading-relaxed text-zinc-300">{project.problem}</p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-[#0b0d17]/85 p-6">
                <h3 className="mb-2.5 flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-cyan-300">
                  <Layers className="h-4 w-4" /> Solution &amp; Approach
                </h3>
                <p className="text-sm leading-relaxed text-zinc-300">{project.solution}</p>
              </div>
            </div>

            {/* Architecture & Workflow */}
            <div className="mt-6 rounded-2xl border border-white/10 bg-[#0b0d17]/85 p-6">
              <h3 className="mb-4 flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-violet-300">
                <Workflow className="h-4 w-4" /> Architecture &amp; Workflow
              </h3>
              <div className="grid gap-3 sm:grid-cols-2">
                {project.architecture.map((step, i) => (
                  <div
                    key={step}
                    className="flex items-start gap-3 rounded-xl border border-white/10 bg-white/[0.025] p-3.5 text-sm text-zinc-200"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0"
                      style={{ color: project.accent }}
                    />
                    <div>
                      <span className="mr-1.5 font-mono text-[11px] text-zinc-500">
                        0{i + 1}.
                      </span>
                      <span>{step}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Results & Technologies */}
            <div className="mt-6 grid gap-5 md:grid-cols-12">
              <div className="rounded-2xl border border-emerald-400/20 bg-emerald-500/10 p-6 md:col-span-7">
                <p className="font-mono text-xs font-semibold uppercase tracking-wider text-emerald-300">
                  Results &amp; Impact
                </p>
                <p className="mt-2 text-sm leading-relaxed text-zinc-200">{project.outcome}</p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-[#0b0d17]/85 p-6 md:col-span-5">
                <p className="font-mono text-xs font-semibold uppercase tracking-wider text-zinc-400">
                  Technologies Used
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {project.techStack.map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-white/15 bg-white/5 px-3 py-1 font-mono text-xs text-zinc-200"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Bottom Back CTA */}
            <div className="mt-10 flex justify-center">
              <button
                onClick={onBack}
                className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-2.5 text-sm font-semibold text-black transition hover:scale-105 hover:bg-zinc-200"
              >
                <ArrowLeft className="h-4 w-4" /> Return to 3D Exhibition
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

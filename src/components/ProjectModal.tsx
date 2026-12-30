import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X, CheckCircle2, Layers, Sparkles, Trophy } from 'lucide-react';
import { ProjectItem } from '../data/portfolio';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && project) onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 14 }}
            transition={{ type: 'spring', stiffness: 360, damping: 30 }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[88vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-white/15 bg-[#0b0d17] p-6 shadow-2xl sm:p-8"
            style={{ boxShadow: `0 0 80px ${project.accent}26` }}
          >
            {/* Top accent bar */}
            <div
              className="absolute inset-x-0 top-0 h-1 rounded-t-3xl"
              style={{
                background: `linear-gradient(90deg, ${project.accent}, ${project.secondaryAccent})`,
              }}
            />

            <button
              onClick={onClose}
              aria-label="Close modal"
              className="absolute right-5 top-5 rounded-full border border-white/10 bg-white/5 p-2 text-zinc-400 transition hover:bg-white/15 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="mb-3 flex flex-wrap items-center gap-2">
              <span
                className="rounded-full px-3 py-0.5 font-mono text-xs font-semibold text-black"
                style={{ backgroundColor: project.accent }}
              >
                {project.index} · {project.category}
              </span>
              {project.badge && (
                <span className="inline-flex items-center gap-1 rounded-full border border-pink-400/40 bg-pink-400/10 px-3 py-0.5 text-xs font-medium text-pink-300">
                  <Trophy className="h-3 w-3" /> {project.badge}
                </span>
              )}
            </div>

            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              {project.title}
            </h2>
            <p className="mt-1 text-sm text-zinc-400">{project.subtitle}</p>
            <p className="mt-4 text-base leading-relaxed text-zinc-200">{project.tagline}</p>

            {/* Quick metrics strip */}
            <div className="mt-6 grid grid-cols-3 gap-3">
              {project.metrics.map((m) => (
                <div
                  key={m.label}
                  className="rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3 text-center"
                >
                  <p className="text-[11px] uppercase tracking-wider text-zinc-500">{m.label}</p>
                  <p className="mt-0.5 text-sm font-bold text-white">{m.value}</p>
                </div>
              ))}
            </div>

            {/* Problem & Solution */}
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-white/10 bg-white/[0.025] p-4">
                <h4 className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-rose-300">
                  <Sparkles className="h-3.5 w-3.5" /> Problem
                </h4>
                <p className="text-sm leading-relaxed text-zinc-300">{project.problem}</p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/[0.025] p-4">
                <h4 className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-cyan-300">
                  <Layers className="h-3.5 w-3.5" /> Solution
                </h4>
                <p className="text-sm leading-relaxed text-zinc-300">{project.solution}</p>
              </div>
            </div>

            {/* Architecture highlights */}
            <div className="mt-6">
              <h4 className="mb-3 text-xs font-semibold uppercase tracking-wider text-zinc-400">
                Workflow &amp; Architecture
              </h4>
              <div className="grid gap-2 sm:grid-cols-2">
                {project.architecture.map((step) => (
                  <div
                    key={step}
                    className="flex items-start gap-2.5 rounded-xl border border-white/10 bg-white/[0.02] px-3.5 py-2.5 text-sm text-zinc-200"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0"
                      style={{ color: project.accent }}
                    />
                    <span>{step}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Outcome */}
            <div className="mt-6 rounded-2xl border border-emerald-400/20 bg-emerald-500/10 p-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-emerald-300">
                Impact &amp; Outcome
              </p>
              <p className="mt-1 text-sm text-zinc-200">{project.outcome}</p>
            </div>

            {/* Tech Stack */}
            <div className="mt-6 flex flex-wrap gap-2">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-white/15 bg-white/5 px-3 py-1 font-mono text-xs text-zinc-200"
                >
                  {tech}
                </span>
              ))}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

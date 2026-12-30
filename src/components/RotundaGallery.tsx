import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  Trophy,
  X,
} from 'lucide-react';
import { ProjectItem } from '../data/portfolio';
import { ProjectVisualSvg } from './ProjectVisualSvg';
import { StepInsideView } from './StepInsideView';
import { ViewerFigure } from './ViewerFigure';

interface RotundaGalleryProps {
  projects: ProjectItem[];
}

export const RotundaGallery: React.FC<RotundaGalleryProps> = ({ projects }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isCardOpen, setIsCardOpen] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [stepInsideProject, setStepInsideProject] = useState<ProjectItem | null>(null);
  const [bgOffset, setBgOffset] = useState(0);
  const [pointerUI, setPointerUI] = useState({ x: 0, y: 0 });
  const [viewport, setViewport] = useState<'mobile' | 'tablet' | 'desktop'>('desktop');

  const transitionTimerRef = useRef<number | null>(null);
  const total = projects.length;
  const activeProject = projects[activeIndex];
  const backgroundProjects = projects
    .map((proj, idx) => ({ proj, idx }))
    .filter(({ idx }) => idx !== activeIndex);

  useEffect(() => {
    const check = () => {
      const w = window.innerWidth;
      setViewport(w < 768 ? 'mobile' : w < 1024 ? 'tablet' : 'desktop');
    };
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  // Seamless continuous right-to-left loop for background screens
  useEffect(() => {
    if (isPaused || isTransitioning || stepInsideProject) return;

    let rafId = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      // Slow, elegant right-to-left drift (~34s per full loop)
      setBgOffset((prev) => (prev + dt * 0.03) % 1);
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isPaused, isTransitioning, stepInsideProject]);

  // Keyboard ArrowLeft / ArrowRight navigation
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (stepInsideProject) return;
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA')) return;
      if (e.key === 'Escape' && isCardOpen) {
        setIsCardOpen(false);
      } else if (e.key === 'ArrowLeft') {
        selectProject((activeIndex - 1 + total) % total, false);
      } else if (e.key === 'ArrowRight') {
        selectProject((activeIndex + 1) % total, false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeIndex, total, stepInsideProject, isCardOpen]);

  useEffect(() => {
    return () => {
      if (transitionTimerRef.current) window.clearTimeout(transitionTimerRef.current);
    };
  }, []);

  const selectProject = (nextIdx: number, openCard = true) => {
    setActiveIndex(nextIdx);
    if (openCard) setIsCardOpen(true);
    if (nextIdx === activeIndex) return;
    setIsTransitioning(true);
    if (transitionTimerRef.current) window.clearTimeout(transitionTimerRef.current);
    transitionTimerRef.current = window.setTimeout(() => {
      setIsTransitioning(false);
    }, 750);
  };

  const handlePrev = () => selectProject((activeIndex - 1 + total) % total, isCardOpen);
  const handleNext = () => selectProject((activeIndex + 1) % total, isCardOpen);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = -((e.clientY - rect.top) / rect.height) * 2 + 1;
    setPointerUI({ x: nx, y: ny });
  };

  const bgCount = backgroundProjects.length;
  // ~4 large cards visible at once across the front curved arc with tight balanced spacing
  const layout =
    viewport === 'mobile'
      ? { radius: 355, cardW: 278, cardH: 236, perspective: 950 }
      : viewport === 'tablet'
        ? { radius: 435, cardW: 342, cardH: 268, perspective: 1200 }
        : { radius: 530, cardW: 416, cardH: 300, perspective: 1450 };

  return (
    <>
      <div
        onPointerMove={handlePointerMove}
        tabIndex={0}
        aria-label="3D Project Rotunda Exhibition"
        className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#040407] shadow-[0_30px_100px_rgba(0,0,0,0.9)] outline-none focus-visible:ring-2 focus-visible:ring-violet-500/60"
      >
        {/* Cinematic dark ambient background lighting */}
        <div
          className="pointer-events-none absolute inset-0 transition-all duration-700"
          style={{
            background: `
              radial-gradient(ellipse 60% 45% at 50% 42%, ${activeProject.accent}22 0%, rgba(124,92,255,0.08) 42%, transparent 74%),
              radial-gradient(ellipse 85% 40% at 50% 96%, rgba(124,92,255,0.14) 0%, rgba(24,20,28,0.4) 44%, #040407 82%)
            `,
          }}
        />

        {/* Circular exhibition floor reflection */}
        <div
          className="pointer-events-none absolute bottom-[-75px] left-1/2 h-[210px] w-[122%] -translate-x-1/2 rounded-[100%] border-t border-white/10"
          style={{
            background: `radial-gradient(ellipse at 50% 20%, ${activeProject.accent}1f 0%, rgba(20,18,28,0.65) 45%, #040407 80%)`,
          }}
        />

        {/* Top Minimal Controls */}
        <div className="relative z-30 flex items-center justify-between px-5 pt-5 sm:px-7">
          <div className="flex items-center gap-2.5">
            <span className="rounded-full border border-white/15 bg-black/60 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-zinc-200 backdrop-blur-md">
              3D Exhibition
            </span>
            <button
              onClick={() => setIsPaused((p) => !p)}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/60 px-3 py-1 text-[11px] font-medium text-zinc-300 backdrop-blur-md transition hover:border-white/30 hover:text-white"
            >
              {isPaused ? <Play className="h-3 w-3" /> : <Pause className="h-3 w-3" />}
              {isPaused ? 'Resume Loop' : 'Pause Loop'}
            </button>
          </div>

          <span className="hidden font-mono text-[11px] text-zinc-500 sm:inline">
            Click any moving screen or use ← / →
          </span>
        </div>

        {/* ==================== 3D STAGE ==================== */}
        <div
          className="relative flex h-[600px] w-full items-center justify-center select-none sm:h-[700px]"
          style={{
            perspective: `${layout.perspective}px`,
            perspectiveOrigin: '50% 44%',
          }}
        >
          {/* Prev / Next Navigation Buttons */}
          <button
            onClick={handlePrev}
            aria-label="Previous project"
            className="absolute left-3 top-1/2 z-40 -translate-y-1/2 rounded-full border border-white/15 bg-black/65 p-2.5 text-white backdrop-blur-md transition hover:scale-110 hover:bg-white hover:text-black sm:left-5"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            onClick={handleNext}
            aria-label="Next project"
            className="absolute right-3 top-1/2 z-40 -translate-y-1/2 rounded-full border border-white/15 bg-black/65 p-2.5 text-white backdrop-blur-md transition hover:scale-110 hover:bg-white hover:text-black lg:right-36"
          >
            <ChevronRight className="h-5 w-5" />
          </button>

          {/*
            BACKGROUND CONTINUOUSLY MOVING CURVED 3D GALLERY (z-10):
            Collision-free 360-degree cylinder spacing, front hemisphere visible,
            all text crisp and unclipped inside each box.
          */}
          <div
            className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center"
            style={{
              transformStyle: 'preserve-3d',
              transform: `translateY(${viewport === 'mobile' ? '-34px' : '-42px'}) rotateX(${
                pointerUI.y * 1.2
              }deg) rotateY(${pointerUI.x * -1.6}deg)`,
            }}
          >
            {backgroundProjects.map(({ proj, idx }, k) => {
              // Full 360deg seamless wrap: u in [-0.5, +0.5), angular step = 360 / 7 = 51.4deg
              const raw = (((k / bgCount - bgOffset) % 1) + 1) % 1;
              const u = raw - 0.5;
              const angleDeg = u * 360;
              const absAngle = Math.abs(angleDeg);

              // Show ~4 balanced screens across the front arc (|angle| <= 106deg)
              const isFrontHemisphere = absAngle <= 106;
              const centerProximity = Math.max(0, 1 - absAngle / 106);
              const opacity = !isFrontHemisphere
                ? 0
                : isCardOpen
                  ? Math.max(0, 0.16 + centerProximity * 0.38)
                  : Math.max(0, 0.34 + centerProximity * 0.66);
              const scale = 0.9 + centerProximity * 0.1;

              return (
                <button
                  key={proj.id}
                  onClick={() => selectProject(idx, true)}
                  aria-label={`Select ${proj.title}`}
                  style={{
                    width: `${layout.cardW}px`,
                    height: `${layout.cardH}px`,
                    opacity,
                    pointerEvents: opacity > 0.18 ? 'auto' : 'none',
                    visibility: isFrontHemisphere ? 'visible' : 'hidden',
                    transform: `rotateY(${angleDeg}deg) translateZ(${-layout.radius}px) scale(${scale})`,
                    background: `linear-gradient(145deg, #14182b 0%, #0d101c 68%, ${proj.accent}28 100%)`,
                    borderColor: `rgba(255,255,255,${0.2 + centerProximity * 0.28})`,
                    boxShadow: `0 22px 54px rgba(0,0,0,0.8), 0 0 32px ${proj.accent}26`,
                  }}
                  className="group absolute flex flex-col justify-between overflow-hidden rounded-2xl border p-5 text-left backdrop-blur-md transition-colors duration-300 hover:border-white/70 sm:p-6"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className="font-mono text-xs font-bold uppercase tracking-wider"
                      style={{ color: proj.accent }}
                    >
                      {proj.index} · {proj.category}
                    </span>
                    <span className="font-mono text-[11px] text-zinc-300">Open →</span>
                  </div>

                  <div className="flex items-center justify-center py-1">
                    <ProjectVisualSvg project={proj} size="md" />
                  </div>

                  <div className="space-y-1.5">
                    <p className="text-xl font-extrabold leading-tight text-white sm:text-2xl">
                      {proj.title}
                    </p>
                    <p className="line-clamp-2 text-xs leading-relaxed text-zinc-200 sm:text-sm">
                      {proj.tagline}
                    </p>
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {proj.techStack.slice(0, 3).map((t) => (
                        <span
                          key={t}
                          className="rounded-md bg-white/[0.1] px-2.5 py-0.5 font-mono text-[11px] text-zinc-100"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/*
            SINGLE MAIN FOREGROUND ACTIVE PROJECT CARD (z-30):
            ONLY visible when the user clicks a project! Includes X button to close.
          */}
          <div className="pointer-events-none relative z-30 -mt-10 w-[92%] max-w-[560px] sm:-mt-14">
            <AnimatePresence mode="wait">
              {isCardOpen && (
                <motion.div
                  key={activeProject.id}
                  initial={{ opacity: 0, scale: 0.9, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.92, y: 12 }}
                  transition={{ type: 'spring', stiffness: 260, damping: 24 }}
                  className="pointer-events-auto relative overflow-hidden rounded-3xl border bg-[#0b0d17]/94 p-6 shadow-2xl backdrop-blur-xl sm:p-7"
                  style={{
                    borderColor: activeProject.accent + '99',
                    boxShadow: `0 0 70px ${activeProject.accent}33, 0 28px 70px rgba(0,0,0,0.88)`,
                  }}
                >
                  {/* Close X button */}
                  <button
                    onClick={() => setIsCardOpen(false)}
                    aria-label="Close project card"
                    className="absolute right-4 top-4 z-20 rounded-full border border-white/15 bg-white/5 p-1.5 text-zinc-300 transition hover:bg-white hover:text-black"
                  >
                    <X className="h-4 w-4" />
                  </button>

                  {/* Soft inner corner glow */}
                  <div
                    className="pointer-events-none absolute -right-14 -top-14 h-44 w-44 rounded-full opacity-30 blur-3xl"
                    style={{ backgroundColor: activeProject.accent }}
                  />

                  {/* Number, Category & Optional Award Badge */}
                  <div className="relative z-10 flex flex-wrap items-center gap-2 pr-9">
                    <span
                      className="rounded-full px-3 py-0.5 font-mono text-[11px] font-bold uppercase tracking-wider text-black"
                      style={{ backgroundColor: activeProject.accent }}
                    >
                      {activeProject.index} · {activeProject.category}
                    </span>
                    {activeProject.badge && (
                      <span className="inline-flex items-center gap-1 rounded-full border border-pink-400/40 bg-pink-400/10 px-2.5 py-0.5 text-[11px] font-semibold text-pink-300">
                        <Trophy className="h-3 w-3" /> {activeProject.badge}
                      </span>
                    )}
                  </div>

                  {/* Title + Animated Functional SVG Preview */}
                  <div className="relative z-10 mt-4 flex items-center justify-between gap-4">
                    <div className="min-w-0">
                      <h3 className="text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                        {activeProject.title}
                      </h3>
                      <p className="mt-0.5 text-xs font-medium text-zinc-400">
                        {activeProject.subtitle}
                      </p>
                    </div>
                    <div className="hidden shrink-0 rounded-2xl border border-white/10 bg-black/35 p-2.5 sm:block">
                      <ProjectVisualSvg project={activeProject} size="md" />
                    </div>
                  </div>

                  {/* Short Description */}
                  <p className="relative z-10 mt-4 text-sm leading-relaxed text-zinc-300">
                    {activeProject.tagline}
                  </p>

                  {/* Technology Tags */}
                  <div className="relative z-10 mt-4 flex flex-wrap gap-1.5">
                    {activeProject.techStack.slice(0, 5).map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-white/10 bg-white/[0.05] px-2.5 py-0.5 font-mono text-[11px] text-zinc-200"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Functional "Step Inside" Button */}
                  <div className="relative z-10 mt-5 flex items-center justify-between border-t border-white/10 pt-4">
                    <span className="font-mono text-[11px] text-zinc-500">
                      {activeIndex + 1} / {total}
                    </span>
                    <button
                      onClick={() => setStepInsideProject(activeProject)}
                      className="inline-flex items-center gap-1.5 rounded-full bg-white px-5 py-2 text-xs font-semibold text-black shadow-lg transition hover:scale-105 hover:bg-zinc-200 sm:text-sm"
                    >
                      Step Inside <ArrowUpRight className="h-4 w-4" />
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Foreground Human Silhouette (scale & depth) */}
          <div className="pointer-events-none absolute bottom-0 left-1/2 z-20 -translate-x-1/2 scale-75 opacity-90 sm:scale-90">
            <ViewerFigure
              pointerX={pointerUI.x}
              pointerY={pointerUI.y}
              accent={activeProject.accent}
              poseMode="standing"
              isSpotlightOpen={true}
            />
          </div>

          {/* Right-edge slim project index */}
          <div className="pointer-events-auto absolute right-5 top-1/2 z-30 hidden -translate-y-1/2 flex-col items-end gap-1.5 lg:flex">
            {projects.map((p, idx) => {
              const isCurrent = idx === activeIndex;
              return (
                <button
                  key={p.id}
                  onClick={() => selectProject(idx, true)}
                  className={`text-right text-[11px] font-medium transition ${
                    isCurrent
                      ? 'text-white drop-shadow-[0_0_10px_rgba(255,255,255,0.75)]'
                      : 'text-zinc-500 hover:text-zinc-200'
                  }`}
                >
                  {isCurrent && (
                    <span
                      className="mr-1.5 inline-block h-1.5 w-1.5 rounded-full"
                      style={{ backgroundColor: p.accent }}
                    />
                  )}
                  {p.title}
                </button>
              );
            })}
          </div>

          {/* Bottom Progress Dots */}
          <div className="pointer-events-auto absolute bottom-5 left-1/2 z-30 flex -translate-x-1/2 items-center gap-1.5">
            {projects.map((p, idx) => (
              <button
                key={p.id}
                onClick={() => selectProject(idx, true)}
                aria-label={`Select ${p.title}`}
                className={`h-1.5 rounded-full transition-all ${
                  idx === activeIndex ? 'w-7 bg-white' : 'w-1.5 bg-white/30 hover:bg-white/60'
                }`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Dedicated Immersive "Step Inside" Project Details Experience */}
      <StepInsideView
        project={stepInsideProject}
        onBack={() => setStepInsideProject(null)}
      />
    </>
  );
};

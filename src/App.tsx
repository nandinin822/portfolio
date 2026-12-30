import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import {
  ArrowUpRight,
  Award,
  Briefcase,
  CheckCircle2,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Moon,
  Phone,
  Search,
  Sparkles,
  Sun,
  Trophy,
  Zap,
} from 'lucide-react';
import {
  BUSINESS_SERVICES,
  EXPERIENCE,
  HACKATHON_WINS,
  JOURNEY_STEPS,
  PROFILE,
  PROJECTS,
  ProjectItem,
  SKILL_GROUPS,
} from './data/portfolio';
import { HeroBanner } from './components/HeroBanner';
import { RotundaGallery } from './components/RotundaGallery';
import { FloatingToolbar } from './components/FloatingToolbar';
import { ActionSearchBar } from './components/ActionSearchBar';
import { LivelineChart } from './components/LivelineChart';
import { ProjectModal } from './components/ProjectModal';
import { StoryDeckShowcase } from './components/StoryDeckShowcase';
import { TechMarquee } from './components/TechMarquee';
import { ContactSplitSection } from './components/ContactSplitSection';

export default function App() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [activeHackathonTab, setActiveHackathonTab] = useState<string>(HACKATHON_WINS[0].id);
  const [searchOpen, setSearchOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    if (typeof window !== 'undefined') {
      const saved = window.localStorage.getItem('portfolio-theme');
      if (saved === 'light' || saved === 'dark') return saved;
    }
    return 'dark';
  });
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 180, damping: 28, restDelta: 0.001 });

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    window.localStorage.setItem('portfolio-theme', theme);
  }, [theme]);

  // Global Cmd/Ctrl + K shortcut for Action Search Bar
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  // Track active section for floating toolbar highlight
  useEffect(() => {
    const ids = ['home', 'projects', 'about', 'experience', 'achievements', 'contact'];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-35% 0px -45% 0px', threshold: 0.05 }
    );

    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 transition-colors duration-300 dark:bg-[#050507] dark:text-zinc-100">
      {/* Quiet single-accent Scroll Progress Line */}
      <motion.div
        style={{ scaleX }}
        className="fixed inset-x-0 top-0 z-50 h-[2px] origin-left bg-violet-600 dark:bg-violet-400"
      />
      {/* Top Header with Menu Bar Centered in Top Middle */}
      <header className="fixed inset-x-0 top-0 z-40 grid grid-cols-2 items-center gap-3 border-b border-slate-200/80 bg-white/85 px-4 py-3 backdrop-blur-xl sm:px-8 md:grid-cols-[1fr_auto_1fr] dark:border-white/[0.08] dark:bg-[#050507]/80">
        <button
          onClick={() => scrollTo('home')}
          className="flex items-center gap-2.5 justify-self-start text-left"
        >
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-slate-900 text-xs font-semibold text-white dark:border-white/15 dark:bg-white dark:text-black">
            {PROFILE.initials}
          </span>
          <div className="leading-tight">
            <p className="text-sm font-medium text-slate-900 dark:text-white">{PROFILE.name}</p>
            <p className="text-[11px] text-slate-500 dark:text-zinc-400">{PROFILE.title}</p>
          </div>
        </button>

        {/* Centered Top Navigation Bar */}
        <div className="hidden justify-self-center md:block">
          <FloatingToolbar activeSection={activeSection} onNavigate={scrollTo} />
        </div>

        <div className="flex items-center gap-2 justify-self-end">
          {/* Website-wide Light / Dark Theme Switcher */}
          <button
            onClick={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            title={theme === 'dark' ? 'Light Mode' : 'Dark Mode'}
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-slate-200 bg-slate-100 text-slate-700 transition hover:bg-slate-200 dark:border-white/10 dark:bg-white/5 dark:text-pink-300 dark:hover:bg-white/15"
          >
            {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <button
            onClick={() => setSearchOpen(true)}
            className="hidden items-center gap-2 rounded-full border border-slate-200 bg-slate-100 px-3 py-1.5 text-xs text-slate-700 transition hover:border-slate-300 hover:text-slate-950 xl:inline-flex dark:border-white/10 dark:bg-white/5 dark:text-zinc-300 dark:hover:border-white/25 dark:hover:text-white"
          >
            <Search className="h-3.5 w-3.5 text-cyan-600 dark:text-cyan-300" />
            <span>Search…</span>
            <kbd className="rounded bg-slate-200 px-1.5 py-0.5 font-mono text-[10px] text-slate-600 dark:bg-white/10 dark:text-zinc-400">
              ⌘K
            </kbd>
          </button>
          <button
            onClick={() => setSearchOpen(true)}
            aria-label="Search projects"
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-slate-200 bg-slate-100 text-cyan-600 transition hover:bg-slate-200 xl:hidden dark:border-white/10 dark:bg-white/5 dark:text-cyan-300 dark:hover:bg-white/15"
          >
            <Search className="h-3.5 w-3.5" />
          </button>
          <button
            onClick={() => scrollTo('contact')}
            className="rounded-full bg-slate-900 px-4 py-1.5 text-xs font-semibold text-white transition hover:bg-slate-800 dark:bg-white dark:text-black dark:hover:bg-zinc-200"
          >
            For Connect
          </button>
        </div>
      </header>

      {/* Mobile compact nav bar directly under top header */}
      <div className="fixed inset-x-0 top-[57px] z-30 flex justify-center border-b border-slate-200/80 bg-white/85 px-3 py-1.5 backdrop-blur-lg md:hidden dark:border-white/[0.05] dark:bg-[#050507]/75">
        <FloatingToolbar activeSection={activeSection} onNavigate={scrollTo} />
      </div>

      {/* ==================== 01 · HERO BANNER (Sellix Globe Video + Editorial Type) ==================== */}
      <HeroBanner
        onExplore={() => scrollTo('projects')}
        onContact={() => scrollTo('contact')}
      />

      {/* Kinetic Infinite Scrolling Tech Marquee */}
      <TechMarquee />

      {/* ==================== 02 · 3D ROTUNDA & PROJECTS ==================== */}
      <section id="projects" className="relative mx-auto max-w-7xl px-5 py-24 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end"
        >
          <div>
            <p className="font-mono text-xs text-slate-500 dark:text-zinc-400">
              02 · Project exhibition
            </p>
            <h2 className="mt-1.5 text-3xl font-medium tracking-tight text-slate-900 sm:text-5xl dark:text-white">
              The AI Project Rotunda
            </h2>
            <p className="mt-3 max-w-2xl text-sm text-slate-600 sm:text-base dark:text-zinc-400">
              An interactive 3D curved exhibition wall. Click any moving screen or use the{' '}
              <strong className="font-medium text-slate-900 dark:text-white">← / →</strong> controls to inspect a project and step inside.
            </p>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 font-mono text-xs text-slate-600 dark:border-white/10 dark:bg-white/[0.04] dark:text-zinc-300">
            <Zap className="h-3.5 w-3.5 text-slate-500 dark:text-zinc-400" /> CSS 3D Perspective
          </span>
        </motion.div>

        <RotundaGallery projects={PROJECTS} />

        {/* Bento Card Grid below for fast scannability */}
        <div className="mt-14">
          <p className="mb-4 font-mono text-xs text-slate-500 dark:text-zinc-500">
            All {PROJECTS.length} domains &amp; case studies
          </p>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {PROJECTS.map((proj, idx) => (
              <motion.button
                key={proj.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1], delay: idx * 0.04 }}
                onClick={() => setSelectedProject(proj)}
                className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200 bg-white p-5 text-left transition-colors duration-200 hover:border-slate-300 dark:border-white/[0.08] dark:bg-[#0b0d17] dark:hover:border-white/25"
              >
                <div>
                  <div className="mb-3 flex items-center justify-between">
                    <span className="font-mono text-[11px] font-medium text-slate-500 dark:text-zinc-400">
                      {proj.index} · {proj.category}
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-slate-400 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-slate-900 dark:text-zinc-500 dark:group-hover:text-white" />
                  </div>
                  <h3 className="text-base font-semibold text-slate-900 dark:text-white">{proj.title}</h3>
                  <p className="mt-1 text-xs text-slate-500 dark:text-zinc-400">{proj.subtitle}</p>
                  <p className="mt-3 line-clamp-2 text-xs leading-relaxed text-slate-600 dark:text-zinc-300">
                    {proj.tagline}
                  </p>
                </div>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {proj.techStack.slice(0, 3).map((t) => (
                    <span
                      key={t}
                      className="rounded-md bg-slate-100 px-2 py-0.5 font-mono text-[10px] text-slate-700 dark:bg-white/[0.06] dark:text-zinc-300"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== 03 · ABOUT (NovaPay 3-Panel Stacked Card Showcase) ==================== */}
      <section id="about" className="relative border-y border-slate-200 bg-grid-subtle py-24 dark:border-white/[0.06]">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="mb-10 max-w-2xl"
          >
            <p className="font-mono text-xs text-slate-500 dark:text-zinc-400">
              03 · Career journey
            </p>
            <h2 className="mt-1.5 text-3xl font-medium tracking-tight text-slate-900 sm:text-5xl dark:text-white">
              From B.Com to Building AI Systems
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-zinc-400">
              Swipe through each chapter from commerce to Frontend/WordPress to AI &amp; Automation.
            </p>
          </motion.div>

          {/* NovaPay-style 3-panel showcase with live violet globe & swipeable card stack */}
          <StoryDeckShowcase />

          {/* Business Problems I Solve */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="mt-10 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-white/[0.08] dark:bg-[#0b0d17]"
          >
            <p className="mb-4 font-mono text-xs text-slate-500 dark:text-zinc-400">
              Business problems I solve
            </p>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {BUSINESS_SERVICES.map((svc) => (
                <div
                  key={svc}
                  className="flex items-center gap-2.5 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs text-slate-700 dark:border-white/[0.08] dark:bg-white/[0.03] dark:text-zinc-200"
                >
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-slate-500 dark:text-zinc-400" />
                  <span>{svc}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ==================== 04 · SKILLS & LIVE TELEMETRY ==================== */}
      <section className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
        <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs text-slate-500 dark:text-zinc-400">
              04 · Technical stack
            </p>
            <h2 className="mt-1.5 text-3xl font-medium tracking-tight text-slate-900 sm:text-4xl dark:text-white">
              Skills, Platforms &amp; Live Signal
            </h2>
          </div>
        </div>

        <div className="grid gap-5 lg:grid-cols-12">
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-8">
            {SKILL_GROUPS.map((group, idx) => (
              <motion.div
                key={group.title}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1], delay: idx * 0.05 }}
                className="glass-panel rounded-2xl p-5"
              >
                <h3 className="mb-3 font-mono text-xs font-medium text-slate-700 dark:text-zinc-300">
                  {group.title}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-lg border border-slate-200 bg-slate-100 px-2.5 py-1 text-xs text-slate-700 transition-colors hover:border-slate-300 dark:border-white/[0.08] dark:bg-white/[0.04] dark:text-zinc-200 dark:hover:border-white/25"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

          <div className="flex flex-col gap-4 lg:col-span-4">
            <LivelineChart accent="#22d3ee" label="AI Pipeline Stream" />
            <div className="glass-panel flex-1 rounded-2xl p-5">
              <p className="font-mono text-[11px] uppercase tracking-wider text-slate-500 dark:text-zinc-400">
                Design System Note
              </p>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-zinc-300">
                Built with interactive inspirations from{' '}
                <strong className="text-slate-900 dark:text-white">HorizonX (Sorvine)</strong>,{' '}
                <strong className="text-slate-900 dark:text-white">Scrolltide (Rotunda)</strong>,{' '}
                <strong className="text-slate-900 dark:text-white">21st.dev</strong>,{' '}
                <strong className="text-slate-900 dark:text-white">Kokonut UI</strong>,{' '}
                <strong className="text-slate-900 dark:text-white">Appica UI</strong>, and{' '}
                <strong className="text-slate-900 dark:text-white">Liveline</strong>.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== 05 · EXPERIENCE (VKAPS) ==================== */}
      <section id="experience" className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
        <p className="font-mono text-xs text-slate-500 dark:text-zinc-400">
          05 · Career progression
        </p>
        <h2 className="mt-1.5 text-3xl font-medium tracking-tight text-slate-900 sm:text-4xl dark:text-white">
          Work Experience
        </h2>

        <div className="mt-10 space-y-4">
          {EXPERIENCE.map((exp, idx) => (
            <motion.div
              key={exp.role}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1], delay: idx * 0.05 }}
              className="glass-panel relative overflow-hidden rounded-2xl p-6"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2">
                    <Briefcase className="h-4 w-4 text-slate-500 dark:text-zinc-400" />
                    <h3 className="text-lg font-semibold text-slate-900 dark:text-white">{exp.role}</h3>
                    {exp.current && (
                      <span className="rounded-md border border-violet-500/30 bg-violet-500/10 px-2 py-0.5 text-[10px] font-medium text-violet-700 dark:text-violet-300">
                        Current
                      </span>
                    )}
                  </div>
                  <p className="mt-1 text-sm text-slate-700 dark:text-zinc-300">
                    {exp.company} · <span className="text-slate-500 dark:text-zinc-500">{exp.location}</span>
                  </p>
                </div>
                <span className="font-mono text-xs text-slate-500 dark:text-zinc-400">
                  {exp.period}
                </span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-zinc-400">{exp.description}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {exp.highlights.map((h) => (
                  <span
                    key={h}
                    className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs text-slate-700 dark:border-white/[0.08] dark:bg-white/[0.03] dark:text-zinc-300"
                  >
                    {h}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ==================== 06 · ACHIEVEMENT (ANIMATED 2-TAB HACKATHON SPOTLIGHT) ==================== */}
      <section id="achievements" className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
        {(() => {
          const currentWin =
            HACKATHON_WINS.find((h) => h.id === activeHackathonTab) ?? HACKATHON_WINS[0];
          return (
            <motion.div
              initial={{ opacity: 0, y: 36 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ type: 'spring', stiffness: 120, damping: 20 }}
              className="relative overflow-hidden rounded-3xl border border-slate-200 bg-white/90 p-7 shadow-xl backdrop-blur-xl sm:p-11 dark:border-white/10 dark:bg-[#0b0d17]/90 dark:shadow-[0_24px_80px_rgba(0,0,0,0.75)]"
            >
              {/* Animated ambient theme glow */}
              <motion.div
                key={currentWin.id + '-glow'}
                initial={{ opacity: 0, scale: 0.85 }}
                animate={{ opacity: 0.28, scale: 1 }}
                transition={{ duration: 0.6 }}
                className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full blur-3xl"
                style={{ backgroundColor: currentWin.accent }}
              />

              {/* Header + Tab Switcher */}
              <div className="relative z-10 mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-5 dark:border-white/10">
                <div>
                  <p className="font-mono text-xs uppercase tracking-[0.22em] text-violet-600 dark:text-violet-400">
                    06 · Hackathon Wins
                  </p>
                  <h2 className="mt-1 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
                    Award-Winning Projects
                  </h2>
                </div>

                {/* Animated Tabs */}
                <div className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-slate-100 p-1 dark:border-white/10 dark:bg-white/[0.04]">
                  {HACKATHON_WINS.map((win) => {
                    const active = win.id === currentWin.id;
                    return (
                      <button
                        key={win.id}
                        onClick={() => setActiveHackathonTab(win.id)}
                        className={`relative rounded-full px-4 py-1.5 font-mono text-xs font-semibold transition-colors ${
                          active
                            ? 'text-white dark:text-black'
                            : 'text-slate-600 hover:text-slate-950 dark:text-zinc-400 dark:hover:text-white'
                        }`}
                      >
                        {active && (
                          <motion.span
                            layoutId="hackathon-active-tab"
                            transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                            className="absolute inset-0 rounded-full bg-slate-900 dark:bg-white"
                          />
                        )}
                        <span className="relative z-10">{win.tabLabel}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Animated Tab Content */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentWin.id}
                  initial={{ opacity: 0, x: 24 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -24 }}
                  transition={{ type: 'spring', stiffness: 220, damping: 24 }}
                  className="relative z-10 grid items-center gap-8 lg:grid-cols-12"
                >
                  <div className="lg:col-span-8">
                    <div
                      className="mb-4 inline-flex items-center gap-2 rounded-full border px-3.5 py-1 text-xs font-semibold"
                      style={{
                        borderColor: currentWin.accent + '66',
                        backgroundColor: currentWin.accent + '1a',
                        color: currentWin.accent,
                      }}
                    >
                      <Trophy className="h-3.5 w-3.5" /> {currentWin.badge}
                    </div>

                    <h3 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
                      {currentWin.title}
                    </h3>
                    <p className="mt-1.5 text-sm font-medium text-slate-700 dark:text-zinc-300">
                      {currentWin.subtitle} ·{' '}
                      <span className="text-slate-500 dark:text-zinc-400">
                        {currentWin.organizer}
                      </span>
                    </p>

                    <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base dark:text-zinc-300">
                      {currentWin.summary}
                    </p>

                    <div className="mt-5 grid gap-2 sm:grid-cols-3">
                      {currentWin.highlights.map((item) => (
                        <div
                          key={item}
                          className="flex items-start gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-xs text-slate-700 dark:border-white/10 dark:bg-white/[0.03] dark:text-zinc-300"
                        >
                          <CheckCircle2
                            className="mt-0.5 h-3.5 w-3.5 shrink-0"
                            style={{ color: currentWin.accent }}
                          />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>

                    {currentWin.projectId && (
                      <button
                        onClick={() => {
                          const found = PROJECTS.find((p) => p.id === currentWin.projectId);
                          if (found) setSelectedProject(found);
                        }}
                        className="mt-6 inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold text-black shadow transition hover:scale-105 sm:text-sm"
                        style={{ backgroundColor: currentWin.accent }}
                      >
                        Inspect Case Study <ArrowUpRight className="h-4 w-4" />
                      </button>
                    )}
                  </div>

                  <motion.div
                    initial={{ opacity: 0, scale: 0.94 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.08 }}
                    className="flex flex-col items-center justify-center rounded-2xl border border-slate-200 bg-slate-50 p-8 text-center lg:col-span-4 dark:border-white/10 dark:bg-black/40"
                  >
                    <Award className="h-14 w-14" style={{ color: currentWin.accent }} />
                    <p className="mt-3 text-2xl font-black text-slate-900 dark:text-white">
                      {currentWin.badge}
                    </p>
                    <div className="mt-4 flex flex-wrap justify-center gap-1.5">
                      {currentWin.tech.map((t) => (
                        <span
                          key={t}
                          className="rounded-full border border-slate-200 bg-white px-2.5 py-0.5 font-mono text-[10px] text-slate-700 dark:border-white/10 dark:bg-white/5 dark:text-zinc-300"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                </motion.div>
              </AnimatePresence>
            </motion.div>
          );
        })()}
      </section>

      {/* ==================== 07 · CONTACT (Vertex3D Split Showcase) ==================== */}
      <ContactSplitSection />

      {/* Command Search Palette (Kokonut UI Pro Action Search Bar style) */}
      <ActionSearchBar
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        projects={PROJECTS}
        onSelectProject={setSelectedProject}
        onNavigate={scrollTo}
      />

      {/* "Step Inside" Project Detail Modal */}
      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </div>
  );
}

import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Search, ArrowRight, Sparkles, Briefcase, Mail, Trophy, Code2, X } from 'lucide-react';
import { ProjectItem } from '../data/portfolio';

interface ActionSearchBarProps {
  open: boolean;
  onClose: () => void;
  projects: ProjectItem[];
  onSelectProject: (project: ProjectItem) => void;
  onNavigate: (id: string) => void;
}

interface ActionEntry {
  id: string;
  label: string;
  description: string;
  group: string;
  shortcut?: string;
  icon: React.ReactNode;
  run: () => void;
}

export const ActionSearchBar: React.FC<ActionSearchBarProps> = ({
  open,
  onClose,
  projects,
  onSelectProject,
  onNavigate,
}) => {
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (!open) setQuery('');
  }, [open]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && open) onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  const actions = useMemo<ActionEntry[]>(() => {
    const projectActions: ActionEntry[] = projects.map((p) => ({
      id: `proj-${p.id}`,
      label: p.title,
      description: `${p.subtitle} · ${p.techStack.slice(0, 3).join(', ')}`,
      group: 'Projects',
      shortcut: p.index,
      icon: <Sparkles className="h-4 w-4" style={{ color: p.accent }} />,
      run: () => {
        onSelectProject(p);
        onClose();
      },
    }));

    const navActions: ActionEntry[] = [
      {
        id: 'nav-rotunda',
        label: 'Open 3D Rotunda Gallery',
        description: 'Interactive 3D wall with character reach animation',
        group: 'Jump To',
        shortcut: '3D',
        icon: <Code2 className="h-4 w-4 text-cyan-400" />,
        run: () => {
          onNavigate('projects');
          onClose();
        },
      },
      {
        id: 'nav-experience',
        label: 'VKAPS Experience Timeline',
        description: 'Intern → Trainee → AI Developer (Nov 2024 – Present)',
        group: 'Jump To',
        icon: <Briefcase className="h-4 w-4 text-violet-400" />,
        run: () => {
          onNavigate('experience');
          onClose();
        },
      },
      {
        id: 'nav-awards',
        label: 'Hackathon 2nd Prize',
        description: 'Becoming 10X Developers Hackathon · A Una Milla',
        group: 'Jump To',
        icon: <Trophy className="h-4 w-4 text-pink-400" />,
        run: () => {
          onNavigate('achievements');
          onClose();
        },
      },
      {
        id: 'nav-contact',
        label: 'Contact Nandini',
        description: 'Email, LinkedIn, GitHub & hiring inquiries',
        group: 'Jump To',
        icon: <Mail className="h-4 w-4 text-emerald-400" />,
        run: () => {
          onNavigate('contact');
          onClose();
        },
      },
    ];

    return [...projectActions, ...navActions];
  }, [projects, onSelectProject, onNavigate, onClose]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (a) =>
        a.label.toLowerCase().includes(q) ||
        a.description.toLowerCase().includes(q) ||
        a.group.toLowerCase().includes(q)
    );
  }, [actions, query]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-start justify-center bg-black/75 px-4 pt-24 backdrop-blur-md"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -8 }}
            transition={{ type: 'spring', stiffness: 420, damping: 32 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-white/15 dark:bg-[#0c0e18]"
          >
            {/* Input row */}
            <div className="flex items-center gap-3 border-b border-slate-200 px-4 py-3.5 dark:border-white/10">
              <Search className="h-4 w-4 text-slate-400 dark:text-zinc-400" />
              <input
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search AI projects, RAG, WhatsApp, n8n, Voice AI…"
                className="w-full bg-transparent text-sm text-slate-900 placeholder-slate-400 outline-none dark:text-white dark:placeholder-zinc-500"
              />
              <button
                onClick={onClose}
                className="rounded-md border border-slate-200 p-1 text-slate-500 transition hover:text-slate-900 dark:border-white/10 dark:text-zinc-400 dark:hover:text-white"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>

            {/* Results list */}
            <div className="max-h-80 overflow-y-auto p-2">
              {filtered.length === 0 ? (
                <p className="px-4 py-8 text-center text-sm text-slate-500 dark:text-zinc-500">
                  No matching projects or actions for &ldquo;{query}&rdquo;.
                </p>
              ) : (
                filtered.map((item) => (
                  <button
                    key={item.id}
                    onClick={item.run}
                    className="group flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left transition hover:bg-slate-100 dark:hover:bg-white/10"
                  >
                    <div className="flex items-center gap-3">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 dark:border-white/10 dark:bg-white/5">
                        {item.icon}
                      </span>
                      <div>
                        <p className="text-sm font-medium text-slate-900 dark:text-white">{item.label}</p>
                        <p className="line-clamp-1 text-xs text-slate-500 dark:text-zinc-400">{item.description}</p>
                      </div>
                    </div>
                    <div className="flex shrink-0 items-center gap-2">
                      {item.shortcut && (
                        <span className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-[10px] text-slate-600 dark:bg-white/5 dark:text-zinc-400">
                          {item.shortcut}
                        </span>
                      )}
                      <ArrowRight className="h-3.5 w-3.5 text-slate-400 transition group-hover:translate-x-0.5 group-hover:text-slate-900 dark:text-zinc-600 dark:group-hover:text-white" />
                    </div>
                  </button>
                ))
              )}
            </div>

            <div className="flex items-center justify-between border-t border-slate-200 bg-slate-50 px-4 py-2 text-[11px] text-slate-500 dark:border-white/10 dark:bg-black/30 dark:text-zinc-500">
              <span>Command Palette · Inspired by Kokonut UI</span>
              <span className="font-mono">ESC to close</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

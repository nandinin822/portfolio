import React from 'react';
import { motion } from 'framer-motion';
import { Home, Box, User, Briefcase, Trophy, Mail } from 'lucide-react';

interface FloatingToolbarProps {
  activeSection: string;
  onNavigate: (id: string) => void;
}

const ITEMS = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'projects', label: 'Rotunda', icon: Box },
  { id: 'about', label: 'Journey', icon: User },
  { id: 'experience', label: 'Experience', icon: Briefcase },
  { id: 'achievements', label: 'Awards', icon: Trophy },
  { id: 'contact', label: 'Contact', icon: Mail },
];

export const FloatingToolbar: React.FC<FloatingToolbarProps> = ({
  activeSection,
  onNavigate,
}) => {
  return (
    <motion.nav
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.45 }}
      aria-label="Primary navigation"
      className="flex items-center gap-0.5 rounded-full border border-slate-200 bg-white/90 p-1 shadow-[0_8px_24px_rgba(15,23,42,0.08)] backdrop-blur-xl dark:border-white/15 dark:bg-[#0b0d16]/85 dark:shadow-[0_8px_30px_rgba(0,0,0,0.45)]"
    >
      {ITEMS.map((item) => {
        const Icon = item.icon;
        const isActive = activeSection === item.id;
        return (
          <button
            key={item.id}
            onClick={() => onNavigate(item.id)}
            title={item.label}
            className={`relative flex items-center gap-1.5 rounded-full px-2.5 py-1.5 text-xs font-medium transition-colors lg:px-3 ${
              isActive
                ? 'text-white dark:text-black'
                : 'text-slate-600 hover:text-slate-950 dark:text-zinc-400 dark:hover:text-white'
            }`}
          >
            {isActive && (
              <motion.span
                layoutId="toolbar-active-pill"
                transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                className="absolute inset-0 rounded-full bg-slate-900 dark:bg-white"
              />
            )}
            <Icon className="relative z-10 h-3.5 w-3.5" />
            <span className="relative z-10 hidden lg:inline">{item.label}</span>
          </button>
        );
      })}
    </motion.nav>
  );
};

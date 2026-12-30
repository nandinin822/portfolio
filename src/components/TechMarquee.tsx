import React from 'react';
import { motion } from 'framer-motion';

const ITEMS = [
  'GENERATIVE AI',
  'AI AGENTS',
  'RAG PIPELINES',
  'VOICE AI AGENTS',
  'META & WHATSAPP AUTOMATION',
  'n8n & MAKE',
  'LANGCHAIN',
  'FASTAPI',
  'NEXT.JS',
  'PYTHON',
  'OCR & DOCUMENT AI',
];

export const TechMarquee: React.FC = () => {
  return (
    <div className="relative overflow-hidden border-y border-slate-200 bg-violet-500/[0.06] py-4 dark:border-white/[0.07] dark:bg-violet-500/[0.04]">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-slate-50 to-transparent dark:from-[#050507]" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-slate-50 to-transparent dark:from-[#050507]" />

      <motion.div
        animate={{ x: ['0%', '-50%'] }}
        transition={{ repeat: Infinity, duration: 28, ease: 'linear' }}
        className="flex w-max items-center gap-8 whitespace-nowrap"
      >
        {[...ITEMS, ...ITEMS].map((label, i) => (
          <span
            key={i}
            className="flex items-center gap-8 font-mono text-xs font-semibold tracking-[0.22em] text-slate-600 dark:text-zinc-400"
          >
            <span>{label}</span>
            <span className="h-1.5 w-1.5 rounded-full bg-violet-500/70 dark:bg-violet-400/70" />
          </span>
        ))}
      </motion.div>
    </div>
  );
};

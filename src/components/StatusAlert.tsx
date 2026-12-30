import React from 'react';
import { Sparkles, ArrowRight } from 'lucide-react';

interface StatusAlertProps {
  onAction: () => void;
}

/**
 * Centered availability banner inspired by Appica UI Alert
 */
export const StatusAlert: React.FC<StatusAlertProps> = ({ onAction }) => {
  return (
    <div
      role="alert"
      className="mx-auto flex max-w-xl flex-col items-center justify-center gap-2.5 rounded-2xl border border-violet-500/25 bg-violet-500/10 px-5 py-3.5 text-center shadow-[0_0_40px_rgba(124,92,255,0.12)] backdrop-blur-md dark:border-violet-400/30 dark:shadow-[0_0_40px_rgba(124,92,255,0.18)]"
    >
      <div className="flex items-center justify-center gap-2">
        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-violet-500/20 text-violet-700 dark:bg-violet-500/25 dark:text-violet-300">
          <Sparkles className="h-3.5 w-3.5" />
        </span>
        <h5 className="text-xs font-semibold tracking-wide text-slate-900 sm:text-sm dark:text-white">
          Open to AI Automation &amp; Generative AI Opportunities
        </h5>
      </div>
      <p className="text-xs text-slate-700 dark:text-zinc-300">
        Jr. Software Engineer · AI/Automation @ VKAPS · Indore, India
      </p>
      <button
        onClick={onAction}
        className="mt-0.5 inline-flex items-center gap-1.5 rounded-full bg-slate-900 px-4 py-1.5 text-xs font-semibold text-white transition hover:scale-[1.03] hover:bg-slate-800 dark:bg-white dark:text-black dark:hover:bg-zinc-200"
      >
        Let&apos;s Talk <ArrowRight className="h-3 w-3" />
      </button>
    </div>
  );
};

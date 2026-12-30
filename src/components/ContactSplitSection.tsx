import React from 'react';
import { FileText, Github, Linkedin, Mail, MapPin, Phone, ArrowUpRight } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { DeveloperAssemblyVisual } from './DeveloperAssemblyVisual';

/**
 * 2-panel split Contact section:
 * - Left: Full-width vertical buttons (LinkedIn, GitHub, Email, Phone, Checkout Resume)
 * - Right: Creative animated developer/AI assembly visual
 */
export const ContactSplitSection: React.FC = () => {
  return (
    <section id="contact" className="mx-auto max-w-6xl px-5 pb-20 pt-20 sm:px-8">
      <div className="grid overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl lg:grid-cols-2 dark:border-white/[0.08] dark:bg-[#090909] dark:shadow-[0_28px_90px_rgba(0,0,0,0.85)]">
        {/* ==================== LEFT PANEL: FULL-WIDTH VERTICAL BUTTONS ==================== */}
        <div className="flex flex-col justify-between p-7 sm:p-10 lg:p-12">
          <div className="flex items-center justify-start">
            <span className="rounded-md border border-slate-200 px-2.5 py-1 font-mono text-[10px] text-slate-600 dark:border-white/10 dark:text-zinc-300">
              AI &amp; Automation
            </span>
          </div>

          <div className="mx-auto my-9 w-full max-w-sm">
            <h2 className="text-2xl font-medium tracking-tight text-slate-900 sm:text-3xl dark:text-[#fafafa]">
              Let&apos;s Connect
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-slate-600 sm:text-sm dark:text-[#c9c9c9]">
              Reach out for AI Automation, Generative AI, or full-time roles.
            </p>

            {/* All Buttons Vertically Stacked (Full-Width) */}
            <div className="mt-6 flex flex-col gap-2.5">
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
                className="flex h-10 w-full items-center justify-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-4 text-xs font-medium text-slate-800 transition hover:bg-slate-100 dark:border-white/[0.08] dark:bg-[#111111] dark:text-[#dedede] dark:hover:border-white/20 dark:hover:bg-[#181818]"
              >
                <Linkedin className="h-4 w-4 shrink-0 text-cyan-600 dark:text-cyan-400" />
                LinkedIn
              </a>

              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                className="flex h-10 w-full items-center justify-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-4 text-xs font-medium text-slate-800 transition hover:bg-slate-100 dark:border-white/[0.08] dark:bg-[#111111] dark:text-[#dedede] dark:hover:border-white/20 dark:hover:bg-[#181818]"
              >
                <Github className="h-4 w-4 shrink-0 text-violet-600 dark:text-violet-400" />
                GitHub
              </a>

              <a
                href={`mailto:${PROFILE.email}`}
                className="flex h-10 w-full items-center justify-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-4 text-xs font-medium text-slate-800 transition hover:bg-slate-100 dark:border-white/[0.08] dark:bg-[#111111] dark:text-[#dedede] dark:hover:border-white/20 dark:hover:bg-[#181818]"
              >
                <Mail className="h-4 w-4 shrink-0 text-pink-500" />
                Email
              </a>

              <a
                href={`tel:${PROFILE.phone}`}
                className="flex h-10 w-full items-center justify-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-4 text-xs font-medium text-slate-800 transition hover:bg-slate-100 dark:border-white/[0.08] dark:bg-[#111111] dark:text-[#dedede] dark:hover:border-white/20 dark:hover:bg-[#181818]"
              >
                <Phone className="h-4 w-4 shrink-0 text-emerald-500" />
                Phone
              </a>

              <a
                href="/resume.pdf"
                target="_blank"
                rel="noreferrer"
                className="mt-1.5 flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-slate-900 px-5 text-xs font-medium text-white transition-colors hover:bg-slate-800 dark:bg-white dark:text-black dark:hover:bg-zinc-200 sm:text-sm"
              >
                <FileText className="h-4 w-4" />
                Resume
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>

          <p className="flex items-center justify-center gap-1.5 text-[11px] text-slate-500 dark:text-zinc-500">
            <MapPin className="h-3.5 w-3.5" /> {PROFILE.location}
          </p>
        </div>

        {/* ==================== RIGHT PANEL: ANIMATED DEVELOPER ASSEMBLY VISUAL ==================== */}
        <div className="relative flex min-h-[480px] flex-col items-center justify-center gap-6 overflow-hidden bg-gradient-to-b from-[#07070c] via-[#09080e] to-[#120b1a] px-6 py-10 text-center sm:px-8">
          {/* Soft violet floor glow */}
          <div
            className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2"
            style={{
              background:
                'radial-gradient(120% 90% at 50% 100%, rgba(150,60,170,0.22), rgba(150,60,170,0) 70%)',
            }}
          />

          {/* Clean editorial headline */}
          <div className="relative z-10">
            <h3 className="text-3xl font-medium leading-tight tracking-[-0.03em] text-white sm:text-4xl">
              8+ AI Domains. Real
              <br />
              automation solutions.
            </h3>
          </div>

          {/* Animated Developer / AI Core Assembly Visual */}
          <div className="relative z-10 w-full">
            <DeveloperAssemblyVisual />
          </div>
        </div>
      </div>

      <p className="mt-8 text-center text-[11px] text-slate-500 dark:text-zinc-600">
        © {new Date().getFullYear()} {PROFILE.name}. Built with React, TypeScript &amp; Tailwind CSS.
      </p>
    </section>
  );
};

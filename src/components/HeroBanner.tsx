import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

interface HeroBannerProps {
  onExplore: () => void;
  onContact: () => void;
}

const VIDEO_SRC =
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260912_104036_bd6924f6-3c8e-417e-8465-6d03c8c2e9e6.mp4';
const POSTER_SRC =
  'https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/82e7eb75-c65f-490a-99b5-f3d1cad54200.webp';

/**
 * Full-viewport editorial hero banner inspired by the Sellix reference:
 * - Dual cross-fading purple dot-matrix globe video background
 * - Plus Jakarta Sans 2-line masked rise headline
 * - Clean 3-line subtitle with blur-to-focus lift
 * - Crisp primary white pill + dark glass pill CTA pair
 */
export const HeroBanner: React.FC<HeroBannerProps> = ({ onExplore, onContact }) => {
  const videoARef = useRef<HTMLVideoElement>(null);
  const videoBRef = useRef<HTMLVideoElement>(null);

  // Seamless dual-video crossfade loop (matching the reference script)
  useEffect(() => {
    const a = videoARef.current;
    const b = videoBRef.current;
    if (!a || !b) return;

    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      a.pause();
      b.pause();
      try {
        a.currentTime = 0;
      } catch {
        // ignore seek error before metadata
      }
      return;
    }

    const FADE = 0.9;
    let cur: HTMLVideoElement = a;
    let nxt: HTMLVideoElement = b;
    let swapping = false;

    const safePlay = (v: HTMLVideoElement) => {
      const p = v.play();
      if (p && p.catch) p.catch(() => {});
    };
    safePlay(a);

    const tick = () => {
      if (swapping || !cur.duration) return;
      if (cur.duration - cur.currentTime > FADE) return;

      swapping = true;
      const out = cur;
      nxt.currentTime = 0;
      safePlay(nxt);
      nxt.style.opacity = '1';
      out.style.opacity = '0';
      cur = nxt;
      nxt = out;

      window.setTimeout(() => {
        out.pause();
        out.currentTime = 0;
        swapping = false;
      }, FADE * 1000 + 100);
    };

    a.addEventListener('timeupdate', tick);
    b.addEventListener('timeupdate', tick);
    return () => {
      a.removeEventListener('timeupdate', tick);
      b.removeEventListener('timeupdate', tick);
    };
  }, []);

  return (
    <section
      id="home"
      style={{ fontFamily: "'Plus Jakarta Sans', 'Inter', system-ui, sans-serif" }}
      className="relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-black px-5 pt-16 text-white"
    >
      {/* Dual cross-fading purple dot-matrix globe video background */}
      <div
        role="img"
        aria-label="Stylised globe of Earth rendered as a purple dot matrix against a starfield, slowly rotating"
        className="pointer-events-none absolute inset-0 overflow-hidden bg-black"
      >
        <video
          ref={videoARef}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          disablePictureInPicture
          poster={POSTER_SRC}
          style={{ objectPosition: '51% 8%', opacity: 1, transition: 'opacity 0.9s linear' }}
          className="absolute inset-0 h-full w-full object-cover"
        >
          <source src={VIDEO_SRC} type="video/mp4" />
        </video>
        <video
          ref={videoBRef}
          muted
          loop
          playsInline
          preload="auto"
          disablePictureInPicture
          poster={POSTER_SRC}
          style={{ objectPosition: '51% 8%', opacity: 0, transition: 'opacity 0.9s linear' }}
          className="absolute inset-0 h-full w-full object-cover"
        >
          <source src={VIDEO_SRC} type="video/mp4" />
        </video>

        {/* Subtle legibility gradient over the starfield */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,0,0,0.18)_0%,rgba(0,0,0,0.58)_85%)]" />
      </div>

      {/* Centered Hero Composition (matching Sellix proportions & entrance cadence) */}
      <div className="relative z-10 mx-auto max-w-4xl text-center">
        <h1 className="m-0 text-5xl font-medium leading-[1.02] tracking-[-0.025em] text-white sm:text-7xl lg:text-[88px]">
          <span className="block overflow-hidden pt-2 -mt-2">
            <motion.span
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              transition={{ duration: 1.0, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="block"
            >
              Intelligent AI
            </motion.span>
          </span>
          <span className="block overflow-hidden pt-2 -mt-2">
            <motion.span
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              transition={{ duration: 1.0, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="block"
            >
              automation
            </motion.span>
          </span>
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 14, filter: 'blur(4px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ duration: 0.85, delay: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto mt-5 max-w-2xl text-[15.5px] font-light leading-[1.6] tracking-[-0.015em] text-[#f6f6f6] sm:text-[17.5px]"
        >
          Hi, I&apos;m <strong className="font-medium text-white">{PROFILE.name}</strong>, Jr.
          Software Engineer in AI &amp; Automation.
          <br className="hidden sm:inline" /> Building AI Agents, RAG pipelines, Voice AI, and
          Meta/WhatsApp workflows
          <br className="hidden sm:inline" /> · Open to AI Automation &amp; GenAI Opportunities.
        </motion.p>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5">
          <motion.button
            initial={{ opacity: 0, y: 8, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.82, ease: [0.16, 1, 0.3, 1] }}
            onClick={onExplore}
            className="inline-flex h-11 items-center gap-2 rounded-full bg-[#fdfdfd] px-5 text-sm font-medium tracking-[-0.01em] text-[#050505] transition hover:bg-white sm:h-10 sm:text-[13.5px]"
          >
            Explore Projects <ArrowRight className="h-3.5 w-3.5" />
          </motion.button>

          <motion.button
            initial={{ opacity: 0, y: 8, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.9, ease: [0.16, 1, 0.3, 1] }}
            onClick={onContact}
            className="inline-flex h-11 items-center gap-2 rounded-full border border-white/15 bg-black/75 px-5 text-sm font-medium tracking-[-0.01em] text-[#d9d9d9] backdrop-blur-sm transition hover:border-white/30 hover:bg-black/60 hover:text-white sm:h-10 sm:text-[13.5px]"
          >
            Let&apos;s Talk <ArrowRight className="h-3.5 w-3.5" />
          </motion.button>
        </div>
      </div>
    </section>
  );
};

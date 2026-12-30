import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Upload } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

interface GlitchPortraitProps {
  src?: string;
  alt?: string;
}

/**
 * Retro CRT & purple/pink digital glitch portrait frame:
 * - Prominent centered portrait
 * - Subtle RGB / magenta-cyan chromatic separation layers
 * - Animated horizontal slice distortion & flickering pixel blocks
 * - CRT scanlines + subtle noise grain
 * - Graceful fallback + instant local photo preview if /profile.jpg is not yet added
 */
export const GlitchPortrait: React.FC<GlitchPortraitProps> = ({
  src = '/profile.jpg',
  alt = PROFILE.name,
}) => {
  const [imgSrc, setImgSrc] = useState<string>(src);
  const [hasImage, setHasImage] = useState<boolean>(true);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    setImgSrc(url);
    setHasImage(true);
  };

  return (
    <div className="relative mx-auto flex w-full max-w-[280px] flex-col items-center">
      {/* CRT Outer Frame */}
      <div className="group relative aspect-[4/5] w-full overflow-hidden rounded-2xl border border-pink-400/35 bg-[#090612] shadow-[0_0_55px_rgba(233,138,224,0.28),inset_0_0_32px_rgba(124,92,255,0.25)]">
        {/* Base Portrait (or clean monogram placeholder until public/profile.jpg is provided) */}
        {hasImage ? (
          <>
            <img
              src={imgSrc}
              alt={alt}
              onError={() => setHasImage(false)}
              className="relative z-10 h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.03]"
            />

            {/* Red / Magenta Chromatic Aberration Glitch Layer */}
            <motion.img
              src={imgSrc}
              alt=""
              aria-hidden="true"
              animate={{
                x: [0, -3, 2, 0, -4, 0],
                opacity: [0, 0.55, 0.25, 0, 0.6, 0],
              }}
              transition={{
                repeat: Infinity,
                duration: 4.6,
                times: [0, 0.08, 0.14, 0.22, 0.62, 0.72],
                ease: 'easeInOut',
              }}
              style={{
                mixBlendMode: 'screen',
                filter: 'hue-rotate(290deg) saturate(2.2)',
                clipPath: 'inset(18% 0 46% 0)',
              }}
              className="pointer-events-none absolute inset-0 z-20 h-full w-full object-cover object-center"
            />

            {/* Cyan / Violet Chromatic Aberration Slice Layer */}
            <motion.img
              src={imgSrc}
              alt=""
              aria-hidden="true"
              animate={{
                x: [0, 4, -2, 0, 3, 0],
                opacity: [0, 0.5, 0.2, 0, 0.55, 0],
              }}
              transition={{
                repeat: Infinity,
                duration: 5.2,
                times: [0, 0.12, 0.2, 0.28, 0.74, 0.84],
                ease: 'easeInOut',
              }}
              style={{
                mixBlendMode: 'screen',
                filter: 'hue-rotate(175deg) saturate(1.8)',
                clipPath: 'inset(56% 0 16% 0)',
              }}
              className="pointer-events-none absolute inset-0 z-20 h-full w-full object-cover object-center"
            />
          </>
        ) : (
          <div className="relative z-10 flex h-full w-full flex-col items-center justify-center bg-gradient-to-b from-[#170f26] via-[#0e0a18] to-[#080510] p-6 text-center">
            <div className="flex h-20 w-20 items-center justify-center rounded-full border border-pink-400/40 bg-pink-500/10 text-2xl font-bold tracking-wider text-pink-300 shadow-[0_0_28px_rgba(233,138,224,0.3)]">
              {PROFILE.initials}
            </div>
            <p className="mt-4 text-xs font-medium text-zinc-200">{PROFILE.name}</p>
            <p className="mt-1 text-[11px] leading-relaxed text-zinc-400">
              Add your photo at <code className="text-pink-300">public/profile.jpg</code> or
              preview it right now:
            </p>
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-pink-400/40 bg-pink-500/15 px-3.5 py-1.5 text-[11px] font-medium text-pink-200 transition hover:bg-pink-500/30"
            >
              <Upload className="h-3.5 w-3.5" /> Choose Photo
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              className="hidden"
            />
          </div>
        )}

        {/* Purple / Pink Horizontal Glitch Distortion Bars */}
        <motion.div
          aria-hidden="true"
          animate={{
            y: ['-10%', '115%'],
            opacity: [0, 0.55, 0.25, 0.65, 0],
          }}
          transition={{
            repeat: Infinity,
            duration: 4.2,
            ease: 'linear',
          }}
          className="pointer-events-none absolute inset-x-0 z-30 h-5 bg-gradient-to-r from-transparent via-pink-400/35 to-violet-400/40 blur-[1px]"
        />

        {/* Flickering Pixelated Glitch Blocks */}
        <motion.div
          aria-hidden="true"
          animate={{
            opacity: [0, 0.7, 0, 0.5, 0],
            x: [0, 8, -6, 4, 0],
          }}
          transition={{
            repeat: Infinity,
            duration: 3.4,
            times: [0, 0.06, 0.14, 0.58, 0.66],
          }}
          className="pointer-events-none absolute left-3 top-[28%] z-30 h-2.5 w-16 bg-pink-400/45"
        />
        <motion.div
          aria-hidden="true"
          animate={{
            opacity: [0, 0.65, 0, 0.45, 0],
            x: [0, -10, 5, -4, 0],
          }}
          transition={{
            repeat: Infinity,
            duration: 4.1,
            times: [0, 0.18, 0.26, 0.78, 0.86],
          }}
          className="pointer-events-none absolute bottom-[24%] right-4 z-30 h-2 w-20 bg-violet-400/45"
        />

        {/* CRT Scanlines Overlay */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-30 opacity-45"
          style={{
            backgroundImage:
              'repeating-linear-gradient(0deg, rgba(0,0,0,0.42) 0px, rgba(0,0,0,0.42) 1px, rgba(233,138,224,0.06) 2px, transparent 3px)',
          }}
        />

        {/* Subtle Animated Noise / Grain Overlay */}
        <motion.div
          aria-hidden="true"
          animate={{ opacity: [0.06, 0.12, 0.07, 0.11, 0.06] }}
          transition={{ repeat: Infinity, duration: 1.6, ease: 'linear' }}
          className="pointer-events-none absolute inset-0 z-30"
          style={{
            backgroundImage:
              'radial-gradient(rgba(255,255,255,0.22) 1px, transparent 0)',
            backgroundSize: '4px 4px',
          }}
        />

        {/* Soft CRT Vignette & Purple Rim Glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-30 shadow-[inset_0_0_40px_rgba(6,4,12,0.85)]"
        />
      </div>

      {/* Subtle Orbital Ring Accent beneath Portrait */}
      <div className="pointer-events-none -mt-3 h-6 w-56 rounded-[100%] border border-pink-400/35 bg-gradient-to-r from-violet-500/10 via-pink-500/20 to-violet-500/10 blur-[0.5px]" />
    </div>
  );
};

import React from 'react';
import { motion } from 'framer-motion';

interface ViewerFigureProps {
  /** Normalized cursor position: x in [-1, 1], y in [-1, 1] */
  pointerX: number;
  pointerY: number;
  accent: string;
  poseMode: 'standing' | 'chair';
  isSpotlightOpen: boolean;
}

/**
 * Crisp high-resolution layered silhouette figure modeled precisely after the
 * uploaded trench-coat viewer reference — smooth organic contours, rim lighting,
 * natural ground contact shadow, and an articulated right arm that tracks hover/clicks.
 */
export const ViewerFigure: React.FC<ViewerFigureProps> = ({
  pointerX,
  pointerY,
  accent,
  poseMode,
  isSpotlightOpen,
}) => {
  // Subtle natural head/body turn tracking pointer
  const bodyLean = pointerX * 5;
  const headShiftX = pointerX * 3.5;
  // Right arm raises up when hovering higher screens or when a big screen spotlight opens
  const armAngle = isSpotlightOpen
    ? -112
    : -32 - pointerY * 42 + pointerX * 14;

  return (
    <motion.div
      animate={{
        x: pointerX * 14,
        rotate: bodyLean * 0.4,
      }}
      transition={{ type: 'spring', stiffness: 120, damping: 20 }}
      className="pointer-events-none relative flex flex-col items-center select-none"
      style={{
        filter: `drop-shadow(0 0 28px ${accent}33)`,
      }}
    >
      <svg
        width="176"
        height={poseMode === 'standing' ? 268 : 225}
        viewBox="0 0 180 280"
        className="overflow-visible"
      >
        <defs>
          {/* Coat dark depth shading */}
          <linearGradient id="coatGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1b1817" />
            <stop offset="35%" stopColor="#0d0d10" />
            <stop offset="100%" stopColor="#050507" />
          </linearGradient>
          {/* Subtle top warm rim light matching gallery glow */}
          <linearGradient id="rimGrad" x1="0.5" y1="0" x2="0.5" y2="1">
            <stop offset="0%" stopColor="#f5e6d3" stopOpacity="0.6" />
            <stop offset="30%" stopColor={accent} stopOpacity="0.35" />
            <stop offset="100%" stopColor="transparent" />
          </linearGradient>
          <radialGradient id="floorShadow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#000000" stopOpacity="0.88" />
            <stop offset="100%" stopColor="#000000" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Ground contact shadow */}
        <ellipse cx="90" cy="264" rx="56" ry="12" fill="url(#floorShadow)" />

        {/* Optional sleek office swivel chair */}
        {poseMode === 'chair' && (
          <g>
            {/* 5-star chair base */}
            <path
              d="M52 252 L90 240 L128 252 M90 214 L90 244 M68 258 L90 243 L112 258"
              stroke="#191b22"
              strokeWidth="6"
              strokeLinecap="round"
              fill="none"
            />
            {/* Chair backrest peeking behind coat */}
            <rect
              x="54"
              y="108"
              width="72"
              height="96"
              rx="18"
              fill="#121319"
              stroke="rgba(255,255,255,0.12)"
              strokeWidth="1.2"
            />
            <rect x="52" y="198" width="76" height="14" rx="7" fill="#0d0e13" />
          </g>
        )}

        {/* Legs (hidden lower half when seated) */}
        {poseMode === 'standing' ? (
          <g>
            <path d="M68 188 L66 254 C66 260 76 260 80 256 L84 188 Z" fill="#08080b" />
            <path d="M96 188 L98 256 C102 260 112 260 112 254 L110 188 Z" fill="#08080b" />
          </g>
        ) : (
          <g>
            <ellipse cx="74" cy="212" rx="11" ry="26" fill="#08080b" />
            <ellipse cx="106" cy="212" rx="11" ry="26" fill="#08080b" />
          </g>
        )}

        {/* Left relaxed arm */}
        <path
          d="M56 78 C46 98 42 132 41 162 C40 168 48 172 52 164 C56 142 60 114 64 94 Z"
          fill="url(#coatGrad)"
        />
        <ellipse cx="44" cy="171" rx="6" ry="8" fill="#171413" />

        {/* Tailored Trench Coat Body — matches uploaded silhouette accurately */}
        <path
          d="M66 64
             C56 68 50 78 48 92
             L42 184
             C58 194 122 194 138 184
             L132 92
             C130 78 124 68 114 64
             C104 58 76 58 66 64 Z"
          fill="url(#coatGrad)"
        />
        {/* Rim highlight along shoulders */}
        <path
          d="M52 86 C56 69 72 60 90 60 C108 60 124 69 128 86"
          stroke="url(#rimGrad)"
          strokeWidth="2.5"
          fill="none"
        />

        {/* High coat collar */}
        <path
          d="M72 58 L70 43 C78 39 102 39 110 43 L108 58 Z"
          fill="#100f12"
          stroke="rgba(255,255,255,0.08)"
          strokeWidth="0.8"
        />

        {/* Organic Head tracking subtle cursor angle */}
        <g transform={`translate(${headShiftX}, 0)`}>
          <ellipse cx="90" cy="30" rx="14.5" ry="17.5" fill="#151212" />
          {/* Smooth subtle crown rim highlight */}
          <path
            d="M77 25 C79 12 101 12 103 25"
            stroke="#e8d8c8"
            strokeOpacity="0.45"
            strokeWidth="2"
            fill="none"
          />
        </g>

        {/* Articulated RIGHT ARM — smoothly moves like hovering & reaches up on click! */}
        <motion.g
          animate={{ rotate: armAngle }}
          transition={{ type: 'spring', stiffness: 110, damping: 16 }}
          style={{ originX: '120px', originY: '78px' }}
        >
          <path
            d="M114 78 C124 74 132 82 134 94 L138 158 C138 164 128 166 125 158 L116 96 Z"
            fill="url(#coatGrad)"
            stroke={accent}
            strokeOpacity="0.28"
            strokeWidth="0.8"
          />
          {/* Hand */}
          <circle cx="132" cy="166" r="7" fill="#1a1615" />
          {/* Glowing holographic fingertip beacon */}
          <circle cx="132" cy="166" r="11" fill={accent} fillOpacity="0.28" />
          <circle cx="132" cy="166" r="4" fill={accent} />
        </motion.g>
      </svg>
    </motion.div>
  );
};

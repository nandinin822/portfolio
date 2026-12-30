import React from 'react';
import { motion } from 'framer-motion';
import { ProjectItem } from '../data/portfolio';

interface ProjectVisualSvgProps {
  project: ProjectItem;
  size?: 'sm' | 'md' | 'lg';
}

/**
 * Elegant, slow, domain-specific animated SVG visuals representing each project's
 * actual AI/automation functionality.
 */
export const ProjectVisualSvg: React.FC<ProjectVisualSvgProps> = ({
  project,
  size = 'md',
}) => {
  const dims =
    size === 'sm'
      ? 'h-12 w-24'
      : size === 'lg'
        ? 'h-40 w-full max-w-xs'
        : 'h-20 w-40';

  if (project.visualType === 'voice') {
    const bars = [18, 34, 24, 46, 30, 52, 26, 44, 22, 38, 20, 32];
    return (
      <div className={`flex items-center justify-center gap-1 ${dims}`} aria-hidden="true">
        {bars.map((h, i) => (
          <motion.span
            key={i}
            animate={{ height: [`${h * 0.45}%`, `${h}%`, `${h * 0.5}%`] }}
            transition={{
              repeat: Infinity,
              duration: 1.8 + (i % 4) * 0.35,
              ease: 'easeInOut',
              delay: i * 0.08,
            }}
            className="w-1 rounded-full"
            style={{
              backgroundColor: i % 2 === 0 ? project.accent : 'rgba(255,255,255,0.75)',
            }}
          />
        ))}
      </div>
    );
  }

  if (project.visualType === 'flight') {
    return (
      <svg viewBox="0 0 200 90" className={`${dims} overflow-visible`} aria-hidden="true">
        <path
          d="M 22 70 Q 100 4 178 70"
          fill="none"
          stroke="rgba(255,255,255,0.16)"
          strokeWidth="2"
        />
        <motion.path
          d="M 22 70 Q 100 4 178 70"
          fill="none"
          stroke={project.accent}
          strokeWidth="2.2"
          strokeDasharray="6 6"
          animate={{ strokeDashoffset: [24, 0] }}
          transition={{ repeat: Infinity, duration: 2.8, ease: 'linear' }}
        />
        <circle cx="22" cy="70" r="4.5" fill="#ffffff" />
        <motion.circle
          cx="178"
          cy="70"
          r="5"
          fill={project.accent}
          animate={{ scale: [1, 1.35, 1], opacity: [0.85, 1, 0.85] }}
          transition={{ repeat: Infinity, duration: 2.4, ease: 'easeInOut' }}
        />
        <motion.circle
          r="4"
          fill="#ffffff"
          animate={{
            cx: [22, 100, 178],
            cy: [70, 37, 70],
          }}
          transition={{ repeat: Infinity, duration: 3.6, ease: 'easeInOut' }}
        />
      </svg>
    );
  }

  if (project.visualType === 'rag' || project.visualType === 'agents') {
    const nodes = [
      { x: 30, y: 26 },
      { x: 96, y: 14 },
      { x: 166, y: 30 },
      { x: 58, y: 66 },
      { x: 132, y: 68 },
    ];
    const edges = [
      [0, 1],
      [1, 2],
      [0, 3],
      [3, 4],
      [4, 2],
      [1, 3],
    ];
    return (
      <svg viewBox="0 0 200 88" className={dims} aria-hidden="true">
        {edges.map(([a, b], idx) => (
          <motion.line
            key={idx}
            x1={nodes[a].x}
            y1={nodes[a].y}
            x2={nodes[b].x}
            y2={nodes[b].y}
            stroke={project.accent}
            strokeWidth="1.6"
            strokeDasharray="4 4"
            animate={{ strokeDashoffset: [16, 0], strokeOpacity: [0.3, 0.8, 0.3] }}
            transition={{ repeat: Infinity, duration: 3 + idx * 0.3, ease: 'linear' }}
          />
        ))}
        {nodes.map((n, idx) => (
          <g key={idx}>
            <motion.circle
              cx={n.x}
              cy={n.y}
              r="7"
              fill={project.accent}
              fillOpacity="0.18"
              animate={{ r: [6, 10, 6], fillOpacity: [0.15, 0.35, 0.15] }}
              transition={{ repeat: Infinity, duration: 2.6, delay: idx * 0.35 }}
            />
            <circle
              cx={n.x}
              cy={n.y}
              r="3.8"
              fill={idx % 2 === 0 ? '#ffffff' : project.accent}
            />
          </g>
        ))}
      </svg>
    );
  }

  if (project.visualType === 'ocr') {
    return (
      <svg viewBox="0 0 180 90" className={dims} aria-hidden="true">
        <rect
          x="36"
          y="10"
          width="108"
          height="70"
          rx="8"
          fill="rgba(255,255,255,0.04)"
          stroke="rgba(255,255,255,0.2)"
          strokeWidth="1.5"
        />
        {[24, 38, 52, 66].map((y, i) => (
          <rect
            key={y}
            x="50"
            y={y}
            width={i % 2 === 0 ? 78 : 54}
            height="5"
            rx="2.5"
            fill="rgba(255,255,255,0.24)"
          />
        ))}
        {/* Smooth OCR scanning beam */}
        <motion.line
          x1="40"
          x2="140"
          stroke={project.accent}
          strokeWidth="2.5"
          animate={{ y1: [16, 72, 16], y2: [16, 72, 16] }}
          transition={{ repeat: Infinity, duration: 3.2, ease: 'easeInOut' }}
        />
      </svg>
    );
  }

  if (project.visualType === 'automation') {
    return (
      <svg viewBox="0 0 200 88" className={dims} aria-hidden="true">
        <motion.path
          d="M 48 26 L 100 26 L 100 62 L 154 62"
          fill="none"
          stroke={project.accent}
          strokeWidth="2"
          strokeDasharray="6 5"
          animate={{ strokeDashoffset: [22, 0] }}
          transition={{ repeat: Infinity, duration: 2.2, ease: 'linear' }}
        />
        <rect
          x="18"
          y="14"
          width="34"
          height="24"
          rx="6"
          fill="#121524"
          stroke={project.accent}
          strokeWidth="1.5"
        />
        <rect
          x="83"
          y="32"
          width="34"
          height="24"
          rx="6"
          fill="#121524"
          stroke="rgba(255,255,255,0.35)"
          strokeWidth="1.5"
        />
        <rect
          x="150"
          y="50"
          width="34"
          height="24"
          rx="6"
          fill="#121524"
          stroke={project.secondaryAccent}
          strokeWidth="1.5"
        />
      </svg>
    );
  }

  // Chatbot & WhatsApp/Meta live conversational signal
  return (
    <div className={`flex flex-col justify-center gap-2 ${dims}`} aria-hidden="true">
      <motion.div
        animate={{ opacity: [0.55, 1, 0.55], x: [0, 4, 0] }}
        transition={{ repeat: Infinity, duration: 2.6, ease: 'easeInOut' }}
        className="h-3.5 w-3/4 rounded-full"
        style={{ backgroundColor: project.accent + '88' }}
      />
      <motion.div
        animate={{ opacity: [0.45, 0.9, 0.45], x: [0, -4, 0] }}
        transition={{ repeat: Infinity, duration: 2.6, delay: 0.7, ease: 'easeInOut' }}
        className="ml-auto h-3.5 w-3/4 rounded-full bg-white/25"
      />
      <div className="flex items-center gap-1.5 pl-1">
        {[0, 1, 2].map((dot) => (
          <motion.span
            key={dot}
            animate={{ opacity: [0.25, 1, 0.25] }}
            transition={{ repeat: Infinity, duration: 1.4, delay: dot * 0.25 }}
            className="h-1.5 w-1.5 rounded-full"
            style={{ backgroundColor: project.accent }}
          />
        ))}
      </div>
    </div>
  );
};

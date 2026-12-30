import React, { useEffect, useRef, useState } from 'react';

interface LivelineChartProps {
  accent?: string;
  label?: string;
}

/**
 * Inspired by benji.org/liveline — a lightweight 60fps canvas streaming spline chart
 * with zero DOM nodes per data point and automatic pause when tab is hidden.
 */
export const LivelineChart: React.FC<LivelineChartProps> = ({
  accent = '#22d3ee',
  label = 'Agent & Automation Signal',
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [liveValue, setLiveValue] = useState(94.2);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const pointsCount = 48;
    const data: number[] = Array.from({ length: pointsCount }, (_, i) => {
      return 74 + Math.sin(i * 0.35) * 10 + Math.random() * 8;
    });

    let rafId = 0;
    let lastTick = performance.now();
    let hidden = document.hidden;

    const onVisibility = () => {
      hidden = document.hidden;
    };
    document.addEventListener('visibilitychange', onVisibility);

    const draw = (now: number) => {
      rafId = requestAnimationFrame(draw);
      if (hidden) return;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      const width = rect.width;
      const height = rect.height;
      if (canvas.width !== Math.floor(width * dpr) || canvas.height !== Math.floor(height * dpr)) {
        canvas.width = Math.floor(width * dpr);
        canvas.height = Math.floor(height * dpr);
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      if (now - lastTick > 700) {
        lastTick = now;
        const prev = data[data.length - 1];
        const next = Math.max(58, Math.min(99, prev + (Math.random() - 0.46) * 9));
        data.push(next);
        if (data.length > pointsCount) data.shift();
        setLiveValue(Number(next.toFixed(1)));
      }

      ctx.clearRect(0, 0, width, height);

      // Horizontal subtle grid lines
      ctx.strokeStyle = 'rgba(255,255,255,0.06)';
      ctx.lineWidth = 1;
      for (let i = 1; i <= 3; i++) {
        const y = (height / 4) * i;
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      const min = 50;
      const max = 104;
      const stepX = width / (data.length - 1);

      const coords = data.map((val, i) => ({
        x: i * stepX,
        y: height - ((val - min) / (max - min)) * (height - 24) - 12,
      }));

      // Smooth quadratic curve
      const trace = () => {
        ctx.beginPath();
        ctx.moveTo(coords[0].x, coords[0].y);
        for (let i = 1; i < coords.length - 1; i++) {
          const xc = (coords[i].x + coords[i + 1].x) / 2;
          const yc = (coords[i].y + coords[i + 1].y) / 2;
          ctx.quadraticCurveTo(coords[i].x, coords[i].y, xc, yc);
        }
        const last = coords[coords.length - 1];
        ctx.lineTo(last.x, last.y);
      };

      // Area gradient fill
      trace();
      ctx.lineTo(width, height);
      ctx.lineTo(0, height);
      ctx.closePath();
      const grad = ctx.createLinearGradient(0, 0, 0, height);
      grad.addColorStop(0, accent + '44');
      grad.addColorStop(1, 'transparent');
      ctx.fillStyle = grad;
      ctx.fill();

      // Stroke line
      trace();
      ctx.strokeStyle = accent;
      ctx.lineWidth = 2.25;
      ctx.stroke();

      // Pulsing live dot at tip
      const last = coords[coords.length - 1];
      const pulse = 5 + Math.sin(now * 0.008) * 3;
      ctx.beginPath();
      ctx.arc(last.x - 2, last.y, pulse, 0, Math.PI * 2);
      ctx.fillStyle = accent + '44';
      ctx.fill();

      ctx.beginPath();
      ctx.arc(last.x - 2, last.y, 3.5, 0, Math.PI * 2);
      ctx.fillStyle = '#ffffff';
      ctx.fill();
    };

    rafId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(rafId);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [accent]);

  return (
    <div className="glass-panel rounded-2xl p-5">
      <div className="mb-3 flex items-center justify-between">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-wider text-slate-500 dark:text-zinc-400">{label}</p>
          <p className="mt-0.5 text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
            {liveValue}% <span className="text-xs font-medium text-emerald-600 dark:text-emerald-400">demo stream</span>
          </p>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1 text-[11px] font-medium text-emerald-700 dark:border-emerald-400/25 dark:text-emerald-300">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500 dark:bg-emerald-400" />
          60fps Canvas
        </span>
      </div>
      <div className="h-32 w-full">
        <canvas ref={canvasRef} className="h-full w-full" />
      </div>
      <p className="mt-2 text-[11px] text-zinc-500">
        Liveline-inspired simulated real-time canvas telemetry (not production client metrics).
      </p>
    </div>
  );
};

"use client";
import { motion, useTransform, type MotionValue } from "framer-motion";

function gearPath(n: number, r: number, d = 14) {
  const ro = r + d / 2, ri = r - d / 2, step = (Math.PI * 2) / n;
  let p = "";
  for (let i = 0; i < n; i++) {
    const a = i * step;
    ([[a - step * 0.27, ri], [a - step * 0.15, ro], [a + step * 0.15, ro], [a + step * 0.27, ri]] as const)
      .forEach(([ang, rad], j) => {
        p += `${i === 0 && j === 0 ? "M" : "L"}${(rad * Math.cos(ang)).toFixed(2)} ${(rad * Math.sin(ang)).toFixed(2)} `;
      });
  }
  return p + "Z";
}

// سه چرخ‌دنده درگیر (گام برابر ≈ ۳۱٫۴) با نسبت دنده‌های واقعی
const G = [
  { n: 24, r: 120, x: 140, y: 140, phase: 0, ratio: 1 },
  { n: 12, r: 60, x: 320, y: 140, phase: 15, ratio: -2 },
  { n: 16, r: 80, x: 140, y: 340, phase: 11.25, ratio: -1.5 },
];

function Gear({ g, progress }: { g: (typeof G)[number]; progress: MotionValue<number> }) {
  const rotate = useTransform(progress, (v) => g.phase + v * 200 * g.ratio);
  return (
    <g transform={`translate(${g.x} ${g.y})`}>
      <motion.g style={{ rotate }}>
        <path d={gearPath(g.n, g.r)} fill="rgba(216,185,138,.06)" stroke="url(#gold)" strokeWidth="1.4" />
        <circle r={g.r * 0.72} fill="none" stroke="rgba(216,185,138,.25)" />
        <circle r={g.r * 0.16} fill="none" stroke="url(#gold)" strokeWidth="1.4" />
        {Array.from({ length: 6 }, (_, i) => (
          <line key={i} x1={g.r * 0.16} x2={g.r * 0.72} stroke="rgba(216,185,138,.35)"
            transform={`rotate(${i * 60})`} />
        ))}
        <circle r="4" fill="#e0a98c" />
      </motion.g>
    </g>
  );
}

export default function Gears({ progress, className }: { progress: MotionValue<number>; className?: string }) {
  return (
    <svg viewBox="0 0 400 440" className={className} aria-hidden>
      <defs>
        <linearGradient id="gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f6dcc6" /><stop offset=".5" stopColor="#d8b98a" /><stop offset="1" stopColor="#e0a98c" />
        </linearGradient>
      </defs>
      {G.map((g) => (<Gear key={g.n} g={g} progress={progress} />))}
    </svg>
  );
}

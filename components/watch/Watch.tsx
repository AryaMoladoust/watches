"use client";
import { useEffect, useId, useRef } from "react";
import type { Metal } from "@/lib/content";

type Props = { dial?: string; metal?: Metal; strap?: string; live?: boolean; className?: string };

export default function Watch({
  dial = "#0d0d0e",
  metal = ["#f6dcc6", "#cf977a", "#7a4a38"],
  strap = "#1a1411",
  live = true,
  className,
}: Props) {
  const id = useId().replace(/:/g, "");
  const svgRef = useRef<SVGSVGElement>(null);
  const hRef = useRef<SVGGElement>(null);
  const mRef = useRef<SVGGElement>(null);
  const sRef = useRef<SVGGElement>(null);

  // عقربه‌ها مستقیم روی DOM تنظیم می‌شن (بدون ری‌رندر)؛ وقتی ساعت دیده نمی‌شه، حلقه متوقف می‌شه
  useEffect(() => {
    const set = (h: number, m: number, s: number) => {
      hRef.current?.setAttribute("transform", `rotate(${h * 30} 200 200)`);
      mRef.current?.setAttribute("transform", `rotate(${m * 6} 200 200)`);
      sRef.current?.setAttribute("transform", `rotate(${s * 6} 200 200)`);
    };
    if (!live) { set(10 + 8 / 60, 8 + 36 / 60, 36); return; }

    let raf = 0;
    const tick = () => {
      const d = new Date();
      const s = d.getSeconds() + d.getMilliseconds() / 1000;
      const m = d.getMinutes() + s / 60;
      set((d.getHours() % 12) + m / 60, m, s);
      raf = requestAnimationFrame(tick);
    };
    tick();
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { if (!raf) tick(); }
      else { cancelAnimationFrame(raf); raf = 0; }
    });
    if (svgRef.current) io.observe(svgRef.current);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, [live]);

  const rays = Array.from({ length: live ? 90 : 45 }, (_, i) => i * (live ? 4 : 8));
  const ticks = Array.from({ length: 60 }, (_, i) => i).filter((i) => i % 5 !== 0);
  const [L, M, D] = metal;

  return (
    <svg ref={svgRef} viewBox="0 -100 400 600" className={className} role="img" aria-label="ساعت AURUM">
      <defs>
        <linearGradient id={`m${id}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={L} /><stop offset=".5" stopColor={M} /><stop offset="1" stopColor={D} />
        </linearGradient>
        <linearGradient id={`b${id}`} x1="1" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={D} /><stop offset=".5" stopColor={L} /><stop offset="1" stopColor={M} />
        </linearGradient>
        <radialGradient id={`d${id}`} cx=".35" cy=".3" r=".9">
          <stop offset="0" stopColor={dial} /><stop offset="1" stopColor="#000" stopOpacity=".55" />
        </radialGradient>
        <linearGradient id={`s${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={strap} stopOpacity="0" />
          <stop offset=".3" stopColor={strap} /><stop offset=".7" stopColor={strap} />
          <stop offset="1" stopColor={strap} stopOpacity="0" />
        </linearGradient>
        <linearGradient id={`g${id}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity=".22" />
          <stop offset=".45" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
      </defs>

      <rect x="150" y="-100" width="100" height="240" rx="14" fill={`url(#s${id})`} />
      <rect x="150" y="260" width="100" height="240" rx="14" fill={`url(#s${id})`} />
      {[162, 238].map((x) => (
        <g key={x} stroke={L} strokeOpacity=".35" strokeWidth="1" strokeDasharray="4 5">
          <line x1={x} y1="-60" x2={x} y2="70" /><line x1={x} y1="330" x2={x} y2="460" />
        </g>
      ))}

      <rect x="346" y="184" width="24" height="32" rx="5" fill={`url(#b${id})`} />
      <circle cx="200" cy="200" r="152" fill={`url(#m${id})`} />
      <circle cx="200" cy="200" r="139" fill={`url(#b${id})`} />
      <circle cx="200" cy="200" r="130" fill="#0a0807" />
      <circle cx="200" cy="200" r="128" fill={dial} />

      <g stroke="#fff" strokeOpacity=".05" strokeWidth="1.2">
        {rays.map((a) => (
          <line key={a} x1="200" y1="200" x2="200" y2="72" transform={`rotate(${a} 200 200)`} />
        ))}
      </g>
      <circle cx="200" cy="200" r="128" fill={`url(#d${id})`} />
      {ticks.map((i) => (
        <line key={i} x1="200" y1="78" x2="200" y2="82" stroke={L} strokeOpacity=".55" strokeWidth=".8"
          transform={`rotate(${i * 6} 200 200)`} />
      ))}
      {Array.from({ length: 12 }, (_, i) => (
        <rect key={i} x="196.5" y="84" width="7" height={i % 3 === 0 ? 28 : 18} rx="1.5"
          fill={`url(#m${id})`} transform={`rotate(${i * 30} 200 200)`} />
      ))}
      <text x="200" y="152" textAnchor="middle" fontSize="15" letterSpacing="5"
        fill={L} style={{ fontFamily: "var(--font-latin), serif" }}>AURUM</text>
      <text x="200" y="262" textAnchor="middle" fontSize="6.5" letterSpacing="3.5"
        fill={L} fillOpacity=".6">AUTOMATIC · 21 JEWELS</text>

      <g ref={hRef}><path d="M195.5 214 L200 122 L204.5 214 Z" fill={`url(#m${id})`} /></g>
      <g ref={mRef}><path d="M197.5 216 L200 86 L202.5 216 Z" fill={`url(#m${id})`} /></g>
      <g ref={sRef}>
        <line x1="200" y1="236" x2="200" y2="80" stroke="#f0b090" strokeWidth="1.1" />
        <circle cx="200" cy="232" r="3.5" fill="#f0b090" />
      </g>
      <circle cx="200" cy="200" r="6" fill={`url(#m${id})`} />
      <circle cx="200" cy="200" r="2" fill="#0a0807" />
      <circle cx="200" cy="200" r="128" fill={`url(#g${id})`} pointerEvents="none" />
    </svg>
  );
}

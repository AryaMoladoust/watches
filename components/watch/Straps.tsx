"use client";
import { AnimatePresence, motion } from "framer-motion";
import type { Metal } from "@/lib/content";

export type StrapKind = "leather" | "metal" | "fabric";
type Props = { uid: string; kind: StrapKind; color: string; accent?: string; metal: Metal; id: string; animated: boolean };

const outEase = [0.23, 1, 0.32, 1] as const;
const DIST = 36; // فاصلهٔ ورود/خروج بند (واحد SVG)

function Half({ top, kind, color, accent = "#c9a96e", metal, uid }: Omit<Props, "id" | "animated"> & { top: boolean }) {
  const y0 = top ? -100 : 250, h = 250;
  const [, , D] = metal;

  if (kind === "metal") {
    const rows = Array.from({ length: Math.ceil(h / 22) }, (_, i) => y0 + i * 22);
    return (
      <g>
        <rect x="150" y={y0} width="100" height={h} fill={`url(#sm${uid})`} />
        {rows.map((y) => (<line key={y} x1="150" x2="250" y1={y} y2={y} stroke={D} strokeOpacity=".55" />))}
        {[184, 216].map((x) => (<line key={x} x1={x} x2={x} y1={y0} y2={y0 + h} stroke={D} strokeOpacity=".3" />))}
      </g>
    );
  }
  if (kind === "fabric") {
    return (
      <g>
        <rect x="150" y={y0} width="100" height={h} fill={color} />
        <rect x="150" y={y0} width="100" height={h} fill={`url(#wv${uid})`} />
        <rect x="190" y={y0} width="20" height={h} fill={accent} />
        <rect x="150" y={y0} width="3" height={h} fill={accent} opacity=".6" />
        <rect x="247" y={y0} width="3" height={h} fill={accent} opacity=".6" />
      </g>
    );
  }
  return (
    <g>
      <rect x="150" y={y0} width="100" height={h} rx="14" fill={color} />
      <rect x="150" y={y0} width="18" height={h} rx="8" fill="#fff" opacity=".05" />
      {[162, 238].map((x) => (
        <line key={x} x1={x} x2={x} y1={y0} y2={y0 + h} stroke={metal[0]} strokeOpacity=".35" strokeDasharray="4 5" />
      ))}
    </g>
  );
}

export default function Straps({ uid, kind, color, accent, metal, id, animated }: Props) {
  const half = (top: boolean) => {
    const Y = top ? -DIST : DIST;
    const art = <Half top={top} uid={uid} kind={kind} color={color} accent={accent} metal={metal} />;
    return (
      <g mask={`url(#${top ? "mt" : "mb"}${uid})`}>
        {animated ? (
          <AnimatePresence initial={false}>
            <motion.g key={`${top ? "t" : "b"}-${id}`}
              initial={{ opacity: 0, y: Y }}
              animate={{ opacity: 1, y: 0, transition: { duration: 0.4, ease: outEase, delay: top ? 0 : 0.04 } }}
              exit={{ opacity: 0, y: Y, transition: { duration: 0.18, ease: outEase } }}>
              {art}
            </motion.g>
          </AnimatePresence>
        ) : art}
      </g>
    );
  };

  return (
    <>
      <defs>
        <linearGradient id={`sm${uid}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor={metal[2]} /><stop offset=".25" stopColor={metal[0]} />
          <stop offset=".5" stopColor={metal[1]} /><stop offset=".75" stopColor={metal[0]} /><stop offset="1" stopColor={metal[2]} />
        </linearGradient>
        <pattern id={`wv${uid}`} width="4" height="4" patternUnits="userSpaceOnUse">
          <rect width="4" height="1.2" fill="#fff" opacity=".09" />
        </pattern>
        <linearGradient id={`gt${uid}`} gradientUnits="userSpaceOnUse" x1="0" y1="-100" x2="0" y2="60">
          <stop offset="0" stopColor="#000" /><stop offset=".45" stopColor="#fff" />
        </linearGradient>
        <linearGradient id={`gb${uid}`} gradientUnits="userSpaceOnUse" x1="0" y1="340" x2="0" y2="500">
          <stop offset="0" stopColor="#fff" /><stop offset=".55" stopColor="#fff" /><stop offset="1" stopColor="#000" />
        </linearGradient>
        <mask id={`mt${uid}`} maskUnits="userSpaceOnUse" x="0" y="-100" width="400" height="260">
          <rect x="0" y="-100" width="400" height="260" fill={`url(#gt${uid})`} />
        </mask>
        <mask id={`mb${uid}`} maskUnits="userSpaceOnUse" x="0" y="240" width="400" height="260">
          <rect x="0" y="240" width="400" height="260" fill={`url(#gb${uid})`} />
        </mask>
      </defs>
      {half(true)}
      {half(false)}
    </>
  );
}

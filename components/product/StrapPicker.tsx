"use client";
import { AnimatePresence, motion } from "framer-motion";
import { productPage as t, straps, type Strap } from "@/lib/content";
import { toman } from "@/lib/format";
import s from "./StrapPicker.module.css";

type Props = { value: Strap; onChange: (id: string) => void };

export default function StrapPicker({ value, onChange }: Props) {
  const move = (dir: 1 | -1) => {
    const i = straps.findIndex((x) => x.id === value.id);
    onChange(straps[(i + dir + straps.length) % straps.length].id);
  };
  return (
    <div>
      <div className={s.label}>
        <span>{t.chooseStrap}</span>
        <span className={s.name}>
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.b key={value.id}
              initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.18, ease: [0.23, 1, 0.32, 1] }}>{value.name}</motion.b>
          </AnimatePresence>
        </span>
      </div>

      <div role="radiogroup" aria-label={t.chooseStrap} className={s.row}
        onKeyDown={(e) => {
          // RTL: راست = قبلی، چپ = بعدی
          if (e.key === "ArrowLeft" || e.key === "ArrowDown") { e.preventDefault(); move(1); }
          if (e.key === "ArrowRight" || e.key === "ArrowUp") { e.preventDefault(); move(-1); }
        }}>
        {straps.map((st) => {
          const on = st.id === value.id;
          return (
            <button key={st.id} role="radio" aria-checked={on} aria-label={st.name}
              tabIndex={on ? 0 : -1} className={s.opt} onClick={() => onChange(st.id)}>
              {on && (
                <motion.span layoutId="strap-ring" className={s.ring}
                  transition={{ type: "spring", duration: 0.35, bounce: 0.12 }} />
              )}
              <span className={s.swatch} data-kind={st.kind} style={{ background: st.swatch, color: st.color }} />
            </button>
          );
        })}
      </div>
      <p className={s.delta}>{value.delta ? `+${toman(value.delta)} ${t.currency}` : t.free}</p>
    </div>
  );
}

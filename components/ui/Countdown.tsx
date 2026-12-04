"use client";
import { useEffect, useState } from "react";
import s from "./Countdown.module.css";

const fa = new Intl.NumberFormat("fa-IR", { minimumIntegerDigits: 2, useGrouping: false });
const split = (ms: number) => {
  const t = Math.max(0, Math.floor(ms / 1000));
  return [Math.floor(t / 86400), Math.floor((t % 86400) / 3600), Math.floor((t % 3600) / 60), t % 60];
};

export default function Countdown({ deadline, units }: { deadline: string; units: string[] }) {
  const [v, setV] = useState<number[] | null>(null);

  useEffect(() => {
    const end = new Date(deadline).getTime();
    const tick = () => setV(split(end - Date.now()));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [deadline]);

  return (
    <ul className={s.list}>
      {units.map((u, i) => (
        <li key={u}><b>{v ? fa.format(v[i]) : "––"}</b><span>{u}</span></li>
      ))}
    </ul>
  );
}

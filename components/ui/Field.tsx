"use client";
import { useRef } from "react";
import s from "./Field.module.css";

type Props = { id: string; label: string; error?: string; children: React.ReactNode };

// برچسب + کنترل + پیام خطا (باز و بسته شدن با CSS، قابل‌قطع)
export default function Field({ id, label, error, children }: Props) {
  const last = useRef("");
  if (error) last.current = error;
  return (
    <div className={s.field}>
      <label htmlFor={id}>{label}</label>
      {children}
      <div className={s.err} data-on={!!error} id={`${id}-err`} role="alert"><p>{last.current}</p></div>
    </div>
  );
}

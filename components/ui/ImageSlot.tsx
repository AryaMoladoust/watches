"use client";
import { useState } from "react";
import Image from "next/image";
import s from "./ImageSlot.module.css";

type Props = { src?: string; alt: string; ratio?: string; className?: string; slotKey?: string; fill?: boolean; label?: string };

// اگه src نباشه یا لود نشه، یک کاشی تیره و ساکت با واترمارک برند نشان داده می‌شود
export default function ImageSlot({ src, alt, ratio = "4/3", className = "", slotKey, fill, label }: Props) {
  const [failed, setFailed] = useState(false);
  return (
    <div className={`${s.slot} ${fill ? s.fill : ""} ${className}`} style={fill ? undefined : { aspectRatio: ratio }} data-slot={slotKey}>
      {src && !failed ? (
        <Image src={src} alt={alt} fill sizes="(max-width:860px) 84vw, 33vw" className={s.img} onError={() => setFailed(true)} />
      ) : (
        <span className={s.empty} role="img" aria-label={alt}>AURUM</span>
      )}
      {label ? <span className={s.label}>{label}</span> : null}
    </div>
  );
}

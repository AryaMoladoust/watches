"use client";
import { useState } from "react";
import Image from "next/image";
import s from "./ImageSlot.module.css";

type Props = { src?: string; alt: string; ratio?: string; label?: string; className?: string };

// اگه src بدی عکس نشون می‌ده؛ اگه خالی یا خراب بود، کادر خالی شیک
export default function ImageSlot({ src, alt, ratio = "4/3", label, className = "" }: Props) {
  const [failed, setFailed] = useState(false);
  return (
    <div className={`${s.slot} ${className}`} style={{ aspectRatio: ratio }}>
      {src && !failed ? (
        <Image src={src} alt={alt} fill sizes="(max-width:860px) 84vw, 33vw" className={s.img} onError={() => setFailed(true)} />
      ) : (
        <span className={s.empty} aria-label={alt}>
          <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.3">
            <rect x="3" y="5" width="18" height="14" rx="2.5" /><circle cx="12" cy="12" r="3.4" /><path d="M8 5l1.2-2h5.6L16 5" />
          </svg>
          {label}
        </span>
      )}
    </div>
  );
}

"use client";
import { useEffect } from "react";
import Lenis from "lenis";

// اسکرول نرم فقط برای ماوس/تاچ‌پد؛ روی موبایل اسکرول بومی (روان‌تر و سبک‌تر) می‌ماند
export default function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // لمسی: اسکرول بومی مرورگر (با اینرسی خودش) بهترین حس را دارد؛ Lenis و حلقهٔ rAF اضافه لازم نیست
    if (window.matchMedia("(hover: none) and (pointer: coarse)").matches) return;
    const lenis = new Lenis({ lerp: 0.12, smoothWheel: true });
    let raf = requestAnimationFrame(function loop(t) {
      lenis.raf(t);
      raf = requestAnimationFrame(loop);
    });
    return () => { cancelAnimationFrame(raf); lenis.destroy(); };
  }, []);
  return null;
}

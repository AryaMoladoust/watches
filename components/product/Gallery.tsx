"use client";
import { useEffect, useRef, useState } from "react";
import Watch from "@/components/watch/Watch";
import ImageSlot from "@/components/ui/ImageSlot";
import { productPage as t, type Product, type Strap } from "@/lib/content";
import s from "./Gallery.module.css";

const VIEW = {
  full: undefined,
  dial: "56 56 288 288",
  crown: "232 120 160 160",
} as const;

type Slide = { key: "full" | "dial" | "crown" | "photo"; label: string; src?: string };

export default function Gallery({ product, strap }: { product: Product; strap: Strap }) {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const first = useRef(true);

  const photos = product.gallery?.length ? product.gallery : [undefined];
  const slides: Slide[] = [
    { key: "full", label: t.views[0] }, { key: "dial", label: t.views[1] }, { key: "crown", label: t.views[2] },
    ...photos.map((src) => ({ key: "photo" as const, label: t.views[3], src })),
  ];

  const go = (i: number) =>
    ref.current?.children[i]?.scrollIntoView({ behavior: "smooth", inline: "start", block: "nearest" });

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.intersectionRatio >= 0.6 && setActive(Number((e.target as HTMLElement).dataset.i))),
      { root, threshold: [0.6] }
    );
    Array.from(root.children).forEach((c) => io.observe(c));
    return () => io.disconnect();
  }, [slides.length]);

  // تغییر بند: برگرد به نمای کامل تا نتیجه دیده بشه
  useEffect(() => {
    if (first.current) { first.current = false; return; }
    go(0);
  }, [strap.id]);

  const art = (sl: Slide, big: boolean) => {
    if (sl.key === "photo") return <ImageSlot src={sl.src} alt={sl.label} ratio="1/1" label={big ? "جای عکس روی مچ" : ""} className={s.photo} />;
    return (
      <Watch className={s.svg} dial={product.dial} metal={product.metal} live={big && sl.key !== "crown"}
        viewBox={VIEW[sl.key]} strap={strap.color} strapKind={strap.kind} strapAccent={strap.accent}
        strapId={strap.id} animateStrap={big && sl.key === "full"} />
    );
  };

  return (
    <div className={s.wrap}>
      <div ref={ref} className={s.stage} role="group" aria-label={product.name}>
        {slides.map((sl, i) => (
          <div key={i} className={s.slide} data-i={i} aria-label={sl.label}>{art(sl, true)}</div>
        ))}
      </div>
      <div className={s.thumbs} role="group" aria-label="گالری">
        {slides.map((sl, i) => (
          <button key={i} className={s.thumb} aria-label={sl.label} aria-current={i === active} onClick={() => go(i)}>
            <span className={s.pv}>{art(sl, false)}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

"use client";
import { Children, useEffect, useRef, useState } from "react";
import s from "./Carousel.module.css";

type Props = { children: React.ReactNode; className?: string; label: string };

// گرید روی دسکتاپ، اسلایدر اسنپ لمسی روی موبایل؛ بدون محاسبهٔ scrollLeft (امن برای RTL)
export default function Carousel({ children, className = "", label }: Props) {
  const ref = useRef<HTMLUListElement>(null);
  const [active, setActive] = useState(0);
  const items = Children.toArray(children);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries)
          if (e.intersectionRatio >= 0.6) setActive(Number((e.target as HTMLElement).dataset.i));
      },
      { root, threshold: [0.6] }
    );
    root.querySelectorAll("li").forEach((li) => io.observe(li));
    return () => io.disconnect();
  }, [items.length]);

  const go = (i: number) =>
    ref.current?.children[i]?.scrollIntoView({ behavior: "smooth", inline: "start", block: "nearest" });

  return (
    <>
      <ul ref={ref} role="list" aria-label={label} className={className}>
        {items.map((c, i) => (<li key={i} data-i={i}>{c}</li>))}
      </ul>
      <div className={s.dots} role="group" aria-label={`${label} - صفحه‌ها`}>
        {items.map((_, i) => (
          <button key={i} className={s.dot} aria-label={`${i + 1}`}
            aria-current={i === active} onClick={() => go(i)} />
        ))}
      </div>
    </>
  );
}

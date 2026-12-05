"use client";
import { useEffect, useRef } from "react";
import Link from "next/link";
import { AnimatePresence, animate, motion, useMotionValue, useReducedMotion } from "framer-motion";
import Watch from "@/components/watch/Watch";
import { lineKey, useCart } from "./CartProvider";
import { cartText as t, getProduct, getStrap } from "@/lib/content";
import { toman } from "@/lib/format";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { MOBILE_QUERY } from "@/lib/motion";
import s from "./CartDrawer.module.css";

const drawerEase = [0.32, 0.72, 0, 1] as const; // --ease-drawer
const outEase = [0.23, 1, 0.32, 1] as const;     // --ease-out
const SWIPE = 110;

export default function CartDrawer() {
  const { open, lines, count, closeCart, setQty, remove } = useCart();
  const mobile = useMediaQuery(MOBILE_QUERY);
  const reduce = !!useReducedMotion();
  const dialog = useRef<HTMLDivElement>(null);
  const viaKeyboard = useRef(false);
  const dragY = useMotionValue(0);
  const drag = useRef<{ id: number; startY: number; t: number } | null>(null);

  const rows = lines
    .map((l) => ({ l, p: getProduct(l.productId), st: getStrap(l.strapId) }))
    .filter((r): r is { l: typeof r.l; p: NonNullable<typeof r.p>; st: typeof r.st } => !!r.p);
  const subtotal = rows.reduce((a, r) => a + (r.p.price + r.st.delta) * r.l.qty, 0);

  // قفل اسکرول، فوکوس، Escape (بدون انیمیشن)، تله‌ی Tab، برگرداندن فوکوس
  useEffect(() => {
    if (!open) return;
    viaKeyboard.current = false;
    dragY.set(0);
    const opener = document.activeElement as HTMLElement | null;
    document.documentElement.style.overflow = "hidden";
    dialog.current?.focus({ preventScroll: true });

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") { viaKeyboard.current = true; closeCart(); return; }
      if (e.key !== "Tab" || !dialog.current) return;
      const f = dialog.current.querySelectorAll<HTMLElement>("button:not([disabled]),a[href]");
      if (!f.length) return;
      const first = f[0], last = f[f.length - 1], cur = document.activeElement;
      if (e.shiftKey && (cur === first || cur === dialog.current)) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && cur === last) { e.preventDefault(); first.focus(); }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
      opener?.focus?.({ preventScroll: true });
    };
  }, [open, closeCart, dragY]);

  // درگ برای بستن (فقط موبایل): فشار از کنار، سرعت، pointer capture، محافظت چندلمسی
  const onDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!mobile || drag.current || (e.target as HTMLElement).closest("button")) return;
    drag.current = { id: e.pointerId, startY: e.clientY, t: performance.now() };
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d || e.pointerId !== d.id) return;
    const dy = e.clientY - d.startY;
    dragY.set(dy > 0 ? dy : -Math.min(36, Math.pow(-dy, 0.7))); // بالا: اصطکاک، نه دیوار
  };
  const onUp = (e: React.PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d || e.pointerId !== d.id) return;
    drag.current = null;
    const dy = e.clientY - d.startY;
    const v = dy / Math.max(1, performance.now() - d.t);
    if (dy >= SWIPE || (dy > 24 && v > 0.11)) closeCart(); // dragY می‌ماند تا خروج از همان نقطه ادامه پیدا کند
    else animate(dragY, 0, { type: "spring", duration: 0.5, bounce: 0.2 });
  };

  const hidden = mobile ? "translateY(100%)" : "translateX(-100%)";
  const shown = mobile ? "translateY(0%)" : "translateX(0%)";
  const sheetV = {
    hidden: { transform: hidden, opacity: reduce ? 0 : 1 },
    show: { transform: shown, opacity: 1, transition: { duration: reduce ? 0.2 : 0.5, ease: drawerEase } },
    exit: (kb: boolean) => ({
      transform: hidden, opacity: reduce ? 0 : 1,
      transition: { duration: kb ? 0 : reduce ? 0.15 : 0.3, ease: drawerEase }, // خروج سریع‌تر از ورود
    }),
  };
  const scrimV = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { duration: 0.3, ease: outEase } },
    exit: (kb: boolean) => ({ opacity: 0, transition: { duration: kb ? 0 : 0.2, ease: outEase } }),
  };

  return (
    <AnimatePresence custom={viaKeyboard.current}>
      {open && (
        <motion.div key="cart" className={s.root} data-lenis-prevent initial="hidden" animate="show" exit="exit">
          <motion.div className={s.scrim} variants={scrimV} onClick={closeCart} />
          <motion.div className={s.wrap} variants={sheetV}>
            <motion.div ref={dialog} role="dialog" aria-modal="true" aria-labelledby="cart-title"
              tabIndex={-1} className={s.sheet} style={{ y: dragY }}>
              <div className={s.grab} onPointerDown={onDown} onPointerMove={onMove} onPointerUp={onUp} onPointerCancel={onUp}>
                <span className={s.handle} aria-hidden />
                <div className={s.head}>
                  <h2 id="cart-title">{t.title} <small>({toman(count)})</small></h2>
                  <button className={s.close} onClick={closeCart} aria-label={t.close}>
                    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M6 6l12 12M18 6L6 18" /></svg>
                  </button>
                </div>
              </div>

              <div className={s.body}>
                {rows.length === 0 ? (
                  <div className={s.empty}>
                    <p>{t.empty}</p>
                    <Link href="/#bestsellers" onClick={closeCart}>{t.browse}</Link>
                  </div>
                ) : (
                  <ul className={s.list}>
                    <AnimatePresence>
                      {rows.map(({ l, p, st }, i) => {
                        const k = lineKey(l);
                        return (
                          <motion.li key={k} layout="position"
                            initial={{ opacity: 0, y: 14 }}
                            animate={{ opacity: 1, y: 0, transition: { duration: 0.35, ease: outEase, delay: 0.1 + i * 0.04 } }}
                            exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.18, ease: outEase } }}>
                            <div className={s.thumb}>
                              <Watch live={false} dial={p.dial} metal={p.metal} strap={st.color}
                                strapKind={st.kind} strapAccent={st.accent} strapId={st.id} />
                            </div>
                            <div className={s.info}>
                              <Link href={`/products/${p.id}`} onClick={closeCart}><h3>{p.name}</h3></Link>
                              <p>{st.name}</p>
                              <div className={s.qty}>
                                <button aria-label="−" onClick={() => setQty(k, l.qty - 1)}>−</button>
                                <span>{toman(l.qty)}</span>
                                <button aria-label="+" disabled={l.qty >= 5} onClick={() => setQty(k, l.qty + 1)}>+</button>
                              </div>
                            </div>
                            <div className={s.side}>
                              <b>{toman((p.price + st.delta) * l.qty)}</b>
                              <small>{t.currency}</small>
                              <button className={s.rm} onClick={() => remove(k)}>{t.remove}</button>
                            </div>
                          </motion.li>
                        );
                      })}
                    </AnimatePresence>
                  </ul>
                )}
              </div>

              {rows.length > 0 && (
                <div className={s.foot}>
                  <dl>
                    <div><dt>{t.shipping}</dt><dd>{t.free}</dd></div>
                    <div className={s.total}><dt>{t.subtotal}</dt><dd>{toman(subtotal)} <small>{t.currency}</small></dd></div>
                  </dl>
                  <Link href="/checkout" onClick={closeCart} className={s.checkout}>{t.checkout}</Link>
                  <p>{t.note}</p>
                </div>
              )}
            </motion.div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

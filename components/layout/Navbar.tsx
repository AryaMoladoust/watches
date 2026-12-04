"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { useCart } from "@/components/cart/CartProvider";
import { brand, navLinks } from "@/lib/content";
import { toman } from "@/lib/format";
import { ease } from "@/lib/motion";
import s from "./Navbar.module.css";

const origin = "40px calc(36px + env(safe-area-inset-top))";

export default function Navbar() {
  const { scrollY } = useScroll();
  const { count, openCart } = useCart();
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  useMotionValueEvent(scrollY, "change", (v) => setSolid(v > 40));

  useEffect(() => {
    if (!open) return;
    document.documentElement.style.overflow = "hidden";
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", esc);
    return () => { document.documentElement.style.overflow = ""; window.removeEventListener("keydown", esc); };
  }, [open]);

  return (
    <>
      <motion.header className={`${s.nav} ${solid || open ? s.solid : ""}`}
        initial={{ y: -40, opacity: 0 }} animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease, delay: 0.1 }}>
        <Link href="/" className={s.logo} onClick={() => setOpen(false)}>{brand}</Link>
        <nav className={s.links}>
          {navLinks.map((l) => (<Link key={l.href} href={l.href}>{l.label}</Link>))}
        </nav>
        <div className={s.end}>
          <button className={s.cart} onClick={openCart} aria-label="سبد خرید">
            سبد خرید (<motion.b key={count} className={s.count}
              initial={count ? { scale: 1.35 } : false} animate={{ scale: 1 }}
              transition={{ duration: 0.2, ease }}>{toman(count)}</motion.b>)
          </button>
          <button className={`${s.burger} ${open ? s.on : ""}`} onClick={() => setOpen(!open)}
            aria-label="منو" aria-expanded={open}><i /><i /></button>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div className={s.sheet}
            initial={{ clipPath: `circle(0% at ${origin})` }}
            animate={{ clipPath: `circle(150% at ${origin})`, transition: { duration: 0.5, ease } }}
            exit={{ clipPath: `circle(0% at ${origin})`, transition: { duration: 0.28, ease } }}>
            <ul>
              {navLinks.map((l, i) => (
                <motion.li key={l.href} initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0, transition: { duration: 0.5, ease, delay: 0.12 + i * 0.05 } }}>
                  <Link href={l.href} onClick={() => setOpen(false)}>{l.label}</Link>
                </motion.li>
              ))}
            </ul>
            <p className={s.sheetFoot}>ارسال رایگان · گارانتی ۵ ساله · اصالت تضمین‌شده</p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

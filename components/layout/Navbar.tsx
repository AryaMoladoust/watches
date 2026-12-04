"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { brand, navLinks } from "@/lib/content";
import { ease } from "@/lib/motion";
import s from "./Navbar.module.css";

export default function Navbar() {
  const { scrollY } = useScroll();
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  useMotionValueEvent(scrollY, "change", (v) => setSolid(v > 40));

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    return () => { document.documentElement.style.overflow = ""; };
  }, [open]);

  return (
    <>
      <motion.header className={`${s.nav} ${solid || open ? s.solid : ""}`}
        initial={{ y: -40, opacity: 0 }} animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1, ease, delay: 0.1 }}>
        <a href="#top" className={s.logo}>{brand}</a>
        <nav className={s.links}>
          {navLinks.map((l) => (<a key={l.href} href={l.href}>{l.label}</a>))}
        </nav>
        <div className={s.end}>
          <a href="#" className={s.cart}>سبد خرید (۰)</a>
          <button className={`${s.burger} ${open ? s.on : ""}`} onClick={() => setOpen(!open)}
            aria-label="منو" aria-expanded={open}><i /><i /></button>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div className={s.sheet}
            initial={{ clipPath: "circle(0% at 40px 36px)" }}
            animate={{ clipPath: "circle(150% at 40px 36px)" }}
            exit={{ clipPath: "circle(0% at 40px 36px)" }}
            transition={{ duration: 0.7, ease }}>
            <ul>
              {navLinks.map((l, i) => (
                <motion.li key={l.href} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, ease, delay: 0.2 + i * 0.07 }}>
                  <a href={l.href} onClick={() => setOpen(false)}>{l.label}</a>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

"use client";
import { useState } from "react";
import Link from "next/link";
import { motion, useMotionValueEvent, useScroll } from "framer-motion";
import { useCart } from "@/components/cart/CartProvider";
import { brand, navLinks } from "@/lib/content";
import { toman } from "@/lib/format";
import { ease } from "@/lib/motion";
import s from "./Navbar.module.css";

// دسکتاپ: لینک‌ها + سبد. موبایل (≤860): فقط لوگو؛ ناوبری در MobileNav پایین صفحه است.
export default function Navbar() {
  const { scrollY } = useScroll();
  const { count, openCart } = useCart();
  const [solid, setSolid] = useState(false);
  useMotionValueEvent(scrollY, "change", (v) => setSolid(v > 40));

  return (
    <motion.header className={`${s.nav} ${solid ? s.solid : ""}`}
      initial={{ y: -40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.8, ease, delay: 0.1 }}>
      <Link href="/" className={s.logo}>{brand}</Link>
      <nav className={s.links}>
        {navLinks.map((l) => (<Link key={l.href} href={l.href}>{l.label}</Link>))}
      </nav>
      <div className={s.end}>
        <button className={s.cart} onClick={openCart} aria-label="سبد خرید">
          سبد خرید (<motion.b key={count} className={s.count}
            initial={count ? { scale: 1.35 } : false} animate={{ scale: 1 }}
            transition={{ duration: 0.2, ease }}>{toman(count)}</motion.b>)
        </button>
      </div>
    </motion.header>
  );
}

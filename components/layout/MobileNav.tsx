"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import Icon from "@/components/ui/Icon";
import { useCart } from "@/components/cart/CartProvider";
import { mobileNavText as t } from "@/lib/content";
import { toman } from "@/lib/format";
import { ease } from "@/lib/motion";
import s from "./MobileNav.module.css";

// موبایل (≤860): خانه | سبد خرید (بزرگ و وسط) | محصولات
const CART_SPIN_MS = 320; // چرخش کوتاه روی دکمهٔ سبد قبل از باز شدن کشو (۰ = بدون تأخیر)
const PENDING_MAX_MS = 8000; // اگر ناوبری به هر دلیلی تمام نشد، چرخنده برای همیشه نماند

export default function MobileNav() {
  const path = usePathname();
  const { count, openCart } = useCart();
  const [pending, setPending] = useState<"/" | "/products" | null>(null);
  const [cartBusy, setCartBusy] = useState(false);
  const timers = useRef<number[]>([]);

  // صفحهٔ مقصد آمد = چرخنده تمام
  useEffect(() => { setPending(null); }, [path]);
  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const go = (to: "/" | "/products") => {
    setPending(to);
    timers.current.push(window.setTimeout(() => setPending(null), PENDING_MAX_MS));
  };
  const openCartWithSpin = () => {
    if (cartBusy) return;
    if (CART_SPIN_MS <= 0) { openCart(); return; }
    setCartBusy(true);
    timers.current.push(window.setTimeout(() => { openCart(); setCartBusy(false); }, CART_SPIN_MS));
  };

  if (path.startsWith("/checkout")) return null; // مسیر خرید: تمرکز بدون حواس‌پرتی

  const onHome = path === "/";
  const onProducts = path.startsWith("/products");

  return (
    <nav className={s.nav} aria-label="ناوبری اصلی">
      <Link href="/" className={`${s.item} ${onHome || pending === "/" ? s.active : ""}`} aria-current={onHome ? "page" : undefined}
        aria-busy={pending === "/"} onClick={() => { if (!onHome) go("/"); }}>
        {pending === "/" ? <i className={s.spinner} style={{ width: 26, height: 26 }} aria-hidden /> : <Icon name="home" size={26} />}
        <span>{t.home}</span>
      </Link>

      <button className={s.cart} onClick={openCartWithSpin} aria-label={t.cart} aria-busy={cartBusy}>
        <span className={s.cartBtn}>
          {cartBusy ? <i className={s.spinner} style={{ width: 28, height: 28 }} aria-hidden /> : <Icon name="bag" size={28} />}
          {count > 0 && (
            <motion.b key={count} className={s.badge} initial={{ scale: 1.4 }} animate={{ scale: 1 }}
              transition={{ duration: 0.2, ease }}>{toman(count)}</motion.b>
          )}
        </span>
        <span className={s.cartLabel}>{t.cart}</span>
      </button>

      <Link href="/products" className={`${s.item} ${onProducts || pending === "/products" ? s.active : ""}`} aria-current={onProducts ? "page" : undefined}
        aria-busy={pending === "/products"} onClick={() => { if (!onProducts) go("/products"); }}>
        {pending === "/products" ? <i className={s.spinner} style={{ width: 26, height: 26 }} aria-hidden /> : <Icon name="watch" size={26} />}
        <span>{t.products}</span>
      </Link>
    </nav>
  );
}

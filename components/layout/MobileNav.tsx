"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import Icon from "@/components/ui/Icon";
import { useCart } from "@/components/cart/CartProvider";
import { mobileNavText as t } from "@/lib/content";
import { toman } from "@/lib/format";
import { ease } from "@/lib/motion";
import s from "./MobileNav.module.css";

// موبایل (≤860): خانه | سبد خرید (بزرگ و وسط) | محصولات
export default function MobileNav() {
  const path = usePathname();
  const { count, openCart } = useCart();

  if (path.startsWith("/checkout")) return null; // مسیر خرید: تمرکز بدون حواس‌پرتی

  const onHome = path === "/";
  const onProducts = path.startsWith("/products");

  return (
    <nav className={s.nav} aria-label="ناوبری اصلی">
      <Link href="/" className={`${s.item} ${onHome ? s.active : ""}`} aria-current={onHome ? "page" : undefined}>
        <Icon name="home" size={26} /><span>{t.home}</span>
      </Link>

      <button className={s.cart} onClick={openCart} aria-label={t.cart}>
        <span className={s.cartBtn}>
          <Icon name="bag" size={28} />
          {count > 0 && (
            <motion.b key={count} className={s.badge} initial={{ scale: 1.4 }} animate={{ scale: 1 }}
              transition={{ duration: 0.2, ease }}>{toman(count)}</motion.b>
          )}
        </span>
        <span className={s.cartLabel}>{t.cart}</span>
      </button>

      <Link href="/products" className={`${s.item} ${onProducts ? s.active : ""}`} aria-current={onProducts ? "page" : undefined}>
        <Icon name="watch" size={26} /><span>{t.products}</span>
      </Link>
    </nav>
  );
}

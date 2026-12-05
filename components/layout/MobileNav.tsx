"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import Icon from "@/components/ui/Icon";
import { useCart } from "@/components/cart/CartProvider";
import { business, legalLinks, mobileNavText as t, navLinks } from "@/lib/content";
import { toman } from "@/lib/format";
import { ease } from "@/lib/motion";
import s from "./MobileNav.module.css";

const drawerEase = [0.32, 0.72, 0, 1] as const;

const sheetV = {
  hidden: { transform: "translateY(100%)" },
  show: { transform: "translateY(0%)", transition: { duration: 0.5, ease: drawerEase } },
  exit: (kb: boolean) => ({ transform: "translateY(100%)", transition: { duration: kb ? 0 : 0.3, ease: drawerEase } }),
};
const scrimV = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 0.3, ease } },
  exit: (kb: boolean) => ({ opacity: 0, transition: { duration: kb ? 0 : 0.2, ease } }),
};

// موبایل (≤860): خانه | سبد خرید (بزرگ و وسط) | منو
export default function MobileNav() {
  const path = usePathname();
  const { count, openCart } = useCart();
  const [menu, setMenu] = useState(false);
  const viaKeyboard = useRef(false);
  const sheet = useRef<HTMLDivElement>(null);

  useEffect(() => { setMenu(false); }, [path]);
  useEffect(() => {
    if (!menu) return;
    viaKeyboard.current = false;
    const opener = document.activeElement as HTMLElement | null;
    document.documentElement.style.overflow = "hidden";
    sheet.current?.focus({ preventScroll: true });
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") { viaKeyboard.current = true; setMenu(false); } };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
      opener?.focus?.({ preventScroll: true });
    };
  }, [menu]);

  if (path.startsWith("/checkout")) return null; // مسیر خرید: تمرکز بدون حواس‌پرتی

  return (
    <>
      <nav className={s.nav} aria-label="ناوبری اصلی">
        <Link href="/" className={`${s.item} ${path === "/" ? s.active : ""}`} aria-current={path === "/" ? "page" : undefined}>
          <Icon name="home" /><span>{t.home}</span>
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

        <button className={s.item} onClick={() => setMenu(true)} aria-haspopup="dialog" aria-expanded={menu}>
          <Icon name="menu" /><span>{t.menu}</span>
        </button>
      </nav>

      <AnimatePresence custom={viaKeyboard.current}>
        {menu && (
          <motion.div key="menu" className={s.root} initial="hidden" animate="show" exit="exit" data-lenis-prevent>
            <motion.div className={s.scrim} variants={scrimV} onClick={() => setMenu(false)} />
            <motion.div ref={sheet} role="dialog" aria-modal="true" aria-label={t.menu} tabIndex={-1}
              className={s.sheet} variants={sheetV}>
              <div className={s.head}>
                <span className={s.handle} aria-hidden />
                <button className={s.close} onClick={() => setMenu(false)} aria-label={t.close}><Icon name="close" size={18} /></button>
              </div>
              <ul className={s.links}>
                {navLinks.map((l) => (<li key={l.href}><Link href={l.href} onClick={() => setMenu(false)}>{l.label}</Link></li>))}
              </ul>
              <div className={s.quick}>
                <a href={business.phone.href}><Icon name="phone" size={20} />{t.call}</a>
                <a href={business.whatsapp.href} target="_blank" rel="noopener noreferrer"><Icon name="chat" size={20} />{t.chat}</a>
              </div>
              <ul className={s.legal}>
                {legalLinks.map((l) => (<li key={l.href}><Link href={l.href} onClick={() => setMenu(false)}>{l.label}</Link></li>))}
              </ul>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

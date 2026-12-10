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

// موبایل (≤860): سبد خرید | خانه (وسط) | محصولات — ترتیب از راست به چپ (RTL)
type Key = "cart" | "home" | "products";
const ORDER: Key[] = ["cart", "home", "products"];
const CART_OPEN_DELAY = 750; // کشوی سبد روی نوار را می‌پوشاند؛ این مکث اجازه می‌دهد چرخ‌دنده اول برسد (۰ = فوری)
const PENDING_MAX_MS = 8000; // اگر ناوبری تمام نشد، نشانگر به آیتم صفحهٔ فعلی برمی‌گردد
// حرکت نرم: شتاب ملایم در شروع و ترمز ملایم در پایان (هماهنگ با تأخیرهای CSS آیکون‌ها در MobileNav.module.css)
const TRAVEL = { duration: 0.85, ease: [0.65, 0, 0.35, 1] as const };

// چرخ‌دنده ۱۰ دندانه (مسیر یک‌بار ساخته می‌شود)
function gearPath(teeth = 10, ro = 19, ri = 15.6) {
  const step = (Math.PI * 2) / teeth;
  const pts: string[] = [];
  for (let i = 0; i < teeth; i++) {
    const a = i * step;
    ([[ri, -0.3], [ro, -0.17], [ro, 0.17], [ri, 0.3]] as const).forEach(([r, k]) => {
      const th = a + step * k;
      pts.push(`${(r * Math.cos(th)).toFixed(2)},${(r * Math.sin(th)).toFixed(2)}`);
    });
  }
  return `M${pts.join("L")}Z`;
}
const GEAR = gearPath();

export default function MobileNav() {
  const path = usePathname();
  const { count, openCart, open } = useCart();
  const [pending, setPending] = useState<Key | null>(null); // مقصد ناوبریِ در حال انجام
  const [cartSel, setCartSel] = useState(false);
  const timers = useRef<number[]>([]);
  const wasOpen = useRef(false);
  const last = useRef(1);

  useEffect(() => { setPending(null); }, [path]); // صفحهٔ مقصد آمد
  useEffect(() => { // کشو که بسته شد، چرخ‌دنده به آیتم صفحه برمی‌گردد
    if (wasOpen.current && !open) setCartSel(false);
    wasOpen.current = open;
  }, [open]);
  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  if (path.startsWith("/checkout")) return null; // مسیر خرید: تمرکز بدون حواس‌پرتی

  const routeKey: Key | null = path === "/" ? "home" : path.startsWith("/products") ? "products" : null;
  const sel: Key | null = cartSel || open ? "cart" : pending ?? routeKey;
  if (sel) last.current = ORDER.indexOf(sel); // صفحه‌ای بیرون از سه آیتم (تماس، قوانین...): چرخ‌دنده محو می‌شود و جایش را نگه می‌دارد
  const idx = last.current;

  const go = (to: Key) => {
    if (routeKey === to) return;
    setPending(to);
    timers.current.push(window.setTimeout(() => setPending(null), PENDING_MAX_MS));
  };
  const tapCart = () => {
    if (cartSel || open || CART_OPEN_DELAY <= 0) { openCart(); return; }
    setCartSel(true);
    timers.current.push(window.setTimeout(openCart, CART_OPEN_DELAY));
  };

  return (
    <nav className={s.nav} aria-label="ناوبری اصلی">
      {/* نشانگر: چرخ‌دنده طلایی بزرگ که روی نوار می‌غلتد و پشت آیتم انتخاب‌شده می‌ماند (مثل دایرهٔ طلایی سبد در نسخهٔ اول) */}
      <motion.span className={s.slot} aria-hidden initial={false}
        animate={{ x: `${-idx * 100}%`, opacity: sel ? 1 : 0 }}
        transition={{ x: TRAVEL, opacity: { duration: 0.2 } }}>
        <motion.span className={s.turn} initial={false} animate={{ rotate: -idx * 360 }} transition={TRAVEL}>
          <svg viewBox="-20 -20 40 40" width="64" height="64" className={s.gear}>
            <defs>
              <linearGradient id="navGearFill" gradientUnits="userSpaceOnUse" x1="-20" y1="-20" x2="20" y2="20">
                <stop offset="0" stopColor="#f6dcc6" /><stop offset=".55" stopColor="#d8b98a" /><stop offset="1" stopColor="#e0a98c" />
              </linearGradient>
            </defs>
            <path d={GEAR} fill="url(#navGearFill)" />
            <circle r="13.6" className={s.gearRing} />
          </svg>
        </motion.span>
      </motion.span>

      <button className={`${s.item} ${sel === "cart" ? s.active : ""}`} onClick={tapCart} aria-label={t.cart}>
        <span className={s.ico}>
          <Icon name="bag" size={24} />
          {count > 0 && (
            <span className={s.badgeWrap}>
              <motion.b key={count} className={s.badge} initial={{ scale: 1.4 }} animate={{ scale: 1 }}
                transition={{ duration: 0.2, ease }}>{toman(count)}</motion.b>
            </span>
          )}
        </span>
        <span className={s.lbl}>{t.cart}</span>
      </button>

      <Link href="/" className={`${s.item} ${sel === "home" ? s.active : ""}`} aria-current={routeKey === "home" ? "page" : undefined}
        aria-busy={pending === "home"} onClick={() => go("home")}>
        <span className={s.ico}><Icon name="home" size={24} /></span><span className={s.lbl}>{t.home}</span>
      </Link>

      <Link href="/products" className={`${s.item} ${sel === "products" ? s.active : ""}`} aria-current={routeKey === "products" ? "page" : undefined}
        aria-busy={pending === "products"} onClick={() => go("products")}>
        <span className={s.ico}><Icon name="watch" size={24} /></span><span className={s.lbl}>{t.products}</span>
      </Link>
    </nav>
  );
}

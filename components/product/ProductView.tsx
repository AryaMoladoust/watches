"use client";
import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import Watch from "@/components/watch/Watch";
import { useCart } from "@/components/cart/CartProvider";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { getStrap, productPage as t, straps, type Product } from "@/lib/content";
import { ease, COMPACT_QUERY } from "@/lib/motion";
import Price from "./Price";
import StrapPicker from "./StrapPicker";
import ProductDetails from "./ProductDetails";
import s from "./ProductView.module.css";

export default function ProductView({ product }: { product: Product }) {
  const [strapId, setStrapId] = useState(straps[0].id);
  const strap = getStrap(strapId);
  const { add } = useCart();
  const compact = useMediaQuery(COMPACT_QUERY);
  const price = product.price + strap.delta;
  const addToCart = () => add({ productId: product.id, strapId: strap.id });

  const ref = useRef<HTMLElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const areaRef = useRef<HTMLDivElement>(null);
  const [dy, setDy] = useState(0);

  // فشرده: ساعت از مرکز «ناحیهٔ ساعت» به نقطه‌ای در ۲۲٪ ارتفاع (کنار عنوان) می‌رود؛ فاصله را بر حسب px اندازه می‌گیریم
  useEffect(() => {
    if (!compact) return;
    const measure = () => {
      const pin = pinRef.current, area = areaRef.current;
      if (!pin || !area) return;
      setDy(Math.round(pin.offsetHeight * 0.22 - (area.offsetTop + area.offsetHeight / 2)));
    };
    measure();
    const ro = new ResizeObserver(measure);
    if (pinRef.current) ro.observe(pinRef.current);
    if (areaRef.current) ro.observe(areaRef.current);
    return () => ro.disconnect();
  }, [compact]);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const p = useSpring(scrollYProgress, { stiffness: 140, damping: 32, mass: 0.3 });

  // ساعت: از مرکز → گوشه (دسکتاپ: چپ، فشرده: بالا-چپ)
  const scale = useTransform(p, [0, 0.7], [1, compact ? 0.42 : 0.74]);
  const x = useTransform(p, [0, 0.7], ["0vw", compact ? "-29vw" : "-27vw"]);
  const y = useTransform(p, [0, 0.7], [0, compact ? dy : 0]);
  const rot = useTransform(p, [0, 0.7], [0, compact ? -6 : -8]);
  // رنگ‌ها (بند)
  const dockX = useTransform(p, [0, 0.7], ["0vw", compact ? "0vw" : "-27vw"]);
  // متن‌ها
  const bgX = useTransform(p, [0, 1], ["6%", "-10%"]);
  const bgO = useTransform(p, [0.2, 0.8], [1, 0.35]);
  const t0 = useTransform(p, [0, 0.22], [1, 0]);
  const t0y = useTransform(p, [0, 0.22], [0, -40]);
  const i1 = useTransform(p, [0.4, 0.66], [0, 1]);
  const i1y = useTransform(p, [0.4, 0.66], [36, 0]);
  const i2 = useTransform(p, [0.52, 0.8], [0, 1]);
  const i2y = useTransform(p, [0.52, 0.8], [36, 0]);
  const clickable = useTransform(p, (v) => (v > 0.45 ? "auto" : "none"));

  return (
    <>
      <section ref={ref} className={s.stage}>
        <div ref={pinRef} className={s.pin}>
          <motion.div className={s.bg} style={{ x: bgX, opacity: bgO }} aria-hidden>{product.name.split(" ")[0]}</motion.div>

          {/* فاز ۱: تیتر بالا و وسط؛ ساعت عمداً پایین‌تر قرار می‌گیرد تا قیمت روی بند باشد، نه روی شیشه */}
          <motion.div className={s.title} style={{ opacity: t0, y: t0y }} aria-hidden>
            {product.badge && <span className={s.badge}>{product.badge}</span>}
            <p className={s.name}>{product.name}</p>
            <p className={s.tag}>{product.tag}</p>
            <p className={s.titlePrice}><Price value={price} /> <small>{t.currency}</small></p>
          </motion.div>

          {/* ساعت */}
          <div ref={areaRef} className={s.watchPos}>
            <motion.div className={s.watchCol} style={{ x, y, scale, rotate: rot }}>
              <motion.div className={s.watchWrap}
                initial={{ opacity: 0, y: 40, scale: 0.96 }} animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.8, ease }}>
                <span className={s.glow} />
                <span className={s.shade} aria-hidden />
                <Watch className={s.watch} dial={product.dial} metal={product.metal} strap={strap.color}
                  strapKind={strap.kind} strapAccent={strap.accent} strapId={strap.id} animateStrap />
              </motion.div>
            </motion.div>
          </div>

          {/* رنگ‌ها / انتخاب بند (+ دکمهٔ خرید در حالت فشرده) */}
          <div className={s.dockPos}>
            <motion.div style={{ x: dockX }}>
              <motion.div className={s.dock} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease, delay: 0.25 }}>
                <StrapPicker value={strap} onChange={setStrapId} />
                <button className={`${s.cta} ${s.dockCta}`} onClick={addToCart}>
                  <span>{t.add}</span>
                  <span className={s.ctaPrice}><Price value={price} /> <small>{t.currency}</small></span>
                </button>
              </motion.div>
            </motion.div>
          </div>

          {/* فاز ۲: اطلاعات */}
          <motion.div className={s.info} style={{ pointerEvents: clickable }}>
            <motion.div className={s.infoTop} style={{ opacity: i1, y: i1y }}>
              {product.badge && <span className={s.badge}>{product.badge}</span>}
              <h1 className={s.name}>{product.name}</h1>
              <p className={s.tag}>{product.tag}</p>
              {product.rating && product.sold && <p className={s.meta}><span className={s.star}>★ {product.rating}</span> · {product.sold}</p>}
              <p className={s.price}><Price value={price} /> <small>{t.currency}</small></p>
            </motion.div>
            <motion.div style={{ opacity: i2, y: i2y }}>
              <p className={s.desc}>{product.desc}</p>
              <button className={`${s.cta} ${s.ctaDesk}`} onClick={addToCart}>{t.add}</button>
              <ul className={s.trust}>
                {t.trust.map(([a, b]) => (<li key={b}><strong>{a}</strong><span>{b}</span></li>))}
              </ul>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <ProductDetails product={product} />
    </>
  );
}

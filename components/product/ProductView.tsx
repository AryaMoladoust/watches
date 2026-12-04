"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { useCart } from "@/components/cart/CartProvider";
import { getStrap, productPage as t, straps, type Product } from "@/lib/content";
import { toman } from "@/lib/format";
import { ease } from "@/lib/motion";
import Gallery from "./Gallery";
import StrapPicker from "./StrapPicker";
import s from "./ProductView.module.css";

const list = { show: { transition: { staggerChildren: 0.06, delayChildren: 0.08 } } };
const item = { hide: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0, transition: { duration: 0.6, ease } } };

export default function ProductView({ product }: { product: Product }) {
  const [strapId, setStrapId] = useState(straps[0].id);
  const strap = getStrap(strapId);
  const { add } = useCart();
  const price = product.price + strap.delta;
  const cta = useRef<HTMLButtonElement>(null);
  const [bar, setBar] = useState(false);

  // نوار خرید چسبان موبایل تا وقتی دکمهٔ اصلی دیده نمی‌شود
  useEffect(() => {
    const el = cta.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setBar(!e.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const addToCart = () => add({ productId: product.id, strapId: strap.id });

  return (
    <div className={s.page}>
      <nav className={s.crumbs} aria-label="breadcrumb">
        <Link href="/">{t.home}</Link><span>/</span>
        <Link href="/#bestsellers">{t.list}</Link><span>/</span>
        <b>{product.name}</b>
      </nav>

      <div className={s.grid}>
        <div className={s.gal}><Gallery product={product} strap={strap} /></div>

        <motion.div className={s.info} variants={list} initial="hide" animate="show">
          <motion.div variants={item}>
            {product.badge && <span className={s.badge}>{product.badge}</span>}
            <h1 className={s.name}>{product.name}</h1>
            <p className={s.tag}>{product.tag}</p>
            <p className={s.meta}><span>★ {product.rating}</span> · {product.sold}</p>
          </motion.div>

          <motion.div variants={item} className={s.priceRow}>
            <span className={s.price}>
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.b key={price} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.18, ease }}>{toman(price)}</motion.b>
              </AnimatePresence>
            </span>
            <small>{t.currency}</small>
          </motion.div>

          <motion.p variants={item} className={s.desc}>{product.desc}</motion.p>

          <motion.div variants={item}><StrapPicker value={strap} onChange={setStrapId} /></motion.div>

          <motion.div variants={item}>
            <button ref={cta} className={s.cta} onClick={addToCart}>{t.add}</button>
          </motion.div>

          <motion.ul variants={item} className={s.trust}>
            {t.trust.map(([a, b]) => (<li key={b}><strong>{a}</strong><span>{b}</span></li>))}
          </motion.ul>

          <motion.div variants={item}>
            <h2 className={s.specsTitle}>{t.specsTitle}</h2>
            <dl className={s.specs}>
              {t.specs.map(([a, b]) => (<div key={a}><dt>{a}</dt><dd>{b}</dd></div>))}
            </dl>
          </motion.div>
        </motion.div>
      </div>

      <div className={`${s.bar} ${bar ? s.on : ""}`} aria-hidden={!bar}>
        <div><small>{strap.name}</small><b>{toman(price)} <i>{t.currency}</i></b></div>
        <button className={s.cta} tabIndex={bar ? 0 : -1} onClick={addToCart}>{t.add}</button>
      </div>
    </div>
  );
}

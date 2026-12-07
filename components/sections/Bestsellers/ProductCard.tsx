"use client";
import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import Watch from "@/components/watch/Watch";
import { useCart } from "@/components/cart/CartProvider";
import { bestsellers, straps, type Product } from "@/lib/content";
import { toman } from "@/lib/format";
import { ease, revealViewport } from "@/lib/motion";
import s from "./ProductCard.module.css";

export default function ProductCard({ item, index }: { item: Product; index: number }) {
  const [liked, setLiked] = useState(false);
  const { add } = useCart();
  const href = `/products/${item.id}`;
  return (
    <motion.div className={s.card}
      initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }}
      viewport={revealViewport} transition={{ duration: 0.6, ease, delay: (index % 4) * 0.05 }}>
      <div className={s.top}>
        {item.badge ? <span className={s.badge}>{item.badge}</span> : <span />}
        <button className={`${s.like} ${liked ? s.liked : ""}`} onClick={() => setLiked(!liked)}
          aria-label="علاقه‌مندی" aria-pressed={liked}>
          <svg viewBox="0 0 24 24" width="18" height="18"><path d="M12 21s-7.5-4.6-9.6-9.3C.8 8.3 3 4.5 6.7 4.5c2 0 3.5 1.1 5.3 3 1.8-1.9 3.3-3 5.3-3 3.7 0 5.9 3.8 4.3 7.2C19.5 16.4 12 21 12 21z" /></svg>
        </button>
      </div>
      <Link href={href} className={s.art} aria-label={item.name}>
        {item.image
          ? <Image src={item.image} alt={item.name} fill sizes="(max-width:700px) 80vw, 25vw" className={s.photo} />
          : <Watch dial={item.dial} metal={item.metal} live={false} />}
      </Link>
      <div className={s.info}>
        <Link href={href}><h3>{item.name}</h3></Link>
        <p>{item.tag}</p>
        {item.rating && item.sold && <p className={s.rate}><span>★ {item.rating}</span> · {item.sold}</p>}
      </div>
      <div className={s.buy}>
        <b>{toman(item.price)} <small>{bestsellers.currency}</small></b>
        <button className={s.add} onClick={() => add({ productId: item.id, strapId: straps[0].id })}>{bestsellers.add}</button>
      </div>
    </motion.div>
  );
}

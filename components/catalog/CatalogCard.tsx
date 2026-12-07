"use client";
import Link from "next/link";
import Image from "next/image";
import Watch from "@/components/watch/Watch";
import Icon from "@/components/ui/Icon";
import { useCart } from "@/components/cart/CartProvider";
import { catalogText as t, straps, type Product } from "@/lib/content";
import { media } from "@/lib/media";
import { toman } from "@/lib/format";
import s from "./CatalogCard.module.css";

// کارت فشردهٔ کاتالوگ (دو ستون در موبایل). اسلات عکس: product.<slug>.card؛ تا پر نشود ساعت ترسیمی نشان داده می‌شود.
export default function CatalogCard({ item }: { item: Product }) {
  const { add } = useCart();
  const href = `/products/${item.id}`;
  const slot = media.productCard(item.id, item.name);
  const src = item.image ?? slot.src;

  return (
    <div className={s.card}>
      <Link href={href} className={s.art} data-slot={slot.key} aria-label={item.name}>
        {src
          ? <Image src={src} alt={item.name} fill sizes="(max-width:700px) 46vw, (max-width:1100px) 30vw, 22vw" className={s.photo} />
          : <Watch live={false} dial={item.dial} metal={item.metal} />}
        {item.badge && <span className={s.badge}>{item.badge}</span>}
      </Link>
      <div className={s.info}>
        <Link href={href}><h3>{item.name}</h3></Link>
        <p>{item.tag}</p>
      </div>
      <div className={s.buy}>
        <b>{toman(item.price)} <small>{t.currency}</small></b>
        <button className={s.add} aria-label={`${t.add}: ${item.name}`} onClick={() => add({ productId: item.id, strapId: straps[0].id })}>
          <Icon name="plus" size={20} />
        </button>
      </div>
    </div>
  );
}

import Link from "next/link";
import Reveal from "@/components/ui/Reveal";
import Carousel from "@/components/ui/Carousel";
import ImageSlot from "@/components/ui/ImageSlot";
import Watch from "@/components/watch/Watch";
import { catalog, productPage as t, type Product } from "@/lib/content";
import { toman } from "@/lib/format";
import { media } from "@/lib/media";
import s from "./ProductDetails.module.css";

export default function ProductDetails({ product }: { product: Product }) {
  const slots = media.product(product.id);
  const others = catalog.filter((p) => p.id !== product.id && p.category === product.category).slice(0, 3);

  return (
    <section className={s.details}>
      <Reveal className={s.specs}>
        <h2 className="title">{t.specsTitle}</h2>
        <dl>{t.specs.map(([a, b]) => (<div key={a}><dt>{a}</dt><dd>{b}</dd></div>))}</dl>
      </Reveal>

      <Reveal className={s.block}><h2 className={s.h2}>{t.photosTitle}</h2></Reveal>
      <Carousel className={s.photos} label={t.photosTitle}>
        {slots.map((sl, i) => (<ImageSlot key={sl.key} slotKey={sl.key} src={product.gallery?.[i] ?? sl.src} alt={`${product.name} ${i + 1}`} ratio={sl.ratio} />))}
      </Carousel>

      <Reveal className={s.block}><h2 className={s.h2}>{t.othersTitle}</h2></Reveal>
      <Carousel className={s.others} label={t.othersTitle}>
        {others.map((o) => (
          <Link key={o.id} href={`/products/${o.id}`} className={s.card}>
            <span className={s.art}><Watch live={false} dial={o.dial} metal={o.metal} /></span>
            <b>{o.name}</b>
            <small>{toman(o.price)} {t.currency}</small>
          </Link>
        ))}
      </Carousel>
    </section>
  );
}

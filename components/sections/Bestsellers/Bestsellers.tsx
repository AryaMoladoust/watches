import Link from "next/link";
import Eyebrow from "@/components/ui/Eyebrow";
import Reveal from "@/components/ui/Reveal";
import Carousel from "@/components/ui/Carousel";
import { bestsellers as c } from "@/lib/content";
import ProductCard from "./ProductCard";
import CatalogCard from "@/components/catalog/CatalogCard";
import s from "./Bestsellers.module.css";

export default function Bestsellers() {
  return (
    <section id="bestsellers" className={s.section}>
      <div className={s.head}>
        <Reveal>
          <Eyebrow>{c.eyebrow}</Eyebrow>
          <h2 className={`title ${s.title}`}>{c.title}</h2>
        </Reveal>
        <Reveal delay={0.06}><Link href="/products" className={s.all}>{c.all}</Link></Reveal>
      </div>
      {/* دسکتاپ و تبلت: همان کارت‌های برجسته‌شونده؛ موبایل: شبکهٔ عمودی تا اسکرول انگشت با اسکرولر افقی درگیر نشود */}
      <div className={s.rich}>
        <Carousel className={s.track} label={c.eyebrow}>
          {c.products.map((p, i) => (<ProductCard key={p.id} item={p} index={i} />))}
        </Carousel>
      </div>
      <ul className={s.compact}>
        {c.products.map((p) => (<li key={p.id}><CatalogCard item={p} /></li>))}
      </ul>
    </section>
  );
}

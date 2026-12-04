import Eyebrow from "@/components/ui/Eyebrow";
import Reveal from "@/components/ui/Reveal";
import { bestsellers as c } from "@/lib/content";
import ProductCard from "./ProductCard";
import s from "./Bestsellers.module.css";

export default function Bestsellers() {
  return (
    <section id="bestsellers" className={s.section}>
      <div className={s.head}>
        <Reveal>
          <Eyebrow>{c.eyebrow}</Eyebrow>
          <h2 className={`title ${s.title}`}>{c.title}</h2>
        </Reveal>
        <Reveal delay={0.1}><a href="#" className={s.all}>{c.all}</a></Reveal>
      </div>
      <ul className={s.track}>
        {c.products.map((p, i) => (<ProductCard key={p.id} item={p} index={i} />))}
      </ul>
      <p className={s.swipe}>{c.swipe} ←</p>
    </section>
  );
}

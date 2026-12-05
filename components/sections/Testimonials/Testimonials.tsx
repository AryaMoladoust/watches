import Eyebrow from "@/components/ui/Eyebrow";
import Reveal from "@/components/ui/Reveal";
import ImageSlot from "@/components/ui/ImageSlot";
import Carousel from "@/components/ui/Carousel";
import { testimonials as c } from "@/lib/content";
import s from "./Testimonials.module.css";

export default function Testimonials() {
  return (
    <section id="reviews" className={s.section}>
      <div className={s.head}>
        <Reveal>
          <Eyebrow>{c.eyebrow}</Eyebrow>
          <h2 className={`title ${s.title}`}>{c.title}</h2>
        </Reveal>
        <Reveal delay={0.06} className={s.score}>
          <strong>{c.score}</strong>
          <div>
            <span className={s.stars}>★★★★★</span>
            <p>{c.scoreLabel}</p>
          </div>
        </Reveal>
      </div>

      <Carousel className={s.track} label={c.eyebrow}>
        {c.items.map((t, i) => (
          <Reveal key={t.name} delay={(i % 3) * 0.06} y={40} className={s.card}>
            <span className={s.mark} aria-hidden>“</span>
            <p className={s.quote}>{t.quote}</p>
            <div className={s.who}>
              {t.photo
                ? <ImageSlot src={t.photo} alt={t.name} ratio="1/1" className={s.avatar} />
                : <span className={s.avatar} aria-hidden>{t.name.trim()[0]}</span>}
              <div>
                <h3>{t.name}</h3>
                <p>{t.meta} · {t.product}</p>
              </div>
              <span className={s.stars} aria-label={`${t.rating} از ۵`}>
                {"★".repeat(t.rating)}<i>{"★".repeat(5 - t.rating)}</i>
              </span>
            </div>
          </Reveal>
        ))}
      </Carousel>
    </section>
  );
}

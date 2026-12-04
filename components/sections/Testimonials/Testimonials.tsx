import Eyebrow from "@/components/ui/Eyebrow";
import Reveal from "@/components/ui/Reveal";
import ImageSlot from "@/components/ui/ImageSlot";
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
        <Reveal delay={0.1} className={s.score}>
          <strong>{c.score}</strong>
          <div>
            <span className={s.stars}>★★★★★</span>
            <p>{c.scoreLabel}</p>
          </div>
        </Reveal>
      </div>

      <ul className={s.track}>
        {c.items.map((t, i) => (
          <li key={t.name}>
            <Reveal delay={(i % 3) * 0.1} y={50} className={s.card}>
              <span className={s.mark} aria-hidden>“</span>
              <p className={s.quote}>{t.quote}</p>
              <div className={s.who}>
                <ImageSlot src={t.photo} alt={t.name} ratio="1/1" className={s.avatar} />
                <div>
                  <h3>{t.name}</h3>
                  <p>{t.meta} · {t.product}</p>
                </div>
                <span className={s.stars} aria-label={`${t.rating} از ۵`}>
                  {"★".repeat(t.rating)}<i>{"★".repeat(5 - t.rating)}</i>
                </span>
              </div>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  );
}

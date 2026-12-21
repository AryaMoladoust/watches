"use client";
import { useRef } from "react";
import { useScroll } from "framer-motion";
import Eyebrow from "@/components/ui/Eyebrow";
import Reveal from "@/components/ui/Reveal";
import CountUp from "@/components/ui/CountUp";
import ImageSlot from "@/components/ui/ImageSlot";
import { media } from "@/lib/media";
import { story as c } from "@/lib/content";
import Gears from "./Gears";
import s from "./Story.module.css";

export default function Story() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });

  return (
    <section id="story" ref={ref} className={s.section}>
      <div className={s.grid}>
        <div className={s.visual}>
          <img src="/images/movement.jpg" alt="موتور ساعت" className={s.movement} />
          <Gears progress={scrollYProgress} className={s.gears} />
        </div>

        <div>
          <Reveal>
            <Eyebrow>{c.eyebrow}</Eyebrow>
            <h2 className={`title ${s.title}`}>{c.title[0]}<br /><span className="gold">{c.title[1]}</span></h2>
            <p className={s.lead}>{c.lead}</p>
          </Reveal>

          <Reveal delay={0.1} className={s.photo}>
            <ImageSlot slotKey={media.storyWorkshop.key} src={media.storyWorkshop.src} ratio={media.storyWorkshop.ratio} alt={media.storyWorkshop.alt} />
          </Reveal>

          <ol className={s.chapters}>
            {c.chapters.map(([n, t, d], i) => (
              <li key={n}>
                <Reveal delay={i * 0.08} y={30} className={s.chapter}>
                  <span className={s.num}>{n}</span>
                  <div><h3>{t}</h3><p>{d}</p></div>
                </Reveal>
              </li>
            ))}
          </ol>

          <ul className={s.stats}>
            {c.stats.map((st) => (
              <li key={st.label}>
                <strong><CountUp to={st.value} suffix={st.suffix} /></strong>
                <span>{st.label}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

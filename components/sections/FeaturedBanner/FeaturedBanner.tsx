"use client";
import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import Watch from "@/components/watch/Watch";
import Button from "@/components/ui/Button";
import Eyebrow from "@/components/ui/Eyebrow";
import Reveal from "@/components/ui/Reveal";
import Countdown from "@/components/ui/Countdown";
import { featured as c } from "@/lib/content";
import { ease } from "@/lib/motion";
import s from "./FeaturedBanner.module.css";

export default function FeaturedBanner() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [40, -40]);
  const rotate = useTransform(scrollYProgress, [0, 1], [-5, 5]);
  const bgX = useTransform(scrollYProgress, [0, 1], ["6%", "-6%"]);

  return (
    <section id="featured" ref={ref} className={s.section}>
      <motion.div className={s.card}
        initial={{ opacity: 0, scale: 0.985 }} whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, margin: "0px 0px 14% 0px" }} transition={{ duration: 0.6, ease }}>
        <motion.div className={s.backdrop} style={{ x: bgX }} aria-hidden>EDITION</motion.div>

        <div className={s.text}>
          <Reveal>
            <Eyebrow>{c.eyebrow}</Eyebrow>
            <span className={s.badge}>{c.badge}</span>
            <h2 className={s.name}><span>{c.name[0]}</span> <span className="gold">{c.name[1]}</span></h2>
            <p className={s.tagline}>{c.tagline}</p>
          </Reveal>
          <Reveal delay={0.06} className={s.lead}><p>{c.text}</p></Reveal>

          <Reveal delay={0.1}>
            <ul className={s.specs}>
              {c.specs.map(([a, b]) => (<li key={a}><strong>{a}</strong><span>{b}</span></li>))}
            </ul>
          </Reveal>

          <Reveal delay={0.14}>
            <p className={s.label}>{c.countdownLabel}</p>
            <Countdown deadline={c.deadline} units={c.units} />
          </Reveal>

          <Reveal delay={0.18} className={s.buy}>
            <div>
              <span className={s.label}>{c.priceLabel}</span>
              <b className={s.price}>{c.price} <small>{c.currency}</small></b>
            </div>
            <div className={s.stock}>
              <span className={s.label}>{c.left}</span>
              <div className={s.bar}>
                <motion.i initial={{ scaleX: 0 }} whileInView={{ scaleX: c.leftRatio }}
                  viewport={{ once: true }} transition={{ duration: 1.2, ease, delay: 0.3 }} />
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.22} className={s.actions}>
            <Button href={c.primary.href}>{c.primary.label}</Button>
            <Button href={c.secondary.href} variant="ghost">{c.secondary.label}</Button>
          </Reveal>
        </div>

        <div className={s.visual}>
          <div className={s.ring}><i /></div>
          <motion.div className={s.watchBox} style={{ y, rotate }}>
            {c.image
              ? <Image src={c.image} alt={c.name.join(" ")} fill sizes="(max-width:860px) 80vw, 40vw" className={s.photo} />
              : <><span className={s.shade} aria-hidden /><Watch className={s.watch} dial="#0b0b0c" strap="#2a1216" /></>}
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}

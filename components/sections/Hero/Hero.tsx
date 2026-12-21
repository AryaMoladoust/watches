"use client";
import { useRef } from "react";
import { motion, useMotionValue, useScroll, useSpring, useTransform } from "framer-motion";
<<<<<<< HEAD
import Image from "next/image";
import Gears from "@/components/sections/Story/Gears";
=======
>>>>>>> 95dbdf2877731f15b94ca1bb51341a5886e706ef
import Button from "@/components/ui/Button";
import Eyebrow from "@/components/ui/Eyebrow";
import TrustBar from "@/components/sections/TrustBar/TrustBar";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { hero } from "@/lib/content";
import { MOBILE_QUERY, ease } from "@/lib/motion";
import s from "./Hero.module.css";

// فنر دسکتاپ (با Lenis) همان قبلی است. روی موبایل اسکرول بومی خودش نرم است؛ فنر قبلی (≈۰٫۹ ثانیه دنباله)
// بعد از رها کردن انگشت هنوز انیمیشن را می‌کشید و حس «نرسیدن به آخر» می‌داد، پس سریع‌تر و سبک‌تر است.
const SPRING_DESKTOP = { stiffness: 140, damping: 32, mass: 0.3 };
const SPRING_MOBILE = { stiffness: 260, damping: 30, mass: 0.35 };

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const mobile = useMediaQuery(MOBILE_QUERY);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const p = useSpring(scrollYProgress, mobile ? SPRING_MOBILE : SPRING_DESKTOP);

  // ساعت (روی موبایل ملایم‌تر و بدون جابه‌جایی افقی)
  const scale = useTransform(p, [0, 1], [1, mobile ? 1.06 : 1.15]);
  const x = useTransform(p, [0, 1], ["0%", mobile ? "0%" : "8%"]);
  const rot = useTransform(p, [0, 1], [0, mobile ? -3 : -5]);
  const glow = useTransform(p, [0, 1], [1, 1.8]);
  const bgX = useTransform(p, [0, 1], ["10%", "-14%"]);
  // متن‌ها — روی موبایل مسیر فشرده است: متن اول زود می‌رود، متن دوم زود می‌آید و «دمِ مرده» ندارد
  const out = mobile ? [0, 0.3] : [0, 0.28];
  const into = mobile ? [0.34, 0.66] : [0.45, 0.68];
  const off = mobile ? 40 : 60;
  const a1 = useTransform(p, out, [1, 0]);
  const a1y = useTransform(p, out, [0, -off]);
  const a2 = useTransform(p, into, [0, 1]);
  const a2y = useTransform(p, into, [off, 0]);
  const trustO = useTransform(p, [0, 0.18], [1, 0]);
  const progO = useTransform(p, [0, 0.04], [0, 0.7]);

  // تیلت فقط با ماوس
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotY = useSpring(useTransform(mx, [-0.5, 0.5], [-12, 12]), { stiffness: 80, damping: 18 });
  const rotX = useSpring(useTransform(my, [-0.5, 0.5], [10, -10]), { stiffness: 80, damping: 18 });

  return (
    <section id="top" ref={ref} className={s.hero}>
      <div className={s.stage}
        onPointerMove={(e) => {
          if (e.pointerType !== "mouse") return;
          const r = e.currentTarget.getBoundingClientRect();
          mx.set((e.clientX - r.left) / r.width - 0.5);
          my.set((e.clientY - r.top) / r.height - 0.5);
        }}
        onPointerLeave={() => { mx.set(0); my.set(0); }}>
        <motion.div className={s.glow} style={{ scale: glow }} />
        <motion.div className={s.backdrop} style={{ x: bgX }} aria-hidden>AURUM</motion.div>
        <Gears progress={p} className={s.gears} />
        <motion.div className={s.progress} style={{ scaleY: p, opacity: progO }} />

        <div className={s.copy}>
          <motion.div style={{ opacity: a1, y: a1y }}>
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease, delay: 0.15 }}>
              <Eyebrow>{hero.eyebrow}</Eyebrow>
            </motion.div>
            <h1 className={s.h1}>
              {hero.lines.map((t, i) => (
                <span className={s.mask} key={t}>
                  <motion.span className={i === 1 ? "gold" : ""} style={{ display: "inline-block" }}
                    initial={{ y: "115%" }} animate={{ y: 0 }}
                    transition={{ duration: 1.1, ease, delay: 0.3 + i * 0.13 }}>{t}</motion.span>
                </span>
              ))}
            </h1>
            <motion.p className={s.lead} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease, delay: 0.85 }}>{hero.lead}</motion.p>
            <motion.div className={s.actions} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease, delay: 1 }}>
              <Button href={hero.primary.href}>{hero.primary.label}</Button>
              <Button href={hero.secondary.href} variant="ghost">{hero.secondary.label}</Button>
            </motion.div>
          </motion.div>

          <motion.div className={s.story} style={{ opacity: a2, y: a2y }}>
            <Eyebrow>{hero.storyEyebrow}</Eyebrow>
            <h2 className={s.h2}>
              {hero.storyTitle[0]}<br />{hero.storyTitle[1]} <em className="gold">{hero.storyAccent}</em>
            </h2>
            <ul className={s.specs}>
              {hero.specs.map(([a, b]) => (<li key={a}><strong>{a}</strong><span>{b}</span></li>))}
            </ul>
          </motion.div>
        </div>

        <motion.div className={s.watchCol} style={{ x, scale, rotate: rot }}>
          <motion.div style={mobile ? undefined : { rotateX: rotX, rotateY: rotY }}>
            <motion.div className={s.watchWrap}
              initial={{ opacity: 0, y: 70, scale: 0.92 }} animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 1.5, ease, delay: 0.2 }}>
<<<<<<< HEAD
              <Image src="/images/hero.jpg" alt="ساعت AURUM" fill priority sizes="(max-width:860px) 100vw, 55vw" className={s.photo} />
=======
              <span className={s.shade} aria-hidden />
              <img className={s.watchPhoto} src="/images/aurum-watch-hero.png" alt="ساعت مکانیکی لوکس AURUM با قاب رزگلد" />
>>>>>>> 95dbdf2877731f15b94ca1bb51341a5886e706ef
            </motion.div>
          </motion.div>
        </motion.div>

        <motion.div className={s.trust} style={{ opacity: trustO }}
          initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease, delay: 1.4 }}>
          <TrustBar />
        </motion.div>
      </div>
    </section>
  );
}

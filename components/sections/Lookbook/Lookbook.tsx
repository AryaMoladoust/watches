import Eyebrow from "@/components/ui/Eyebrow";
import Reveal from "@/components/ui/Reveal";
import Carousel from "@/components/ui/Carousel";
import ImageSlot from "@/components/ui/ImageSlot";
import { lookbookText as c } from "@/lib/content";
import { media } from "@/lib/media";
import s from "./Lookbook.module.css";

// موزاییک ۸ عکسی؛ هر کاشی یک اسلات با کلید ثابت است (پنل ادمین بعداً پر می‌کند)
export default function Lookbook() {
  return (
    <section id="lookbook" className={s.section}>
      <div className={s.head}>
        <Reveal>
          <Eyebrow>{c.eyebrow}</Eyebrow>
          <h2 className={`title ${s.title}`}>{c.title}</h2>
        </Reveal>
      </div>
      <Carousel className={s.grid} label={c.eyebrow}>
        {media.lookbook.map((sl, i) => (
          <Reveal key={sl.key} y={24} delay={(i % 4) * 0.05} className={s.fill}>
            <ImageSlot fill slotKey={sl.key} src={sl.src} alt={sl.alt} />
          </Reveal>
        ))}
      </Carousel>
    </section>
  );
}

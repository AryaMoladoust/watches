import Reveal from "@/components/ui/Reveal";
import Icon, { type IconName } from "@/components/ui/Icon";
import { business as b, contactText as t, faq } from "@/lib/content";
import s from "./ContactView.module.css";

const channels: { icon: IconName; label: string; value: string; href: string }[] = [
  { icon: "phone", label: "تلفن", value: b.phone.label, href: b.phone.href },
  { icon: "chat", label: "واتساپ", value: "ارسال پیام", href: b.whatsapp.href },
  { icon: "send", label: "تلگرام", value: "ارسال پیام", href: b.telegram.href },
  { icon: "camera", label: "اینستاگرام", value: "مشاهده صفحه", href: b.instagram.href },
  { icon: "mail", label: "ایمیل", value: b.email.label, href: b.email.href },
];

export default function ContactView() {
  return (
    <div className={s.page}>
      <Reveal y={20} className={s.head}>
        <h1 className="title">{t.title}</h1>
        <p className={s.lead}>{t.lead}</p>
      </Reveal>

      <ul className={s.grid}>
        {channels.map((c, i) => (
          <li key={c.label}>
            <Reveal y={30} delay={i * 0.05} className={s.fill}>
              <a className={s.card} href={c.href} target={c.href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer">
                <span className={s.ic}><Icon name={c.icon} /></span>
                <span className={s.txt}><small>{c.label}</small><b>{c.value}</b></span>
              </a>
            </Reveal>
          </li>
        ))}
      </ul>

      <div className={s.info}>
        <Reveal y={30} className={s.box}>
          <span className={s.ic}><Icon name="pin" /></span>
          <div><small>{t.address}</small><p>{b.address}</p></div>
        </Reveal>
        <Reveal y={30} delay={0.05} className={s.box}>
          <span className={s.ic}><Icon name="clock" /></span>
          <div><small>{t.hours}</small><p>{b.hours}</p></div>
        </Reveal>
      </div>

      <section id="faq" className={s.faq}>
        <Reveal y={24}><h2 className={s.h2}>{t.faqTitle}</h2></Reveal>
        {faq.map((f) => (
          <details key={f.q} className={s.q}>
            <summary><span>{f.q}</span><Icon name="chevron" size={18} /></summary>
            <p>{f.a}</p>
          </details>
        ))}
      </section>
    </div>
  );
}

import Link from "next/link";
import { brand, business, footer } from "@/lib/content";
import s from "./Footer.module.css";

const social = [business.instagram, business.telegram, business.whatsapp];

export default function Footer() {
  return (
    <footer id="footer" className={s.footer}>
      <div className={s.top}>
        <div>
          <Link href="/" className={s.logo}>{brand}</Link>
          <p>{footer.blurb}</p>
        </div>
        <ul>{footer.links.map((l) => (<li key={l.href}><Link href={l.href}>{l.label}</Link></li>))}</ul>
        <ul>
          {social.map((l) => (<li key={l.href}><a href={l.href} target="_blank" rel="noopener noreferrer">{l.label}</a></li>))}
          <li><a href={business.phone.href}>{business.phone.label}</a></li>
        </ul>
      </div>
      <p className={s.copy}>{footer.copy}</p>
    </footer>
  );
}

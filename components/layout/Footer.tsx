import { brand, footer } from "@/lib/content";
import s from "./Footer.module.css";

export default function Footer() {
  return (
    <footer id="footer" className={s.footer}>
      <div className={s.top}>
        <div>
          <a href="#top" className={s.logo}>{brand}</a>
          <p>{footer.blurb}</p>
        </div>
        <ul>{footer.links.map((l) => (<li key={l}><a href="#">{l}</a></li>))}</ul>
        <ul>{footer.social.map((l) => (<li key={l}><a href="#">{l}</a></li>))}</ul>
      </div>
      <p className={s.copy}>{footer.copy}</p>
    </footer>
  );
}

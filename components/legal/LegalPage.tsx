import Reveal from "@/components/ui/Reveal";
import { toman } from "@/lib/format";
import type { LegalDoc } from "@/lib/legal";
import s from "./LegalPage.module.css";

export default function LegalPage({ doc }: { doc: LegalDoc }) {
  return (
    <div className={s.page}>
      <Reveal y={20} className={s.head}>
        <p className={s.meta}>{doc.updatedLabel} {doc.updated}</p>
        <h1 className="title">{doc.title}</h1>
        <p className={s.intro}>{doc.intro}</p>
      </Reveal>

      <div className={s.layout}>
        <nav className={s.toc} aria-label="فهرست">
          <ol>
            {doc.sections.map((sec, i) => (
              <li key={sec.id}><a href={`#${sec.id}`}><span>{toman(i + 1)}</span>{sec.title}</a></li>
            ))}
          </ol>
        </nav>
        <article className={s.body}>
          {doc.sections.map((sec, i) => (
            <Reveal key={sec.id} y={24}>
              <section id={sec.id} className={s.sec}>
                <h2><span>{toman(i + 1)}</span>{sec.title}</h2>
                {sec.body.map((p, j) => (<p key={j}>{p}</p>))}
              </section>
            </Reveal>
          ))}
        </article>
      </div>
    </div>
  );
}

import Watch from "@/components/watch/Watch";
import { checkoutText as t, type Product, type Strap } from "@/lib/content";
import { toman } from "@/lib/format";
import s from "./OrderSummary.module.css";

export type Row = { key: string; qty: number; p: Product; st: Strap };

type Props = { rows: Row[]; subtotal: number; shipping: number; total: number };

export default function OrderSummary({ rows, subtotal, shipping, total }: Props) {
  return (
    <>
      <ul className={s.list}>
        {rows.map(({ key, qty, p, st }) => (
          <li key={key}>
            <span className={s.thumb}>
              <Watch live={false} dial={p.dial} metal={p.metal} strap={st.color} strapKind={st.kind} strapAccent={st.accent} strapId={st.id} />
            </span>
            <span className={s.info}><b>{p.name}</b><small>{st.name} · {toman(qty)} عدد</small></span>
            <span className={s.price}>{toman((p.price + st.delta) * qty)}</span>
          </li>
        ))}
      </ul>
      <dl className={s.totals}>
        <div><dt>{t.subtotal}</dt><dd>{toman(subtotal)}</dd></div>
        <div><dt>{t.shippingCost}</dt><dd>{shipping ? toman(shipping) : t.free}</dd></div>
        <div className={s.grand}><dt>{t.total}</dt><dd>{toman(total)} <small>تومان</small></dd></div>
      </dl>
    </>
  );
}

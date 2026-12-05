"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { useCart } from "@/components/cart/CartProvider";
import Field from "@/components/ui/Field";
import Reveal from "@/components/ui/Reveal";
import { checkoutText as t, getProduct, getStrap, paymentOptions, shippingOptions } from "@/lib/content";
import { provinces } from "@/lib/provinces";
import { toman } from "@/lib/format";
import { ease } from "@/lib/motion";
import Choice from "./Choice";
import OrderSummary, { type Row } from "./OrderSummary";
import s from "./CheckoutView.module.css";

type Form = { name: string; phone: string; province: string; city: string; postal: string; address: string; note: string };
const EMPTY: Form = { name: "", phone: "", province: "", city: "", postal: "", address: "", note: "" };
const ORDER: (keyof Form)[] = ["name", "phone", "province", "city", "postal", "address"];

const toEn = (v: string) =>
  v.replace(/[۰-۹]/g, (d) => String("۰۱۲۳۴۵۶۷۸۹".indexOf(d))).replace(/[٠-٩]/g, (d) => String("٠١٢٣٤٥٦٧٨٩".indexOf(d)));

function validate(f: Form) {
  const e: Partial<Record<keyof Form, string>> = {};
  if (f.name.trim().length < 3) e.name = t.errors.name;
  if (!/^09\d{9}$/.test(f.phone)) e.phone = t.errors.phone;
  if (!f.province) e.province = t.errors.province;
  if (f.city.trim().length < 2) e.city = t.errors.city;
  if (!/^\d{10}$/.test(f.postal)) e.postal = t.errors.postal;
  if (f.address.trim().length < 10) e.address = t.errors.address;
  return e;
}

export default function CheckoutView() {
  const { lines, ready, clear } = useCart();
  const [form, setForm] = useState<Form>(EMPTY);
  const [touched, setTouched] = useState<Partial<Record<keyof Form, boolean>>>({});
  const [ship, setShip] = useState(shippingOptions[0].id);
  const [pay, setPay] = useState(paymentOptions[0].id);
  const [status, setStatus] = useState<"idle" | "pending" | "done">("idle");
  const [order, setOrder] = useState<{ id: string; total: number; shipName: string } | null>(null);
  const [sumOpen, setSumOpen] = useState(false);

  const rows: Row[] = useMemo(
    () => lines.flatMap((l) => {
      const p = getProduct(l.productId);
      return p ? [{ key: `${l.productId}:${l.strapId}`, qty: l.qty, p, st: getStrap(l.strapId) }] : [];
    }),
    [lines]
  );
  const subtotal = rows.reduce((a, r) => a + (r.p.price + r.st.delta) * r.qty, 0);
  const shipOpt = shippingOptions.find((o) => o.id === ship)!;
  const total = subtotal + shipOpt.price;
  const errors = validate(form);

  const set = (k: keyof Form, v: string) => {
    if (k === "phone") v = toEn(v).replace(/\D/g, "").slice(0, 11);
    if (k === "postal") v = toEn(v).replace(/\D/g, "").slice(0, 10);
    setForm((f) => ({ ...f, [k]: v }));
  };
  const bind = (k: keyof Form) => ({
    id: `f-${k}`, name: k, value: form[k],
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => set(k, e.target.value),
    onBlur: () => setTouched((x) => ({ ...x, [k]: true })),
    "aria-invalid": !!(touched[k] && errors[k]),
    "aria-describedby": `f-${k}-err`,
  });
  const err = (k: keyof Form) => (touched[k] ? errors[k] : undefined);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (status !== "idle") return;
    setTouched({ name: true, phone: true, province: true, city: true, postal: true, address: true });
    const first = ORDER.find((k) => errors[k]);
    if (first) { document.getElementById(`f-${first}`)?.focus(); return; }
    setStatus("pending");
    setTimeout(() => {
      setOrder({ id: `AU-${Math.floor(100000 + Math.random() * 900000)}`, total, shipName: shipOpt.name });
      clear();
      setStatus("done");
      window.scrollTo({ top: 0 });
    }, 1200);
  };

  if (!ready) return <div className={s.page} />;

  if (status === "done" && order) {
    return (
      <div className={s.page}>
        <div className={s.done}>
          <svg viewBox="0 0 64 64" width="84" height="84" fill="none" aria-hidden>
            <circle cx="32" cy="32" r="30" stroke="rgba(216,185,138,.35)" strokeWidth="1.5" />
            <motion.path d="M19 33l9 9 17-19" stroke="#d8b98a" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"
              initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.6, ease, delay: 0.15 }} />
          </svg>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease, delay: 0.5 }}>
            <h1 className="title">{t.successTitle}</h1>
            <p className={s.sub}>{t.successText}</p>
            <dl className={s.receipt}>
              <div><dt>{t.number}</dt><dd className={s.mono}>{order.id}</dd></div>
              <div><dt>{t.ship}</dt><dd>{order.shipName}</dd></div>
              <div><dt>{t.total}</dt><dd>{toman(order.total)} تومان</dd></div>
            </dl>
            <Link href="/" className={s.home}>{t.back}</Link>
          </motion.div>
        </div>
      </div>
    );
  }

  if (!rows.length) {
    return (
      <div className={s.page}>
        <div className={s.done}>
          <h1 className="title">{t.empty}</h1>
          <Link href="/#bestsellers" className={s.home}>{t.browse}</Link>
        </div>
      </div>
    );
  }

  // LAUNCH-BLOCKER: ثبت سفارش فعلاً فقط شبیه‌سازی است؛ قبل از انتشار باید به API و درگاه پرداخت واقعی وصل شود (docs/DEPLOYMENT.md)
  const pending = status === "pending";
  const submitBtn = (cls: string) => (
    <button type="submit" form="checkout-form" className={cls} disabled={pending}>
      {pending ? <span className={s.spin} aria-hidden /> : null}
      {pending ? t.placing : t.place}
    </button>
  );

  return (
    <div className={s.page}>
      <Reveal y={20}><h1 className={`title ${s.h1}`}>{t.title}</h1></Reveal>

      <div className={s.grid}>
        <form id="checkout-form" className={s.form} onSubmit={submit} noValidate>
          <Reveal y={24} delay={0.04} className={s.card}>
            <h2><i>۱</i>{t.steps[0]}</h2>
            <div className={s.row2}>
              <Field id="f-name" label={t.fields.name} error={err("name")}>
                <input {...bind("name")} autoComplete="name" />
              </Field>
              <Field id="f-phone" label={t.fields.phone} error={err("phone")}>
                <input {...bind("phone")} type="tel" inputMode="numeric" autoComplete="tel" dir="ltr" placeholder="09123456789" />
              </Field>
            </div>
          </Reveal>

          <Reveal y={24} delay={0.08} className={s.card}>
            <h2><i>۲</i>{t.steps[1]}</h2>
            <div className={s.row2}>
              <Field id="f-province" label={t.fields.province} error={err("province")}>
                <select {...bind("province")} autoComplete="address-level1">
                  <option value="">{t.fields.choose}</option>
                  {provinces.map((p) => (<option key={p} value={p}>{p}</option>))}
                </select>
              </Field>
              <Field id="f-city" label={t.fields.city} error={err("city")}>
                <input {...bind("city")} autoComplete="address-level2" />
              </Field>
            </div>
            <Field id="f-postal" label={t.fields.postal} error={err("postal")}>
              <input {...bind("postal")} inputMode="numeric" autoComplete="postal-code" dir="ltr" placeholder="1234567890" />
            </Field>
            <Field id="f-address" label={t.fields.address} error={err("address")}>
              <textarea {...bind("address")} autoComplete="street-address" />
            </Field>
            <Field id="f-note" label={t.fields.note}>
              <textarea {...bind("note")} />
            </Field>
          </Reveal>

          <Reveal y={24} delay={0.12} className={s.card}>
            <h2><i>۳</i>{t.steps[2]}</h2>
            <div className={s.choices}>
              {shippingOptions.map((o) => (
                <Choice key={o.id} name="ship" value={o.id} checked={ship === o.id} onChange={setShip}
                  title={o.name} desc={o.desc} extra={o.price ? `${toman(o.price)} تومان` : t.free} />
              ))}
            </div>
          </Reveal>

          <Reveal y={24} delay={0.16} className={s.card}>
            <h2><i>۴</i>{t.steps[3]}</h2>
            <div className={s.choices}>
              {paymentOptions.map((o) => (
                <Choice key={o.id} name="pay" value={o.id} checked={pay === o.id} onChange={setPay} title={o.name} desc={o.desc} />
              ))}
            </div>
          </Reveal>
        </form>

        <aside className={s.summary}>
          <button type="button" className={s.sumHead} aria-expanded={sumOpen} onClick={() => setSumOpen(!sumOpen)}>
            <span>{t.summary}</span>
            <b>{toman(total)} <small>تومان</small></b>
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 9l6 6 6-6" /></svg>
          </button>
          <div className={s.sumBody} data-open={sumOpen}>
            <div className={s.sumInner}>
              <OrderSummary rows={rows} subtotal={subtotal} shipping={shipOpt.price} total={total} />
              {submitBtn(`${s.submit} ${s.submitDesk}`)}
            </div>
          </div>
        </aside>
      </div>

      <div className={s.bar}>
        <div><small>{t.total}</small><b>{toman(total)} <i>تومان</i></b></div>
        {submitBtn(s.submit)}
      </div>
    </div>
  );
}

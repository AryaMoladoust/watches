import s from "./Choice.module.css";

type Props = {
  name: string; value: string; checked: boolean; onChange: (v: string) => void;
  title: string; desc: string; extra?: string;
};

export default function Choice({ name, value, checked, onChange, title, desc, extra }: Props) {
  return (
    <label className={`${s.choice} ${checked ? s.on : ""}`}>
      <input type="radio" className={s.radio} name={name} value={value} checked={checked} onChange={() => onChange(value)} />
      <span className={s.dot} aria-hidden />
      <span className={s.body}><b>{title}</b><small>{desc}</small></span>
      {extra && <span className={s.extra}>{extra}</span>}
    </label>
  );
}

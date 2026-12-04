import s from "./Eyebrow.module.css";

export default function Eyebrow({ children }: { children: React.ReactNode }) {
  return <p className={s.eyebrow}><span />{children}</p>;
}

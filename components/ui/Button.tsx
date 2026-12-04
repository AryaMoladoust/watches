import s from "./Button.module.css";

type Props = { href: string; variant?: "solid" | "ghost"; children: React.ReactNode };

export default function Button({ href, variant = "solid", children }: Props) {
  return <a href={href} className={`${s.btn} ${s[variant]}`}>{children}</a>;
}

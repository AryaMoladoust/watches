import { trust } from "@/lib/content";
import s from "./TrustBar.module.css";

export default function TrustBar({ className = "" }: { className?: string }) {
  return (
    <ul className={`${s.list} ${className}`}>
      {trust.map(([a, b]) => (<li key={b}><strong>{a}</strong><span>{b}</span></li>))}
    </ul>
  );
}

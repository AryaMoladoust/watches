"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import Eyebrow from "@/components/ui/Eyebrow";
import Reveal from "@/components/ui/Reveal";
import { catalog, catalogText as t, type Category } from "@/lib/content";
import { toman } from "@/lib/format";
import { ease } from "@/lib/motion";
import CatalogCard from "./CatalogCard";
import s from "./ProductsView.module.css";

type Filter = "all" | Category;
const tabs: { id: Filter; label: string }[] = [
  { id: "all", label: t.all },
  { id: "men", label: t.men },
  { id: "women", label: t.women },
];

const list = { show: { transition: { staggerChildren: 0.03 } } };
const item = { hide: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0, transition: { duration: 0.4, ease } } };

export default function ProductsView({ initial }: { initial: Filter }) {
  const [filter, setFilter] = useState<Filter>(initial);
  const shown = filter === "all" ? catalog : catalog.filter((p) => p.category === filter);
  const count = (f: Filter) => (f === "all" ? catalog.length : catalog.filter((p) => p.category === f).length);

  const select = (f: Filter) => {
    setFilter(f);
    window.history.replaceState(null, "", f === "all" ? "/products" : `/products?category=${f}`);
  };

  return (
    <div className={s.page}>
      <Reveal y={20} className={s.head}>
        <Eyebrow>{t.eyebrow}</Eyebrow>
        <h1 className={`title ${s.title}`}>{t.title}</h1>
        <p className={s.lead}>{t.lead}</p>
      </Reveal>

      <div className={s.bar}>
        <div className={s.tabs} role="tablist" aria-label={t.title}>
          {tabs.map((tab) => {
            const on = filter === tab.id;
            return (
              <button key={tab.id} role="tab" aria-selected={on} className={s.tab} onClick={() => select(tab.id)}>
                {on && <motion.span layoutId="catalog-pill" className={s.pill}
                  transition={{ type: "spring", duration: 0.35, bounce: 0.12 }} />}
                <span>{tab.label}</span>
                <small>{toman(count(tab.id))}</small>
              </button>
            );
          })}
        </div>
      </div>

      <motion.ul key={filter} className={s.grid} variants={list} initial="hide" animate="show" role="tabpanel">
        {shown.map((p) => (
          <motion.li key={p.id} variants={item}><CatalogCard item={p} /></motion.li>
        ))}
      </motion.ul>
    </div>
  );
}

"use client";
import { AnimatePresence, motion } from "framer-motion";
import { toman } from "@/lib/format";
import { ease } from "@/lib/motion";
import s from "./Price.module.css";

export default function Price({ value }: { value: number }) {
  return (
    <span className={s.price}>
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.b key={value} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.18, ease }}>{toman(value)}</motion.b>
      </AnimatePresence>
    </span>
  );
}

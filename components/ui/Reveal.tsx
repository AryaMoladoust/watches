"use client";
import { motion } from "framer-motion";
import { ease, revealViewport } from "@/lib/motion";

type Props = { children: React.ReactNode; delay?: number; y?: number; className?: string };

export default function Reveal({ children, delay = 0, y = 24, className }: Props) {
  return (
    <motion.div className={className}
      initial={{ opacity: 0, y }} whileInView={{ opacity: 1, y: 0 }}
      viewport={revealViewport} transition={{ duration: 0.6, ease, delay }}>
      {children}
    </motion.div>
  );
}

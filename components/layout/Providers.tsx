"use client";
import { MotionConfig } from "framer-motion";
import { CartProvider } from "@/components/cart/CartProvider";
import SmoothScroll from "./SmoothScroll";

export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <SmoothScroll />
      <CartProvider>{children}</CartProvider>
    </MotionConfig>
  );
}

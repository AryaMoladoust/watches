"use client";
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";

export type CartLine = { productId: string; strapId: string; qty: number };
export const lineKey = (l: { productId: string; strapId: string }) => `${l.productId}:${l.strapId}`;

const STORAGE = "aurum-cart-v1";
const MAX_QTY = 5;

type Ctx = {
  lines: CartLine[]; open: boolean; count: number; ready: boolean; clear: () => void;
  add: (l: Omit<CartLine, "qty">) => void;
  setQty: (key: string, qty: number) => void;
  remove: (key: string) => void;
  openCart: () => void; closeCart: () => void;
};
const CartCtx = createContext<Ctx | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]);
  const [open, setOpen] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE);
      if (raw) setLines(JSON.parse(raw));
    } catch {}
    setReady(true);
  }, []);
  useEffect(() => {
    if (!ready) return;
    try { localStorage.setItem(STORAGE, JSON.stringify(lines)); } catch {}
  }, [lines, ready]);

  const add = useCallback((l: Omit<CartLine, "qty">) => {
    setLines((prev) => {
      const k = lineKey(l);
      return prev.some((x) => lineKey(x) === k)
        ? prev.map((x) => (lineKey(x) === k ? { ...x, qty: Math.min(MAX_QTY, x.qty + 1) } : x))
        : [...prev, { ...l, qty: 1 }];
    });
    setOpen(true);
  }, []);
  const setQty = useCallback((key: string, qty: number) => {
    setLines((prev) => qty < 1
      ? prev.filter((x) => lineKey(x) !== key)
      : prev.map((x) => (lineKey(x) === key ? { ...x, qty: Math.min(MAX_QTY, qty) } : x)));
  }, []);
  const remove = useCallback((key: string) => setLines((p) => p.filter((x) => lineKey(x) !== key)), []);
  const clear = useCallback(() => setLines([]), []);
  const openCart = useCallback(() => setOpen(true), []);
  const closeCart = useCallback(() => setOpen(false), []);

  const value = useMemo<Ctx>(() => ({
    lines, open, ready, clear, count: lines.reduce((a, l) => a + l.qty, 0), add, setQty, remove, openCart, closeCart,
  }), [lines, open, ready, clear, add, setQty, remove, openCart, closeCart]);

  return <CartCtx.Provider value={value}>{children}</CartCtx.Provider>;
}

export function useCart() {
  const c = useContext(CartCtx);
  if (!c) throw new Error("useCart must be used inside <CartProvider>");
  return c;
}

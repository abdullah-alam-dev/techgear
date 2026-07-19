"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import { Product } from "./products";

export type CartLine = {
  product: Product;
  qty: number;
};

type CartState = {
  lines: CartLine[];
  lastAdded: string | null;
  add: (product: Product, qty?: number) => void;
  remove: (id: string) => void;
  setQty: (id: string, qty: number) => void;
  clear: () => void;
};

export const useCart = create<CartState>()(
  persist(
    (set) => ({
      lines: [],
      lastAdded: null,
      add: (product, qty = 1) =>
        set((state) => {
          const existing = state.lines.find((l) => l.product.id === product.id);
          if (existing) {
            return {
              lastAdded: product.id,
              lines: state.lines.map((l) =>
                l.product.id === product.id ? { ...l, qty: l.qty + qty } : l
              ),
            };
          }
          return {
            lastAdded: product.id,
            lines: [...state.lines, { product, qty }],
          };
        }),
      remove: (id) =>
        set((state) => ({ lines: state.lines.filter((l) => l.product.id !== id) })),
      setQty: (id, qty) =>
        set((state) => ({
          lines: state.lines
            .map((l) => (l.product.id === id ? { ...l, qty } : l))
            .filter((l) => l.qty > 0),
        })),
      clear: () => set({ lines: [] }),
    }),
    { name: "novagear-cart" }
  )
);

export function cartCount(lines: CartLine[]) {
  return lines.reduce((sum, l) => sum + l.qty, 0);
}

export function cartSubtotal(lines: CartLine[]) {
  return lines.reduce((sum, l) => sum + l.qty * l.product.price, 0);
}

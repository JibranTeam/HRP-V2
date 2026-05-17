"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import { PRODUCTS, type Pricing, type Product } from "./products";

export type CartLine = {
  pricingId: string;
  productSlug: string;
  qty: number;
};

type CartState = {
  lines: CartLine[];
  isOpen: boolean;
  add: (productSlug: string, pricingId: string, qty?: number) => void;
  remove: (pricingId: string) => void;
  setQty: (pricingId: string, qty: number) => void;
  clear: () => void;
  open: () => void;
  close: () => void;
  toggle: () => void;
};

export const useCart = create<CartState>()(
  persist(
    (set) => ({
      lines: [],
      isOpen: false,
      add: (productSlug, pricingId, qty = 1) =>
        set((s) => {
          const existing = s.lines.find((l) => l.pricingId === pricingId);
          if (existing) {
            return {
              lines: s.lines.map((l) =>
                l.pricingId === pricingId ? { ...l, qty: l.qty + qty } : l
              ),
              isOpen: true,
            };
          }
          return {
            lines: [...s.lines, { productSlug, pricingId, qty }],
            isOpen: true,
          };
        }),
      remove: (pricingId) =>
        set((s) => ({ lines: s.lines.filter((l) => l.pricingId !== pricingId) })),
      setQty: (pricingId, qty) =>
        set((s) => ({
          lines: s.lines
            .map((l) => (l.pricingId === pricingId ? { ...l, qty } : l))
            .filter((l) => l.qty > 0),
        })),
      clear: () => set({ lines: [] }),
      open: () => set({ isOpen: true }),
      close: () => set({ isOpen: false }),
      toggle: () => set((s) => ({ isOpen: !s.isOpen })),
    }),
    {
      name: "hrp-cart-v1",
      partialize: (s) => ({ lines: s.lines }),
    }
  )
);

export type ResolvedLine = {
  line: CartLine;
  product: Product;
  pricing: Pricing;
};

export function resolveLines(lines: CartLine[]): ResolvedLine[] {
  return lines
    .map((line) => {
      const product = PRODUCTS.find((p) => p.slug === line.productSlug);
      const pricing = product?.pricing.find((t) => t.id === line.pricingId);
      if (!product || !pricing) return null;
      return { line, product, pricing };
    })
    .filter((x): x is ResolvedLine => x !== null);
}

export function cartTotals(resolved: ResolvedLine[]) {
  const subtotalCents = resolved.reduce(
    (sum, r) => sum + r.pricing.priceCents * r.line.qty,
    0
  );
  const itemCount = resolved.reduce((sum, r) => sum + r.line.qty, 0);
  return { subtotalCents, itemCount };
}

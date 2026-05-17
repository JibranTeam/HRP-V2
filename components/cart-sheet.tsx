"use client";

import { useState } from "react";
import Image from "next/image";
import {
  Dialog,
  DialogContent,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Minus, Plus, Trash2, ArrowRight } from "lucide-react";
import { cartTotals, resolveLines, useCart } from "@/lib/cart";
import { formatPrice } from "@/lib/products";

export function CartSheet() {
  const isOpen = useCart((s) => s.isOpen);
  const close = useCart((s) => s.close);
  const lines = useCart((s) => s.lines);
  const setQty = useCart((s) => s.setQty);
  const remove = useCart((s) => s.remove);

  const resolved = resolveLines(lines);
  const { subtotalCents, itemCount } = cartTotals(resolved);

  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  async function handleCheckout() {
    setLoading(true);
    setErrorMsg(null);
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ lines }),
      });
      const data = await res.json();
      if (res.ok && data.url) {
        window.location.href = data.url;
        return;
      }
      if (data.error === "stripe_not_configured") {
        setErrorMsg(
          "Checkout isn't fully wired up yet — set STRIPE_SECRET_KEY to enable payments."
        );
      } else {
        setErrorMsg(data.message || data.error || "Something went wrong.");
      }
    } catch (e) {
      setErrorMsg("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <Dialog open={isOpen} onOpenChange={(o) => (o ? null : close())}>
      <DialogContent side="right" className="flex flex-col p-0 grain-overlay">
        <header className="px-6 pt-6 pb-4 border-b border-forest-700/15">
          <DialogTitle>
            Your Ritual{" "}
            <span className="font-mono text-xs tracking-[0.2em] text-forest-600/60 ml-1">
              ({itemCount})
            </span>
          </DialogTitle>
        </header>

        <div className="flex-1 overflow-y-auto px-6 py-5">
          {resolved.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center py-20">
              <p className="font-display text-3xl text-forest-700 italic font-light">
                Empty.
              </p>
              <p className="mt-3 text-forest-700/60 max-w-xs">
                Begin with a single bottle — or commit to the ninety-day ritual.
              </p>
            </div>
          ) : (
            <ul className="space-y-6">
              {resolved.map(({ line, product, pricing }) => (
                <li
                  key={line.pricingId}
                  className="flex gap-4 pb-6 border-b border-forest-700/10 last:border-b-0"
                >
                  <div className="relative w-20 h-24 shrink-0 bg-forest-50/50 border border-forest-700/10">
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      className="object-contain object-center p-2"
                      sizes="80px"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-forest-600/60">
                      {product.scientific}
                    </div>
                    <div className="font-display text-lg text-forest-700 leading-tight mt-0.5">
                      {pricing.name}
                    </div>
                    <div className="text-xs text-forest-700/60 mt-1">
                      {pricing.sub}
                    </div>
                    <div className="mt-3 flex items-center justify-between">
                      <div className="flex items-center border border-forest-700/20">
                        <button
                          onClick={() =>
                            setQty(line.pricingId, Math.max(0, line.qty - 1))
                          }
                          className="px-2 py-1.5 hover:bg-forest-50 transition-colors"
                          aria-label="Decrease"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="px-3 font-mono text-sm tabular-nums">
                          {line.qty}
                        </span>
                        <button
                          onClick={() => setQty(line.pricingId, line.qty + 1)}
                          className="px-2 py-1.5 hover:bg-forest-50 transition-colors"
                          aria-label="Increase"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                      <div className="font-display text-lg text-forest-700">
                        {formatPrice(pricing.priceCents * line.qty)}
                      </div>
                    </div>
                  </div>
                  <button
                    onClick={() => remove(line.pricingId)}
                    className="text-forest-600/40 hover:text-forest-700 transition-colors p-1 -mt-1 -mr-1 self-start"
                    aria-label="Remove"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        {resolved.length > 0 && (
          <footer className="border-t border-forest-700/15 px-6 py-5 bg-cream-100/50">
            {errorMsg && (
              <p className="text-xs text-bark mb-3 leading-relaxed">
                {errorMsg}
              </p>
            )}
            <div className="flex items-baseline justify-between mb-1">
              <span className="font-mono text-[11px] tracking-[0.2em] uppercase text-forest-600/70">
                Subtotal
              </span>
              <span className="font-display text-3xl text-forest-700">
                {formatPrice(subtotalCents)}
              </span>
            </div>
            <p className="text-xs text-forest-700/60 mb-5">
              Shipping & taxes calculated at checkout.
            </p>
            <Button
              size="lg"
              className="w-full"
              onClick={handleCheckout}
              disabled={loading}
            >
              {loading ? "Preparing checkout…" : "Checkout"}
              <ArrowRight className="w-4 h-4" />
            </Button>
            <p className="mt-3 text-center font-mono text-[10px] tracking-[0.2em] uppercase text-forest-600/50">
              Secure payment via Stripe
            </p>
          </footer>
        )}
      </DialogContent>
    </Dialog>
  );
}

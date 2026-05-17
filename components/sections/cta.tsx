"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Check, Truck, RefreshCcw, ShieldCheck } from "lucide-react";
import { formatPrice, type Product } from "@/lib/products";
import { useCart } from "@/lib/cart";

const PERKS = [
  { icon: Truck, text: "Free worldwide shipping over $80" },
  { icon: RefreshCcw, text: "60-day refund, no questions" },
  { icon: ShieldCheck, text: "Lab-tested every batch" },
];

export function Cta({ product }: { product: Product }) {
  const plans = product.pricing;
  const add = useCart((s) => s.add);
  const isComingSoon = product.status === "coming-soon";

  return (
    <section id="buy" className="py-32 lg:py-40 bg-forest-700 text-cream-50 relative overflow-hidden">
      <div className="absolute inset-0 -z-0">
        <div className="absolute -top-40 -left-40 w-[600px] h-[600px] rounded-full bg-forest-500/40 blur-3xl" />
        <div className="absolute -bottom-40 -right-40 w-[600px] h-[600px] rounded-full bg-gold/10 blur-3xl" />
      </div>

      <div className="container mx-auto relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <p className="font-mono text-[11px] tracking-[0.3em] uppercase text-gold mb-4">
            ―&nbsp;{isComingSoon ? "Reserve" : "Begin"}
          </p>
          <h2 className="font-display text-5xl md:text-6xl lg:text-7xl leading-[0.95] tracking-[-0.02em] text-balance">
            {isComingSoon ? "Reserve" : "Order"} {product.name.replace(/^Meganutrit\s/, "Meganutrit ")}
            <br />
            <em className="italic font-light text-cream-100/80">today.</em>
          </h2>
          <p className="mt-6 text-cream-50/70 leading-relaxed max-w-xl mx-auto text-pretty">
            {isComingSoon
              ? "Reserve your bottle and we'll notify you the day shipping opens. No payment until we ship."
              : "Shipped from our facility within 24 hours. Tracked, insured, and backed by our sixty-day promise."}
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className={`relative p-8 lg:p-10 border ${
                plan.featured
                  ? "bg-cream-50 text-forest-700 border-gold shadow-2xl md:-translate-y-4"
                  : "bg-forest-600/50 text-cream-50 border-cream-50/15"
              }`}
            >
              {plan.featured && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <Badge variant="gold" className="bg-gold text-cream-50 border-gold">
                    Most Chosen
                  </Badge>
                </div>
              )}
              {plan.save && (
                <div className="absolute top-6 right-6 font-mono text-[10px] tracking-[0.2em] uppercase text-gold">
                  {plan.save}
                </div>
              )}

              <h3 className="font-display text-3xl mb-2">{plan.name}</h3>
              <p
                className={`italic ${
                  plan.featured ? "text-forest-700/60" : "text-cream-50/60"
                } mb-8`}
              >
                {plan.desc}
              </p>

              <div className="font-display text-6xl mb-1">
                {formatPrice(plan.priceCents)}
              </div>
              <div
                className={`font-mono text-[11px] tracking-[0.15em] uppercase mb-8 ${
                  plan.featured ? "text-forest-700/60" : "text-cream-50/60"
                }`}
              >
                {plan.sub}
              </div>

              <ul className="space-y-3 mb-10">
                {[
                  `${plan.qty * 60} capsules total`,
                  `${product.hero.perCapsule}`,
                  "Sealed amber glass",
                  "Free shipping included",
                ].map((f) => (
                  <li key={f} className="flex items-start gap-2 text-sm">
                    <Check className="w-4 h-4 mt-0.5 shrink-0 text-gold" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>

              <Button
                variant={plan.featured ? "default" : "outline"}
                size="lg"
                className={`w-full ${
                  plan.featured
                    ? ""
                    : "border-cream-50/40 text-cream-50 hover:bg-cream-50 hover:text-forest-700"
                }`}
                onClick={() => add(product.slug, plan.id)}
                disabled={isComingSoon}
              >
                {isComingSoon ? "Coming Soon" : plan.cta}
              </Button>
            </motion.div>
          ))}
        </div>

        <div className="mt-20 flex flex-wrap items-center justify-center gap-x-12 gap-y-4 text-cream-50/70">
          {PERKS.map((p) => (
            <div key={p.text} className="flex items-center gap-2 text-sm">
              <p.icon className="w-4 h-4 text-gold" />
              <span>{p.text}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

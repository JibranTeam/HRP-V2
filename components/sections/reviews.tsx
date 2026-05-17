"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";
import type { Product } from "@/lib/products";

export function Reviews({ product }: { product: Product }) {
  const { reviews, reviewStats } = product;
  if (reviews.length === 0) return null;

  return (
    <section id="journal" className="py-32 lg:py-40 bg-cream-100 relative grain-overlay">
      <div className="container mx-auto">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-20 gap-8">
          <div className="max-w-3xl">
            <p className="font-mono text-[11px] tracking-[0.3em] uppercase text-forest-600/70 mb-4">
              ―&nbsp;Chapter&nbsp;V · From the journal
            </p>
            <h2 className="font-display text-5xl md:text-6xl lg:text-7xl text-forest-700 leading-[0.95] tracking-[-0.02em] text-balance">
              They wrote
              <br />
              <em className="italic font-light">to us.</em>
            </h2>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex">
              {[1, 2, 3, 4, 5].map((s) => (
                <Star key={s} className="w-5 h-5 fill-gold text-gold" />
              ))}
            </div>
            <span className="font-mono text-sm text-forest-700">
              {reviewStats.rating} / 5 ·{" "}
              {new Intl.NumberFormat("en-US").format(reviewStats.count)} reviews
            </span>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
          {reviews.map((r, i) => (
            <motion.figure
              key={r.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="bg-cream-50 p-8 lg:p-10 border border-forest-700/10 relative"
            >
              <span className="absolute -top-px -left-px font-display text-5xl italic text-gold leading-none p-3">
                &ldquo;
              </span>
              <div className="flex gap-0.5 mb-6 pl-12">
                {Array.from({ length: r.rating }).map((_, idx) => (
                  <Star key={idx} className="w-3.5 h-3.5 fill-gold text-gold" />
                ))}
              </div>
              <blockquote className="font-display text-xl text-forest-700 leading-snug italic text-pretty">
                {r.quote}
              </blockquote>
              <figcaption className="mt-8 pt-6 border-t border-forest-700/15">
                <div className="font-medium text-forest-700">{r.name}</div>
                <div className="font-mono text-[11px] tracking-[0.15em] uppercase text-forest-600/60 mt-1">
                  {r.location} · {r.badge}
                </div>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}

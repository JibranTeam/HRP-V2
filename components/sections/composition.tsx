"use client";

import { motion } from "framer-motion";
import type { Product } from "@/lib/products";

export function Composition({ product }: { product: Product }) {
  const { composition } = product;
  return (
    <section id="composition" className="py-32 lg:py-40 bg-forest-700 text-cream-50 relative overflow-hidden">
      <svg
        className="absolute -right-20 top-20 w-[400px] h-[400px] text-cream-50/5"
        viewBox="0 0 200 200"
        fill="none"
      >
        <path
          d="M100 20 Q140 60 140 100 Q140 140 100 180 Q60 140 60 100 Q60 60 100 20 Z"
          stroke="currentColor"
          strokeWidth="0.8"
        />
        <path d="M100 20 L100 180" stroke="currentColor" strokeWidth="0.5" />
        <path d="M70 60 Q100 80 130 60" stroke="currentColor" strokeWidth="0.5" fill="none" />
        <path d="M65 90 Q100 110 135 90" stroke="currentColor" strokeWidth="0.5" fill="none" />
        <path d="M70 120 Q100 140 130 120" stroke="currentColor" strokeWidth="0.5" fill="none" />
        <path d="M75 150 Q100 165 125 150" stroke="currentColor" strokeWidth="0.5" fill="none" />
      </svg>

      <div className="container mx-auto relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 mb-16">
          <div className="lg:col-span-7">
            <p className="font-mono text-[11px] tracking-[0.3em] uppercase text-gold mb-4">
              ―&nbsp;Chapter&nbsp;III · The composition
            </p>
            <h2 className="font-display text-5xl md:text-6xl lg:text-7xl leading-[0.95] tracking-[-0.02em] text-balance">
              A small leaf, by
              <br />
              <em className="italic font-light text-cream-100/80">
                comparison.
              </em>
            </h2>
          </div>
          <div className="lg:col-span-4 lg:col-start-9 flex items-end">
            <p className="text-cream-50/70 leading-relaxed text-pretty">
              {composition.intro}
            </p>
          </div>
        </div>

        <div className="border-t border-cream-50/20">
          {composition.nutrients.map((n, i) => (
            <motion.div
              key={n.name}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.04 }}
              className="border-b border-cream-50/15 py-5 grid grid-cols-12 gap-4 items-baseline group hover:bg-cream-50/5 transition-colors px-2 -mx-2"
            >
              <div className="col-span-1 font-mono text-[11px] tracking-[0.15em] text-cream-50/40">
                {String(i + 1).padStart(2, "0")}
              </div>
              <div className="col-span-5 font-display text-2xl md:text-3xl">
                {n.name}
              </div>
              <div className="col-span-3 hidden md:block font-mono text-[11px] tracking-[0.2em] uppercase text-cream-50/50">
                {n.category}
              </div>
              <div className="col-span-6 md:col-span-3 text-right md:text-left font-display italic text-lg md:text-xl text-gold">
                {n.value}
              </div>
            </motion.div>
          ))}
        </div>

        <p className="mt-12 font-mono text-[11px] tracking-[0.2em] uppercase text-cream-50/50 max-w-2xl">
          {composition.sourceNote}
        </p>
      </div>
    </section>
  );
}

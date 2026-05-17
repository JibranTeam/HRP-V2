"use client";

import { motion } from "framer-motion";
import { ICONS } from "@/lib/icons";
import type { Product } from "@/lib/products";

export function Benefits({ product }: { product: Product }) {
  const benefits = product.benefits;
  return (
    <section id="benefits" className="py-32 lg:py-40 bg-cream-100 grain-overlay relative">
      <div className="container mx-auto">
        <div className="max-w-4xl mb-16 lg:mb-24">
          <p className="font-mono text-[11px] tracking-[0.3em] uppercase text-forest-600/70 mb-4">
            ―&nbsp;Chapter&nbsp;II · Six promises
          </p>
          <h2 className="font-display text-5xl md:text-6xl lg:text-7xl text-forest-700 leading-[0.95] tracking-[-0.02em] text-balance">
            What the leaf
            <br />
            <em className="italic font-light">does to a body.</em>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-px bg-forest-700/15">
          {benefits.map((b, i) => {
            const Icon = ICONS[b.icon];
            return (
            <motion.article
              key={b.n}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: (i % 3) * 0.08 }}
              className="group bg-cream-100 p-8 lg:p-10 hover:bg-cream-50 transition-colors duration-500 relative"
            >
              <div className="flex items-start justify-between mb-8">
                <span className="font-mono text-[11px] tracking-[0.2em] text-forest-600/60">
                  {b.n} / {String(benefits.length).padStart(2, "0")}
                </span>
                <div className="w-12 h-12 rounded-full border border-forest-700/20 flex items-center justify-center group-hover:bg-forest-700 group-hover:border-forest-700 transition-colors duration-500">
                  <Icon className="w-5 h-5 text-forest-700 group-hover:text-cream-50 transition-colors" />
                </div>
              </div>

              <h3 className="font-display text-2xl lg:text-3xl text-forest-700 mb-4 leading-tight">
                {b.title}
              </h3>
              <p className="text-forest-700/75 leading-relaxed text-pretty">
                {b.body}
              </p>
            </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

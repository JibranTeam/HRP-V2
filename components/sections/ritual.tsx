"use client";

import { motion } from "framer-motion";
import type { Product } from "@/lib/products";

export function Ritual({ product }: { product: Product }) {
  const steps = product.ritual;
  return (
    <section id="ritual" className="py-32 lg:py-40 bg-cream-50 grain-overlay">
      <div className="container mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <p className="font-mono text-[11px] tracking-[0.3em] uppercase text-forest-600/70 mb-4">
            ―&nbsp;Chapter&nbsp;IV · The ritual
          </p>
          <h2 className="font-display text-5xl md:text-6xl lg:text-7xl text-forest-700 leading-[0.95] tracking-[-0.02em] text-balance">
            How to take it,
            <br />
            <em className="italic font-light">simply.</em>
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-px bg-forest-700/15 max-w-6xl mx-auto">
          {steps.map((step, i) => (
            <motion.div
              key={step.n}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.12 }}
              className="bg-cream-50 p-10 lg:p-12 text-center"
            >
              <div className="font-display text-6xl text-gold italic mb-6">
                {step.n}
              </div>
              <h3 className="font-display text-3xl text-forest-700 mb-4">
                {step.title}
              </h3>
              <p className="text-forest-700/75 leading-relaxed text-pretty">
                {step.body}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

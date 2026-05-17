"use client";

import { motion } from "framer-motion";
import type { Product } from "@/lib/products";

export function Story({ product }: { product: Product }) {
  const { story } = product;
  return (
    <section id="story" className="py-32 lg:py-40 relative grain-overlay">
      <div className="container mx-auto">
        <div className="grid lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-3">
            <div className="sticky top-32">
              <p className="font-mono text-[11px] tracking-[0.3em] uppercase text-forest-600/70 mb-2">
                ―&nbsp;Chapter&nbsp;I
              </p>
              <h2 className="font-display text-3xl text-forest-700">
                {story.sectionTitle.split(",").map((part, i, arr) => (
                  <span key={i}>
                    {i > 0 && ", "}
                    {i === arr.length - 1 && arr.length > 1 ? (
                      <em className="italic font-light">{part.trim()}</em>
                    ) : (
                      part.trim()
                    )}
                  </span>
                ))}
              </h2>
            </div>
          </div>

          <div className="lg:col-span-6 lg:col-start-5 space-y-8">
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="font-display text-3xl lg:text-4xl leading-[1.25] text-forest-700 text-balance"
            >
              {story.leadParagraph}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.15 }}
              className="space-y-6 text-lg leading-relaxed text-forest-700/80 text-pretty"
            >
              {story.body.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </motion.div>

            <motion.figure
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.3 }}
              className="border-l-2 border-gold pl-6 mt-12"
            >
              <blockquote className="font-display italic text-2xl text-forest-700 leading-snug">
                &ldquo;{story.pullQuote.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-3 font-mono text-[11px] tracking-[0.2em] uppercase text-forest-600/70">
                {story.pullQuote.cite}
              </figcaption>
            </motion.figure>
          </div>
        </div>
      </div>
    </section>
  );
}

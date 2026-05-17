"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { PRODUCTS, formatPrice } from "@/lib/products";
import { Badge } from "@/components/ui/badge";

export function ProductCollection() {
  return (
    <section
      id="products"
      className="py-32 lg:py-40 bg-cream-100 grain-overlay relative"
    >
      <div className="container mx-auto">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-20">
          <div className="max-w-3xl">
            <p className="font-mono text-[11px] tracking-[0.3em] uppercase text-forest-600/70 mb-4">
              ―&nbsp;The Range
            </p>
            <h2 className="font-display text-5xl md:text-6xl lg:text-7xl text-forest-700 leading-[0.95] tracking-[-0.02em] text-balance">
              Three botanicals.
              <br />
              <em className="italic font-light">One standard.</em>
            </h2>
          </div>
          <p className="lg:max-w-md text-forest-700/70 leading-relaxed">
            Each formula stands alone. Together, they form a small, rigorous
            apothecary — built for a daily ritual rather than a passing trend.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {PRODUCTS.map((product, i) => {
            const cheapest = product.pricing[0];
            const isComingSoon = product.status === "coming-soon";
            return (
              <motion.div
                key={product.slug}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
              >
                <Link
                  href={`/products/${product.slug}`}
                  className="group block bg-cream-50 border border-forest-700/10 hover:border-forest-700/40 transition-all duration-500 h-full"
                >
                  <div className="relative aspect-[4/5] bg-gradient-to-br from-forest-50 via-cream-100 to-cream-50 overflow-hidden">
                    {isComingSoon && (
                      <div className="absolute top-4 left-4 z-10">
                        <Badge variant="outline" className="bg-cream-50/90 backdrop-blur-sm">
                          Coming Soon
                        </Badge>
                      </div>
                    )}
                    <div className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-cream-50/80 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                      <ArrowUpRight className="w-4 h-4 text-forest-700" />
                    </div>
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      className="object-contain object-center p-10 transition-transform duration-700 group-hover:scale-105 drop-shadow-xl"
                      sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    />
                  </div>

                  <div className="p-8 lg:p-10">
                    <div className="font-mono text-[10px] tracking-[0.25em] uppercase text-forest-600/60 mb-3">
                      {product.scientific}
                    </div>
                    <h3 className="font-display text-3xl text-forest-700 leading-tight">
                      {product.name.replace(/^Meganutrit\s/, "")}
                    </h3>
                    <p className="mt-2 italic text-forest-700/60">
                      {product.tagline}
                    </p>
                    <p className="mt-5 text-sm text-forest-700/75 leading-relaxed">
                      {product.shortDescription}
                    </p>

                    <div className="mt-8 pt-6 border-t border-forest-700/10 flex items-baseline justify-between">
                      <span className="font-display text-2xl text-forest-700">
                        {formatPrice(cheapest.priceCents)}
                      </span>
                      <span className="font-mono text-[11px] tracking-[0.2em] uppercase text-forest-700 link-underline">
                        {isComingSoon ? "Reserve" : "Shop"} →
                      </span>
                    </div>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

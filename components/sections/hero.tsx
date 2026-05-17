"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowDown, Leaf, Award } from "lucide-react";
import type { Product } from "@/lib/products";

export function Hero({ product }: { product: Product }) {
  const { hero } = product;
  const isComingSoon = product.status === "coming-soon";

  return (
    <section className="relative min-h-screen pt-24 pb-12 overflow-hidden grain-overlay">
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-32 -left-20 w-[480px] h-[480px] rounded-full bg-forest-100/40 blur-3xl" />
        <div className="absolute bottom-0 -right-32 w-[600px] h-[600px] rounded-full bg-forest-50/60 blur-3xl" />

        <svg
          className="absolute top-1/3 left-8 w-32 h-32 text-forest-300/30 animate-leaf-float"
          viewBox="0 0 100 100"
          fill="none"
        >
          <path
            d="M50 5 Q 80 25, 80 50 Q 80 80, 50 95 Q 20 80, 20 50 Q 20 25, 50 5 Z"
            stroke="currentColor"
            strokeWidth="1"
          />
          <path d="M50 5 L 50 95" stroke="currentColor" strokeWidth="0.5" />
        </svg>
        <svg
          className="absolute bottom-32 right-12 w-24 h-24 text-forest-300/40 rotate-45"
          viewBox="0 0 100 100"
          fill="none"
          style={{ animation: "leaf-float 8s ease-in-out infinite 1s" }}
        >
          <path
            d="M50 5 Q 80 25, 80 50 Q 80 80, 50 95 Q 20 80, 20 50 Q 20 25, 50 5 Z"
            stroke="currentColor"
            strokeWidth="1"
          />
        </svg>
      </div>

      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex items-center justify-between mb-12 lg:mb-20"
        >
          <div className="flex items-center gap-3">
            {isComingSoon ? (
              <Badge variant="outline">
                <Leaf className="w-3 h-3 mr-1.5" />
                Coming Soon · HRP
              </Badge>
            ) : (
              <Badge variant="gold">
                <Award className="w-3 h-3 mr-1.5" />
                Most-Selling · HRP
              </Badge>
            )}
            <span className="hidden md:inline font-mono text-[11px] tracking-[0.2em] uppercase text-forest-600/70">
              Vol.&nbsp;01 / Issue 60ct
            </span>
          </div>
          <span className="font-mono text-[11px] tracking-[0.2em] uppercase text-forest-600/70">
            Shipping&nbsp;Globally
          </span>
        </motion.div>

        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-6 relative">
            <div className="hidden lg:block absolute -left-12 top-0 vertical-rl font-mono text-[11px] tracking-[0.3em] uppercase text-forest-600/60">
              {product.scientific}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
            >
              <p className="font-mono text-xs tracking-[0.25em] uppercase text-forest-600 mb-6">
                {hero.eyebrow}
              </p>
              <h1 className="font-display text-[clamp(3rem,8vw,7rem)] leading-[0.9] tracking-[-0.02em] text-forest-700 text-balance">
                {hero.headlineTop}
                <br />
                <em className="font-light italic text-forest-600">
                  {hero.headlineMid}
                </em>
                <br />
                <span className="relative inline-block">
                  {hero.headlineBottom}
                  <svg
                    className="absolute -right-12 top-2 w-10 h-10 text-gold rotate-12"
                    viewBox="0 0 40 40"
                    fill="none"
                  >
                    <path
                      d="M20 4 Q30 12 30 20 Q30 28 20 36 Q10 28 10 20 Q10 12 20 4 Z"
                      stroke="currentColor"
                      strokeWidth="1.2"
                    />
                  </svg>
                </span>
              </h1>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="mt-8 text-lg md:text-xl text-forest-700/80 max-w-xl leading-relaxed text-pretty"
            >
              {hero.body}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="mt-10 flex flex-col sm:flex-row gap-3"
            >
              <Button size="lg" asChild>
                <Link href="#buy">
                  {isComingSoon ? "Reserve Yours" : "Begin the Ritual"}{" "}
                  <ArrowDown className="w-4 h-4" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link href="#composition">Read the Composition</Link>
              </Button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.8 }}
              className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4 text-center md:text-left"
            >
              {[
                ["100%", "Plant-based"],
                ["Non", "GMO"],
                ["Gluten", "Free"],
                ["Vegan", "Certified"],
              ].map(([big, small]) => (
                <div
                  key={big + small}
                  className="border-l border-forest-700/15 pl-4 first:border-l-0 md:first:border-l md:first:pl-4"
                >
                  <div className="font-display text-2xl text-forest-700">
                    {big}
                  </div>
                  <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-forest-600/70 mt-1">
                    {small}
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          <div className="lg:col-span-6 relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.4 }}
              className="relative aspect-[3/4] max-w-xl mx-auto"
            >
              <div className="absolute inset-8 rounded-full bg-gradient-to-br from-forest-100 via-forest-50 to-cream-100 blur-2xl opacity-70" />
              <div className="absolute inset-12 rounded-full border border-forest-700/15" />
              <div className="absolute inset-20 rounded-full border border-forest-700/10" />

              <Image
                src={product.image}
                alt={`${product.name} bottle`}
                fill
                priority
                className="object-contain object-center relative z-10 drop-shadow-2xl"
                sizes="(min-width: 1024px) 50vw, 100vw"
              />

              <div className="absolute top-8 -left-2 md:left-0 z-20 hidden md:block">
                <div className="bg-cream-50 border border-forest-700/15 px-4 py-3 shadow-lg max-w-[180px] rotate-[-3deg]">
                  <div className="font-mono text-[9px] tracking-[0.2em] uppercase text-forest-600/70 mb-1">
                    Per Capsule
                  </div>
                  <div className="font-display text-lg text-forest-700 leading-tight">
                    {hero.perCapsule}
                  </div>
                </div>
              </div>

              <div className="absolute bottom-12 -right-2 md:right-0 z-20 hidden md:block">
                <div className="bg-forest-700 text-cream-50 px-4 py-3 shadow-lg max-w-[180px] rotate-[3deg]">
                  <div className="font-mono text-[9px] tracking-[0.2em] uppercase text-cream-50/60 mb-1">
                    Bottle Count
                  </div>
                  <div className="font-display text-lg leading-tight">
                    {hero.bottleNote}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4 }}
          className="hidden lg:flex items-center justify-center mt-20"
        >
          <div className="flex flex-col items-center gap-3 text-forest-600/60">
            <Leaf className="w-4 h-4" />
            <div className="w-px h-12 bg-forest-700/20" />
            <span className="font-mono text-[10px] tracking-[0.3em] uppercase">
              Scroll
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

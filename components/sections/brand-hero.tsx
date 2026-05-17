"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, Leaf } from "lucide-react";

export function BrandHero() {
  return (
    <section className="relative min-h-[92vh] pt-32 pb-20 overflow-hidden grain-overlay flex items-center">
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-20 -left-32 w-[560px] h-[560px] rounded-full bg-forest-100/50 blur-3xl" />
        <div className="absolute bottom-0 -right-40 w-[700px] h-[700px] rounded-full bg-forest-50/70 blur-3xl" />
        <svg
          className="absolute top-1/4 right-12 w-40 h-40 text-forest-300/20 animate-leaf-float"
          viewBox="0 0 100 100"
          fill="none"
        >
          <path
            d="M50 5 Q 80 25, 80 50 Q 80 80, 50 95 Q 20 80, 20 50 Q 20 25, 50 5 Z"
            stroke="currentColor"
            strokeWidth="1"
          />
        </svg>
      </div>

      <div className="container mx-auto">
        <motion.p
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="font-mono text-[11px] tracking-[0.3em] uppercase text-forest-600/70 mb-8 flex items-center gap-3"
        >
          <Leaf className="w-3 h-3 text-gold" />
          HRP&nbsp;Botanicals · Est. Rawalpindi
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.1 }}
          className="font-display text-[clamp(3.5rem,10vw,9rem)] leading-[0.88] tracking-[-0.025em] text-forest-700 text-balance max-w-6xl"
        >
          A few intelligent
          <br />
          <em className="italic font-light text-forest-600">
            leaves
          </em>
          , made
          <br />
          honestly.
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-12 grid lg:grid-cols-12 gap-12 items-end"
        >
          <p className="lg:col-span-6 text-lg md:text-xl text-forest-700/80 leading-relaxed text-pretty max-w-2xl">
            HRP grows, harvests, and encapsulates three botanicals — Moringa,
            Tulsi, Ashwagandha — on a single estate. Cold-milled. Shade-dried.
            Sealed in amber within seventy-two hours. The supplement category,
            done the slow way.
          </p>
          <div className="lg:col-span-5 lg:col-start-8 flex flex-col sm:flex-row gap-3">
            <Button size="lg" asChild>
              <Link href="#products">
                Browse the Range <ArrowRight className="w-4 h-4" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link href="#brand">Our Practice</Link>
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

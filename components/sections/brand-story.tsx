"use client";

import { motion } from "framer-motion";
import { Sprout, Sun, Beaker, PackageCheck } from "lucide-react";

const PRACTICE = [
  {
    icon: Sprout,
    title: "Single Estate",
    body: "Every leaf in every bottle is grown on one Punjab estate — no commodity blending, no provenance question.",
  },
  {
    icon: Sun,
    title: "Dawn Harvest",
    body: "We hand-pick only the youngest leaves at sunrise, when alkaloid content is highest and chlorophyll is most stable.",
  },
  {
    icon: Beaker,
    title: "Shade · Cold · Slow",
    body: "Shade-dried below 35 °C. Cold-milled. Never irradiated, never gamma-sterilized. The molecules survive.",
  },
  {
    icon: PackageCheck,
    title: "72-Hour Bottle",
    body: "Leaf to capsule to sealed amber glass: under seventy-two hours. Oxidation is the enemy of every active compound.",
  },
];

export function BrandStory() {
  return (
    <section id="brand" className="py-32 lg:py-40 bg-cream-50 grain-overlay">
      <div className="container mx-auto">
        <div className="grid lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5">
            <div className="sticky top-32">
              <p className="font-mono text-[11px] tracking-[0.3em] uppercase text-forest-600/70 mb-4">
                ―&nbsp;The Practice
              </p>
              <h2 className="font-display text-5xl md:text-6xl text-forest-700 leading-[0.95] tracking-[-0.02em] text-balance">
                A small atelier, a
                <br />
                <em className="italic font-light">long horizon.</em>
              </h2>
              <p className="mt-8 text-forest-700/75 leading-relaxed">
                HRP is a family-run estate and apothecary in northern Pakistan.
                Three botanicals, one promise: the way the plant intended,
                without the supplement-industry shortcuts that erase the very
                molecules you're paying for.
              </p>
            </div>
          </div>

          <div className="lg:col-span-6 lg:col-start-7 grid sm:grid-cols-2 gap-px bg-forest-700/15">
            {PRACTICE.map((p, i) => (
              <motion.div
                key={p.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="bg-cream-50 p-8 hover:bg-cream-100 transition-colors duration-500"
              >
                <div className="w-12 h-12 rounded-full border border-forest-700/20 flex items-center justify-center mb-6">
                  <p.icon className="w-5 h-5 text-forest-700" />
                </div>
                <h3 className="font-display text-xl text-forest-700 mb-2">
                  {p.title}
                </h3>
                <p className="text-sm text-forest-700/70 leading-relaxed">
                  {p.body}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

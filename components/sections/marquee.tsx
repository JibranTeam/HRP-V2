"use client";

import { Leaf } from "lucide-react";

export function Marquee({ items }: { items: string[] }) {
  const loop = [...items, ...items];

  return (
    <section
      aria-hidden
      className="bg-forest-700 text-cream-50 py-6 border-y border-forest-700 overflow-hidden"
    >
      <div className="flex w-max animate-marquee">
        {loop.map((item, i) => (
          <div key={i} className="flex items-center px-8 shrink-0">
            <span className="font-display text-2xl md:text-3xl italic font-light text-balance">
              {item}
            </span>
            <Leaf className="ml-8 w-5 h-5 text-gold" />
          </div>
        ))}
      </div>
    </section>
  );
}

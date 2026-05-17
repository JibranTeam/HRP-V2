"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import type { Product } from "@/lib/products";

export function Faq({ product }: { product: Product }) {
  const items = product.faq;
  return (
    <section className="py-32 lg:py-40 bg-cream-50">
      <div className="container mx-auto">
        <div className="grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-4">
            <div className="sticky top-32">
              <p className="font-mono text-[11px] tracking-[0.3em] uppercase text-forest-600/70 mb-4">
                ―&nbsp;Chapter&nbsp;VI
              </p>
              <h2 className="font-display text-4xl md:text-5xl text-forest-700 leading-tight text-balance">
                Questions,
                <br />
                <em className="italic font-light">answered honestly.</em>
              </h2>
              <p className="mt-6 text-forest-700/70 leading-relaxed max-w-sm">
                Still curious? Write to us directly —
                <br />
                <a
                  href="mailto:hello@meganutrit.com"
                  className="link-underline text-forest-700"
                >
                  hello@meganutrit.com
                </a>
              </p>
            </div>
          </div>
          <div className="lg:col-span-7 lg:col-start-6">
            <Accordion type="single" collapsible className="w-full">
              {items.map((item, i) => (
                <AccordionItem key={i} value={`item-${i}`}>
                  <AccordionTrigger>{item.q}</AccordionTrigger>
                  <AccordionContent>{item.a}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </div>
    </section>
  );
}

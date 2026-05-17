"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Instagram, Mail, MapPin } from "lucide-react";
import { PRODUCTS } from "@/lib/products";

const SUPPORT_LINKS: [string, string][] = [
  ["Contact", "mailto:hello@meganutrit.com"],
  ["Shipping & Returns", "#"],
  ["FAQ", "#"],
  ["Lab Reports", "#"],
];

const LEARN_LINKS: [string, string][] = [
  ["The Source", "/#story"],
  ["Brand", "/#brand"],
  ["Journal", "/#journal"],
];

export function Footer() {
  return (
    <footer className="bg-cream-100 text-forest-700 pt-24 pb-10 border-t border-forest-700/15">
      <div className="container mx-auto">
        <div className="grid lg:grid-cols-12 gap-10 pb-20 border-b border-forest-700/15">
          <div className="lg:col-span-6">
            <h3 className="font-display text-4xl md:text-5xl leading-tight text-balance">
              Letters from the
              <br />
              <em className="italic font-light">field.</em>
            </h3>
            <p className="mt-4 text-forest-700/70 max-w-md">
              Quarterly notes on botanicals, the harvest, and the science of a
              few very useful leaves. No spam. Unsubscribe anytime.
            </p>
          </div>
          <div className="lg:col-span-6 lg:col-start-7 flex items-end">
            <form className="w-full flex flex-col sm:flex-row gap-3">
              <input
                type="email"
                placeholder="your email"
                className="flex-1 bg-transparent border-b border-forest-700/30 px-1 py-3 text-base placeholder:text-forest-700/40 focus:outline-none focus:border-forest-700 transition-colors"
              />
              <Button type="button" size="default">
                Subscribe
              </Button>
            </form>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-10 py-16">
          <div className="col-span-2 lg:col-span-2">
            <Link href="/" className="flex items-baseline gap-2">
              <span className="font-display text-3xl text-forest-700">HRP</span>
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-forest-600/60">
                Botanicals
              </span>
            </Link>
            <p className="mt-6 text-forest-700/70 max-w-sm leading-relaxed">
              Single-origin botanicals, harvested at dawn, encapsulated within
              seventy-two hours. Sold globally.
            </p>
            <div className="mt-6 flex items-center gap-2 text-sm text-forest-700/70">
              <MapPin className="w-4 h-4" />
              <span>Estate & atelier · Rawalpindi, PK</span>
            </div>
          </div>

          <div>
            <h4 className="font-mono text-[10px] tracking-[0.25em] uppercase text-forest-600/70 mb-5">
              Shop
            </h4>
            <ul className="space-y-3">
              {PRODUCTS.map((p) => (
                <li key={p.slug}>
                  <Link
                    href={`/products/${p.slug}`}
                    className="text-sm text-forest-700 link-underline"
                  >
                    {p.name.replace(/^Meganutrit\s/, "")}
                    {p.status === "coming-soon" && (
                      <span className="ml-2 font-mono text-[9px] tracking-[0.2em] uppercase text-forest-600/60">
                        Soon
                      </span>
                    )}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-mono text-[10px] tracking-[0.25em] uppercase text-forest-600/70 mb-5">
              Learn
            </h4>
            <ul className="space-y-3">
              {LEARN_LINKS.map(([label, href]) => (
                <li key={label}>
                  <Link
                    href={href}
                    className="text-sm text-forest-700 link-underline"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-mono text-[10px] tracking-[0.25em] uppercase text-forest-600/70 mb-5">
              Support
            </h4>
            <ul className="space-y-3">
              {SUPPORT_LINKS.map(([label, href]) => (
                <li key={label}>
                  <Link
                    href={href}
                    className="text-sm text-forest-700 link-underline"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-10 border-t border-forest-700/15 flex flex-col md:flex-row justify-between gap-6 items-start md:items-center">
          <p className="font-mono text-[11px] tracking-[0.15em] uppercase text-forest-600/60">
            © {new Date().getFullYear()} HRP Botanicals · Meganutrit™ · All
            rights reserved
          </p>
          <div className="flex items-center gap-5">
            <a
              href="#"
              aria-label="Instagram"
              className="text-forest-700 hover:text-forest-500 transition-colors"
            >
              <Instagram className="w-5 h-5" />
            </a>
            <a
              href="mailto:hello@meganutrit.com"
              aria-label="Email"
              className="text-forest-700 hover:text-forest-500 transition-colors"
            >
              <Mail className="w-5 h-5" />
            </a>
            <span className="font-mono text-[11px] tracking-[0.15em] uppercase text-forest-600/60">
              These statements have not been evaluated by the FDA
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}

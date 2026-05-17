"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { ShoppingBag, Menu } from "lucide-react";
import { cn } from "@/lib/utils";
import { useCart, cartTotals, resolveLines } from "@/lib/cart";

type NavLink = { label: string; href: string };

const DEFAULT_LINKS: NavLink[] = [
  { label: "Shop", href: "/#shop" },
  { label: "Products", href: "/#products" },
  { label: "The Source", href: "/#story" },
  { label: "Journal", href: "/#journal" },
];

const PRODUCT_LINKS: NavLink[] = [
  { label: "The Leaf", href: "#story" },
  { label: "Benefits", href: "#benefits" },
  { label: "Composition", href: "#composition" },
  { label: "Ritual", href: "#ritual" },
  { label: "Journal", href: "#journal" },
];

export function Navbar({ context = "brand" }: { context?: "brand" | "product" }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const lines = useCart((s) => s.lines);
  const openCart = useCart((s) => s.open);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = context === "product" ? PRODUCT_LINKS : DEFAULT_LINKS;
  const { itemCount } = cartTotals(resolveLines(lines));

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-40 transition-all duration-500",
        scrolled
          ? "bg-cream-50/85 backdrop-blur-xl border-b border-forest-700/10"
          : "bg-transparent"
      )}
    >
      <div className="container mx-auto flex h-20 items-center justify-between">
        <Link href="/" className="flex items-baseline gap-2 group">
          <span className="font-display text-2xl font-semibold text-forest-700 tracking-tight">
            HRP
          </span>
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-forest-600/60">
            Botanicals
          </span>
        </Link>

        <nav className="hidden lg:flex items-center gap-10">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm text-forest-700 link-underline tracking-wide"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <button
            onClick={openCart}
            className="relative inline-flex items-center gap-2 h-10 px-4 text-sm font-medium text-forest-700 border border-forest-700/20 hover:border-forest-700 transition-colors"
            aria-label={`Open cart (${itemCount} items)`}
          >
            <ShoppingBag className="w-4 h-4" />
            <span className="hidden sm:inline">Cart</span>
            {itemCount > 0 && (
              <span className="absolute -top-2 -right-2 min-w-[20px] h-5 px-1 bg-gold text-cream-50 rounded-full text-[10px] font-mono flex items-center justify-center">
                {itemCount}
              </span>
            )}
          </button>
          <button
            className="lg:hidden p-2 -mr-2 text-forest-700"
            onClick={() => setOpen((v) => !v)}
            aria-label="menu"
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </div>

      {open && (
        <div className="lg:hidden bg-cream-50 border-t border-forest-700/10">
          <nav className="container mx-auto py-6 flex flex-col gap-4">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="text-base text-forest-700 py-2 border-b border-forest-700/10"
              >
                {link.label}
              </Link>
            ))}
            <Button
              variant="default"
              className="mt-2"
              onClick={() => {
                setOpen(false);
                openCart();
              }}
            >
              <ShoppingBag className="w-4 h-4" />
              View Cart ({itemCount})
            </Button>
          </nav>
        </div>
      )}
    </header>
  );
}

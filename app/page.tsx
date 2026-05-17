import { Navbar } from "@/components/sections/navbar";
import { Footer } from "@/components/sections/footer";
import { CartSheet } from "@/components/cart-sheet";
import { BrandHero } from "@/components/sections/brand-hero";
import { Marquee } from "@/components/sections/marquee";
import { ProductCollection } from "@/components/sections/product-collection";
import { BrandStory } from "@/components/sections/brand-story";
import { Reviews } from "@/components/sections/reviews";
import { Faq } from "@/components/sections/faq";
import { MORINGA } from "@/lib/products";

const BRAND_MARQUEE = [
  "Single-Estate Botanicals",
  "Shade-Dried · Cold-Milled",
  "72-Hour Bottle",
  "Lab-Verified Potency",
  "Sealed Amber Glass",
  "Shipping Globally",
];

export default function HomePage() {
  return (
    <main className="overflow-x-hidden">
      <Navbar />
      <CartSheet />
      <BrandHero />
      <Marquee items={BRAND_MARQUEE} />
      <ProductCollection />
      <BrandStory />
      <Reviews product={MORINGA} />
      <Faq product={MORINGA} />
      <Footer />
    </main>
  );
}

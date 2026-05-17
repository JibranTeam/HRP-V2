import { Hero } from "@/components/sections/hero";
import { Marquee } from "@/components/sections/marquee";
import { Story } from "@/components/sections/story";
import { Benefits } from "@/components/sections/benefits";
import { Composition } from "@/components/sections/composition";
import { Ritual } from "@/components/sections/ritual";
import { Reviews } from "@/components/sections/reviews";
import { Faq } from "@/components/sections/faq";
import { Cta } from "@/components/sections/cta";
import type { Product } from "@/lib/products";

export function ProductLanding({ product }: { product: Product }) {
  return (
    <>
      <Hero product={product} />
      <Marquee items={product.marqueeWords} />
      <Story product={product} />
      <Benefits product={product} />
      <Composition product={product} />
      <Ritual product={product} />
      <Reviews product={product} />
      <Faq product={product} />
      <Cta product={product} />
    </>
  );
}

import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Navbar } from "@/components/sections/navbar";
import { Footer } from "@/components/sections/footer";
import { CartSheet } from "@/components/cart-sheet";
import { ProductLanding } from "@/components/product-landing";
import { PRODUCTS, getProduct, formatPrice } from "@/lib/products";

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const product = getProduct(params.slug);
  if (!product) return { title: "Not found" };
  return {
    title: `${product.name} — ${product.tagline} | HRP`,
    description: product.shortDescription,
    openGraph: {
      title: product.name,
      description: product.shortDescription,
      images: product.ogImage ? [{ url: product.ogImage }] : undefined,
      type: "website",
    },
  };
}

export default function ProductPage({ params }: { params: { slug: string } }) {
  const product = getProduct(params.slug);
  if (!product) notFound();

  const cheapest = product.pricing[0];
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.shortDescription,
    brand: { "@type": "Brand", name: "HRP Botanicals" },
    image: product.image,
    offers: {
      "@type": "AggregateOffer",
      priceCurrency: "USD",
      lowPrice: (cheapest.priceCents / 100).toFixed(2),
      highPrice: (
        product.pricing[product.pricing.length - 1].priceCents / 100
      ).toFixed(2),
      offerCount: product.pricing.length,
      availability:
        product.status === "available"
          ? "https://schema.org/InStock"
          : "https://schema.org/PreOrder",
    },
    ...(product.reviewStats.count > 0 && {
      aggregateRating: {
        "@type": "AggregateRating",
        ratingValue: product.reviewStats.rating,
        reviewCount: product.reviewStats.count,
      },
    }),
  };

  return (
    <main className="overflow-x-hidden">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Navbar context="product" />
      <CartSheet />
      <ProductLanding product={product} />
      <Footer />
    </main>
  );
}

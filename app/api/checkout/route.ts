import { NextResponse } from "next/server";
import Stripe from "stripe";
import { z } from "zod";
import { PRODUCTS } from "@/lib/products";

const BodySchema = z.object({
  lines: z
    .array(
      z.object({
        productSlug: z.string(),
        pricingId: z.string(),
        qty: z.number().int().positive().max(99),
      })
    )
    .min(1),
});

export async function POST(req: Request) {
  const parsed = BodySchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  const resolved = parsed.data.lines.map((line) => {
    const product = PRODUCTS.find((p) => p.slug === line.productSlug);
    const pricing = product?.pricing.find((t) => t.id === line.pricingId);
    if (!product || !pricing || product.status !== "available") return null;
    return { line, product, pricing };
  });

  if (resolved.some((r) => r === null)) {
    return NextResponse.json(
      { error: "Cart contains an unavailable item" },
      { status: 400 }
    );
  }

  const stripeKey = process.env.STRIPE_SECRET_KEY;
  if (!stripeKey) {
    return NextResponse.json(
      {
        error: "stripe_not_configured",
        message:
          "Set STRIPE_SECRET_KEY in your environment to enable checkout. Cart was validated successfully.",
      },
      { status: 503 }
    );
  }

  const stripe = new Stripe(stripeKey);
  const origin =
    req.headers.get("origin") ?? process.env.NEXT_PUBLIC_SITE_URL ?? "";

  const session = await stripe.checkout.sessions.create({
    mode: "payment",
    payment_method_types: ["card"],
    line_items: resolved.map((r) => ({
      quantity: r!.line.qty,
      price_data: {
        currency: "usd",
        unit_amount: r!.pricing.priceCents,
        product_data: {
          name: `${r!.product.name} — ${r!.pricing.name}`,
          description: r!.pricing.sub,
          images: [`${origin}${r!.product.image}`],
        },
      },
    })),
    success_url: `${origin}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${origin}/`,
    shipping_address_collection: {
      allowed_countries: ["US", "CA", "GB", "AU", "DE", "FR", "NL", "AE", "SG", "PK", "IN"],
    },
  });

  return NextResponse.json({ url: session.url });
}

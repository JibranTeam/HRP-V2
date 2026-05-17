# HRP Botanicals — Landing & Storefront

Production-grade marketing storefront for **HRP Botanicals**: Meganutrit Moringa Oleifera (live), Tulsi (coming soon), and Ashwagandha (coming soon). Designed to scale from a single-product landing into a full multi-product apothecary.

> Stack: **Next.js 14 (App Router) · TypeScript · Tailwind CSS · shadcn/ui primitives · Zustand · Stripe · Framer Motion**

---

## What's in here

| | |
|---|---|
| `/` | Brand home — HRP identity, marquee, the three-product collection, the Practice, social proof, FAQ |
| `/products/[slug]` | Per-product editorial landing — hero, story, six promises, composition table, ritual, reviews, FAQ, pricing |
| `/api/checkout` | Stripe Checkout session creation. Validates cart against the product registry. |
| `/checkout/success` | Post-payment confirmation. Auto-clears the cart. |

Add a new product? Edit `lib/products.ts`. Routing, metadata, JSON-LD, and the collection grid all pick it up automatically.

---

## Aesthetic Direction

Editorial / botanical-apothecary — think Saie, Necessaire, Apothékary. A deliberate break from the loud-green supplement category.

- **Type pairing**: Fraunces (display, optical sizing) + Inter Tight (sans body) + JetBrains Mono (mono labels)
- **Palette**: Cream `#FBF8F1`, deep Forest `#1F4220`, accent Gold `#B68A3E`
- **Layout**: Asymmetric grids, vertical micro-labels, chaptered six-section product pages, generous negative space
- **Motion**: Restrained — staggered scroll reveals, infinite marquee, floating leaf SVGs, accordion FAQ, animated cart sheet

---

## Quick start

```bash
npm install
cp .env.example .env.local      # add your Stripe key
npm run dev                     # http://localhost:3000

npm run build && npm start      # production
```

Node 18.17+ required.

---

## Project structure

```
hrp-v1/
├── app/
│   ├── layout.tsx                 # fonts, brand metadata
│   ├── page.tsx                   # brand home (collection)
│   ├── globals.css                # palette tokens, grain overlay
│   ├── api/checkout/route.ts      # Stripe checkout session API
│   ├── checkout/success/page.tsx  # post-payment confirmation
│   └── products/[slug]/page.tsx   # per-product landing, SSG
├── components/
│   ├── product-landing.tsx        # composes a product page from sections
│   ├── cart-sheet.tsx             # cart slide-over (Zustand + Stripe)
│   ├── clear-cart-on-mount.tsx
│   ├── ui/                        # shadcn primitives
│   │   ├── accordion.tsx
│   │   ├── badge.tsx
│   │   ├── button.tsx
│   │   └── dialog.tsx             # used by the cart sheet
│   └── sections/                  # one file per landing section
│       ├── navbar.tsx             # brand + product-mode nav, cart trigger
│       ├── footer.tsx
│       ├── marquee.tsx            # accepts items[]
│       ├── brand-hero.tsx         # home-only
│       ├── product-collection.tsx # home-only — all PRODUCTS as cards
│       ├── brand-story.tsx        # home-only — the Practice
│       ├── hero.tsx               # product
│       ├── story.tsx              # product
│       ├── benefits.tsx           # product
│       ├── composition.tsx        # product
│       ├── ritual.tsx             # product
│       ├── reviews.tsx            # product
│       ├── faq.tsx                # product
│       └── cta.tsx                # product pricing + add-to-cart
├── lib/
│   ├── products.ts                # Product type + MORINGA, TULSI, ASHWAGANDHA
│   ├── icons.ts                   # IconKey → LucideIcon registry (RSC-safe)
│   ├── cart.ts                    # Zustand store, persisted to localStorage
│   └── utils.ts                   # cn() helper
├── public/images/
│   ├── bottle.png                 # transparent product bottle (used everywhere)
│   ├── marketing-creative.jpg     # full poster — used for OG / social
│   └── moringa-product.png        # original source asset
├── tailwind.config.ts
└── components.json                # shadcn CLI config
```

---

## Architecture decisions

**Product registry as the only source of truth.** `lib/products.ts` defines a `Product` type containing every piece of copy, imagery, pricing, and metadata for a single SKU. Each section component takes `{ product }: { product: Product }` and renders. Add a product → add an entry → it shows up in the collection, gets a static route, and is checkout-able.

**RSC-safe icons.** Icons are referenced by string key (`"zap"`, `"shield"`...) in the product data and resolved to `LucideIcon` components inside client components. This keeps the data layer fully serializable across the server/client boundary.

**Zustand for cart, server everything else.** The cart sheet, persistence, and UI state live in `lib/cart.ts`. Persisted to localStorage. Every other piece of state is server-rendered.

**Stripe Checkout, gracefully optional.** `/api/checkout` validates the cart against the registry (rejects unknown SKUs and coming-soon products). If `STRIPE_SECRET_KEY` is absent it returns `503 stripe_not_configured` with a helpful message — the cart sheet surfaces it as inline copy rather than a crash.

**SEO ready.** Per-product `generateMetadata`, JSON-LD `Product` + `AggregateOffer` (and `AggregateRating` when reviews exist), `generateStaticParams` SSG, brand-level OG image. Add a sitemap when you have a real domain.

---

## Adding product 2 and 3

Both placeholders (Tulsi, Ashwagandha) ship with full editorial copy so the site looks complete. To launch one:

1. Edit `lib/products.ts` — flip `status: "coming-soon"` → `"available"`
2. Swap `image: "/images/bottle.png"` for the real product photo (transparent PNG)
3. Replace the `pricing[*].cta` strings from "Join Waitlist" → real CTAs
4. Fill in real `reviews` and `reviewStats` once you have them

The collection card, product page, checkout, and metadata pick it up.

---

## Scaling further

1. **CMS** — Lift `lib/products.ts` into Sanity / Payload / Contentful. Section components don't change; just swap the data source.
2. **i18n** — Add `next-intl`; the registry copy is already cleanly separated from presentation.
3. **Analytics** — Drop Vercel Analytics or PostHog; the cart `add` action and CTA buttons are natural event names.
4. **Sitemap + robots** — Add `app/sitemap.ts` and `app/robots.ts` once you have a production URL.
5. **A/B tests** — Each section is isolated; hero variants can be swapped via feature flag.

---

## Notes

- All product copy is editorial; replace with regulatory-compliant claims before launch in your target jurisdiction.
- FDA disclaimer is present in the footer.
- The marketing creative (`marketing-creative.jpg`) is preserved as a packaging/OG asset; the site uses the extracted transparent bottle so headlines and badges can be rebuilt in HTML.

Built with care, by Claude for HRP.

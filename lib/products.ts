import type { IconKey } from "./icons";

export type Pricing = {
  id: string;
  name: string;
  desc: string;
  priceCents: number;
  sub: string;
  save: string | null;
  featured: boolean;
  cta: string;
  qty: number;
};

export type Benefit = {
  n: string;
  icon: IconKey;
  title: string;
  body: string;
};

export type Nutrient = {
  name: string;
  value: string;
  category: "Vitamin" | "Mineral" | "Macro" | "Phyto";
};

export type RitualStep = { n: string; title: string; body: string };

export type Review = {
  rating: number;
  quote: string;
  name: string;
  location: string;
  badge: string;
};

export type FaqItem = { q: string; a: string };

export type Product = {
  slug: string;
  status: "available" | "coming-soon";
  name: string;
  tagline: string;
  scientific: string;
  shortDescription: string;
  image: string;
  ogImage?: string;
  marqueeWords: string[];
  hero: {
    eyebrow: string;
    headlineTop: string;
    headlineMid: string;
    headlineBottom: string;
    body: string;
    perCapsule: string;
    bottleNote: string;
  };
  story: {
    sectionTitle: string;
    leadParagraph: string;
    body: string[];
    pullQuote: { quote: string; cite: string };
  };
  benefits: Benefit[];
  composition: {
    intro: string;
    nutrients: Nutrient[];
    sourceNote: string;
  };
  ritual: RitualStep[];
  reviews: Review[];
  reviewStats: { rating: number; count: number };
  faq: FaqItem[];
  pricing: Pricing[];
};

const SHARED_FAQ: FaqItem[] = [
  {
    q: "Do you ship internationally?",
    a: "Yes, we ship globally with tracked delivery to over 60 countries. Standard shipping is 5–9 business days; express options are available at checkout. We cover customs documentation; any import duties (where applicable) are the recipient's responsibility.",
  },
  {
    q: "What's your refund policy?",
    a: "We offer a 60-day full refund — no questions asked, even on opened bottles. If the formula doesn't earn its place in your daily ritual, email us and we'll refund the order. The leaf works or you don't pay.",
  },
];

export const MORINGA: Product = {
  slug: "moringa",
  status: "available",
  name: "Meganutrit Moringa Oleifera",
  tagline: "The Complete Green Superfood",
  scientific: "Moringa Oleifera · Lam.",
  shortDescription:
    "Sun-shade-dried Moringa leaf, harvested at peak chlorophyll, milled cool, encapsulated within seventy-two hours.",
  image: "/images/bottle.png",
  ogImage: "/images/marketing-creative.jpg",
  marqueeWords: [
    "90+ Nutrients",
    "All Day Energy",
    "Rich in Antioxidants",
    "Anti-Inflammatory",
    "Anti-Aging",
    "Weight Management",
    "Cold-Milled",
    "Shade-Dried",
    "Single Origin",
  ],
  hero: {
    eyebrow: "― The Complete Green Superfood",
    headlineTop: "Ninety",
    headlineMid: "nutrients,",
    headlineBottom: "one leaf.",
    body: "Meganutrit is sun-shade-dried Moringa Oleifera, harvested at peak chlorophyll, milled cool, and capsuled within hours. No fillers. No oxidation. Just the whole, intelligent leaf.",
    perCapsule: "500 mg pure leaf powder",
    bottleNote: "60 capsules ≈ one month",
  },
  story: {
    sectionTitle: "The leaf, honestly.",
    leadParagraph:
      "For three thousand years, in the foothills of the Himalayas, Moringa was called the tree of life — because every part of it kept people alive.",
    body: [
      "Meganutrit returns to the source. We grow Moringa oleifera on a single estate, hand-pick the youngest leaves at dawn, and dry them in shade — never heat — so the chlorophyll stays emerald-bright and the enzymes survive.",
      "Then we mill cold, encapsulate in plant cellulose, and seal in amber glass. From leaf to bottle: under seventy-two hours. The difference is something you can taste, see, and feel by the second week.",
    ],
    pullQuote: {
      quote:
        "Gram for gram, more iron than spinach, more vitamin C than oranges, more calcium than milk.",
      cite: "― African Journal of Food Science, vol. 13",
    },
  },
  benefits: [
    { n: "01", icon: "zap", title: "All-Day Natural Energy", body: "No caffeine spike. No 3 p.m. crash. Just steady B-vitamins, iron, and adaptogenic plant compounds that feed mitochondria the slow way." },
    { n: "02", icon: "shield", title: "Rich in Antioxidants", body: "46 unique antioxidants — including quercetin, chlorogenic acid, and zeatin — that neutralize free radicals on a molecular level." },
    { n: "03", icon: "brain", title: "Mood & Anti-Depressant", body: "Moringa is a natural source of tryptophan and magnesium, both linked to serotonin synthesis and a calmer baseline state." },
    { n: "04", icon: "sparkles", title: "Anti-Aging", body: "Polyphenols protect collagen. Vitamin A and E preserve skin elasticity. The visible payoff: clarity, plumpness, slower lines." },
    { n: "05", icon: "flame", title: "Anti-Inflammatory", body: "Isothiocyanates downshift the body's inflammation response — kinder joints, cleaner gut, less of the silent damage." },
    { n: "06", icon: "activity", title: "Weight Management", body: "Stabilizes blood sugar, curbs cravings, supports lean metabolism. A long game — not a diet pill." },
  ],
  composition: {
    intro:
      "Each 500 mg capsule of Meganutrit holds the same dense profile human cultures have relied on for millennia. Below — a partial accounting.",
    nutrients: [
      { name: "Vitamin A", value: "7× carrots", category: "Vitamin" },
      { name: "Vitamin C", value: "7× oranges", category: "Vitamin" },
      { name: "Calcium", value: "4× milk", category: "Mineral" },
      { name: "Potassium", value: "3× bananas", category: "Mineral" },
      { name: "Iron", value: "3× spinach", category: "Mineral" },
      { name: "Protein", value: "2× yogurt", category: "Macro" },
      { name: "Magnesium", value: "—", category: "Mineral" },
      { name: "Zinc", value: "—", category: "Mineral" },
      { name: "Vitamin E", value: "—", category: "Vitamin" },
      { name: "B-Complex", value: "B1·B2·B3·B6", category: "Vitamin" },
      { name: "Amino Acids", value: "All 9 essential", category: "Macro" },
      { name: "Antioxidants", value: "46 distinct", category: "Phyto" },
    ],
    sourceNote:
      "※ Comparison values are approximate, dry leaf basis. Sources: Fuglie, L. J. (2001); USDA Food Data Central.",
  },
  ritual: [
    { n: "I", title: "Morning", body: "Two capsules with a glass of room-temperature water. Before the first coffee. Before anything." },
    { n: "II", title: "Patience", body: "Day 7 — fewer cravings. Day 14 — steadier energy. Day 21 — visible skin clarity. Day 30 — settled mood. Repeat." },
    { n: "III", title: "Continuation", body: "Moringa is cumulative. The leaf rewards consistency. Stay with it for ninety days and notice everything." },
  ],
  reviews: [
    { rating: 5, quote: "I've tried six moringa brands across two continents. This is the only one where the powder still smells alive — grassy, sweet. You can tell the difference instantly.", name: "Amelia R.", location: "Lisbon, PT", badge: "Verified · 4 months in" },
    { rating: 5, quote: "Energy without anxiety. My migraines are noticeably less frequent. My nails grew an inch. I genuinely don't know which of those is the headline.", name: "Daniyal K.", location: "Karachi, PK", badge: "Verified · 7 months in" },
    { rating: 5, quote: "Started for postpartum recovery, stayed for the skin. My acupuncturist asked what changed — that's the kind of review I never expected to write.", name: "Mei-Lin H.", location: "Singapore", badge: "Verified · 11 months in" },
  ],
  reviewStats: { rating: 4.9, count: 2841 },
  faq: [
    { q: "How quickly will I feel a difference?", a: "Most customers report noticeably steadier energy within the first 7–10 days. Skin and mood benefits typically settle in by week 3–4. Moringa rewards consistency; we recommend a 90-day commitment for the full picture." },
    { q: "Is Meganutrit safe to take daily?", a: "Yes. Moringa oleifera has been consumed safely for thousands of years and is considered an everyday food in many cultures. The recommended daily intake is 2 capsules (1,000 mg). If you are pregnant, nursing, or on prescription medication — particularly thyroid or diabetes medication — consult your physician first." },
    ...SHARED_FAQ,
    { q: "Why capsules and not powder?", a: "Three reasons: dosing precision (each capsule is exactly 500 mg), oxidation control (sealed plant-cellulose capsules preserve potency for 24 months), and the obvious one — moringa powder is famously bitter. Capsules respect your mornings." },
    { q: "How is this different from cheaper moringa?", a: "Two things: source and process. We grow on a single estate (no blended commodity powder), harvest only the youngest leaves at dawn, and shade-dry instead of heat-drying — the standard industry shortcut that destroys 40–60% of bioavailable nutrients. The price reflects the practice." },
  ],
  pricing: [
    { id: "moringa-1", name: "One Bottle", desc: "Try it once.", priceCents: 3400, sub: "60 capsules · 30 days", save: null, featured: false, cta: "Order Once", qty: 1 },
    { id: "moringa-3", name: "Three Bottles", desc: "The 90-day commitment.", priceCents: 8700, sub: "$29 each · save $15", save: "Save 15%", featured: true, cta: "Begin the Ritual", qty: 3 },
    { id: "moringa-6", name: "Six Bottles", desc: "Half a year of leaf.", priceCents: 15900, sub: "$26.50 each · save $45", save: "Save 22%", featured: false, cta: "Commit Long-Form", qty: 6 },
  ],
};

// Placeholder products — fill in real copy/imagery when ready.
export const TULSI: Product = {
  slug: "tulsi",
  status: "coming-soon",
  name: "Meganutrit Tulsi",
  tagline: "The Sacred Adaptogen",
  scientific: "Ocimum Sanctum · L.",
  shortDescription:
    "Holy basil, fresh-leaf extracted — the Ayurvedic adaptogen for stress, clarity, and resilient immunity.",
  image: "/images/bottle.png",
  marqueeWords: [
    "Adaptogenic",
    "Stress Resilience",
    "Cortisol Balance",
    "Immune Support",
    "Mental Clarity",
    "Single Origin",
  ],
  hero: {
    eyebrow: "― The Sacred Adaptogen",
    headlineTop: "Calm",
    headlineMid: "under",
    headlineBottom: "pressure.",
    body: "Holy basil — Tulsi — has been India's everyday adaptogen for three millennia. Meganutrit Tulsi captures the whole-leaf extract at peak eugenol potency.",
    perCapsule: "500 mg whole-leaf extract",
    bottleNote: "60 capsules ≈ one month",
  },
  story: {
    sectionTitle: "The basil, sacredly.",
    leadParagraph:
      "In every Indian courtyard, a Tulsi plant stands sentinel — believed to purify the air, the body, and the mind.",
    body: [
      "We harvest three Tulsi varieties — Rama, Krishna, and Vana — together, the traditional adaptogenic blend. Sun-shade-dried within hours of cutting, then cold-extracted to preserve eugenol, rosmarinic acid, and ursolic acid intact.",
      "Encapsulated in plant cellulose. Sealed in amber glass. From leaf to bottle in under seventy-two hours.",
    ],
    pullQuote: {
      quote: "An Ayurvedic Rasayana — a rejuvenator that promotes longevity by balancing the doshas.",
      cite: "― Charaka Samhita, ch. VI",
    },
  },
  benefits: [
    { n: "01", icon: "wind", title: "Stress & Cortisol", body: "Adaptogenic compounds modulate the HPA axis — your body's stress response settles toward equilibrium." },
    { n: "02", icon: "brain", title: "Mental Clarity", body: "Eugenol and rosmarinic acid support clean cognition, focused attention, and steadier mood." },
    { n: "03", icon: "shield", title: "Immune Resilience", body: "Phytochemicals fortify the immune response without overstimulation — fewer minor illnesses, faster recovery." },
    { n: "04", icon: "heart", title: "Cardiovascular Support", body: "Helps maintain healthy cholesterol, blood pressure, and circulation through anti-inflammatory pathways." },
    { n: "05", icon: "flame", title: "Anti-Inflammatory", body: "Whole-plant terpenes downshift systemic inflammation — joints, gut, vessels." },
    { n: "06", icon: "moon", title: "Restorative Sleep", body: "Lower nighttime cortisol means deeper, less interrupted sleep — without sedation." },
  ],
  composition: {
    intro: "Each capsule holds a 10:1 whole-leaf extract — the traditional Tulsi profile, concentrated.",
    nutrients: [
      { name: "Eugenol", value: "Key terpene", category: "Phyto" },
      { name: "Rosmarinic Acid", value: "Polyphenol", category: "Phyto" },
      { name: "Ursolic Acid", value: "Triterpene", category: "Phyto" },
      { name: "Vitamin K", value: "—", category: "Vitamin" },
      { name: "Vitamin A", value: "—", category: "Vitamin" },
      { name: "Iron", value: "—", category: "Mineral" },
      { name: "Calcium", value: "—", category: "Mineral" },
      { name: "Zinc", value: "—", category: "Mineral" },
    ],
    sourceNote: "※ Phytochemical values based on standardized 10:1 whole-leaf extract. Independent third-party verified.",
  },
  ritual: [
    { n: "I", title: "Evening", body: "Two capsules with dinner — Tulsi works best as your day winds down." },
    { n: "II", title: "Notice", body: "Day 7 — calmer baseline. Day 21 — steadier focus. Day 45 — deeper sleep. Day 90 — recomposed." },
    { n: "III", title: "Continuation", body: "Adaptogens compound. Sustained use is where the deep benefit lives." },
  ],
  reviews: [],
  reviewStats: { rating: 0, count: 0 },
  faq: [
    { q: "When will Tulsi be available?", a: "Tulsi launches in Q3. Join the waiting list above and we'll notify you the day shipping opens." },
    ...SHARED_FAQ,
  ],
  pricing: [
    { id: "tulsi-1", name: "One Bottle", desc: "Reserve your first.", priceCents: 3200, sub: "60 capsules · 30 days", save: null, featured: false, cta: "Join Waitlist", qty: 1 },
    { id: "tulsi-3", name: "Three Bottles", desc: "The 90-day commitment.", priceCents: 8200, sub: "$27.30 each · save $13", save: "Save 14%", featured: true, cta: "Join Waitlist", qty: 3 },
    { id: "tulsi-6", name: "Six Bottles", desc: "Half a year of calm.", priceCents: 15000, sub: "$25 each · save $42", save: "Save 22%", featured: false, cta: "Join Waitlist", qty: 6 },
  ],
};

export const ASHWAGANDHA: Product = {
  slug: "ashwagandha",
  status: "coming-soon",
  name: "Meganutrit Ashwagandha",
  tagline: "The Root of Resilience",
  scientific: "Withania Somnifera · Dunal",
  shortDescription:
    "KSM-66 grade Ashwagandha root extract — the adaptogen for sustained strength, sleep, and stress recovery.",
  image: "/images/bottle.png",
  marqueeWords: [
    "Strength & Recovery",
    "Sleep Quality",
    "Cortisol Reduction",
    "Testosterone Support",
    "Muscle Mass",
    "Calm Focus",
  ],
  hero: {
    eyebrow: "― The Root of Resilience",
    headlineTop: "Strength",
    headlineMid: "that",
    headlineBottom: "endures.",
    body: "Ashwagandha root — the most studied adaptogen of the last decade. Meganutrit uses full-spectrum KSM-66 grade root extract, standardized to 5% withanolides.",
    perCapsule: "600 mg KSM-66 root extract",
    bottleNote: "60 capsules ≈ one month",
  },
  story: {
    sectionTitle: "The root, grounded.",
    leadParagraph:
      "Sanskrit named it Ashwagandha — the smell of a horse — because the root was said to give the strength of one to whoever took it.",
    body: [
      "We source only KSM-66 grade root: hand-harvested, cold-water extracted, never alcohol-stripped. The withanolides stay full-spectrum, the way Ayurveda intended.",
      "Encapsulated in plant cellulose. Sealed amber glass. The bottle that goes on your nightstand and stays there.",
    ],
    pullQuote: {
      quote: "Ashwagandha significantly reduces cortisol and improves stress resilience markers across the board.",
      cite: "― Indian Journal of Psychological Medicine, 2019",
    },
  },
  benefits: [
    { n: "01", icon: "moon", title: "Deeper Sleep", body: "Triethylene glycol — the active sleep compound in Ashwagandha root — restores natural sleep architecture without sedation." },
    { n: "02", icon: "activity", title: "Strength & Muscle", body: "Clinically shown to increase muscle mass and recovery rate in resistance-trained adults." },
    { n: "03", icon: "wind", title: "Stress Recovery", body: "Withanolides modulate cortisol — lower morning peaks, calmer afternoons, fewer 3 a.m. wake-ups." },
    { n: "04", icon: "heart", title: "Hormonal Balance", body: "Supports healthy testosterone in men and thyroid balance in both sexes — slowly, sustainably." },
    { n: "05", icon: "sun", title: "Energy & Stamina", body: "Mitochondrial support pathways — not a stimulant, a foundation." },
    { n: "06", icon: "brain", title: "Cognitive Edge", body: "Neuroprotective compounds support memory, learning, and reaction time under stress." },
  ],
  composition: {
    intro: "Each 600 mg capsule of KSM-66 grade root extract is standardized to 5% withanolides — the highest pharmacologically validated dose.",
    nutrients: [
      { name: "Withanolides", value: "5% standardized", category: "Phyto" },
      { name: "Withaferin A", value: "Active", category: "Phyto" },
      { name: "Sitoindosides", value: "Present", category: "Phyto" },
      { name: "Iron", value: "—", category: "Mineral" },
      { name: "Potassium", value: "—", category: "Mineral" },
      { name: "Amino Acids", value: "Tryptophan, GABA", category: "Macro" },
    ],
    sourceNote: "※ KSM-66® is a registered trademark of Ixoreal Biomed. Standardization verified by HPLC every batch.",
  },
  ritual: [
    { n: "I", title: "Night", body: "One capsule with dinner, one before bed. Ashwagandha's deepest work is nocturnal." },
    { n: "II", title: "Notice", body: "Week 1 — better sleep. Week 4 — better recovery. Week 8 — measurably stronger. Week 12 — recomposed." },
    { n: "III", title: "Cycle", body: "Run eight weeks on, two off. The body benefits most from rhythmic adaptogen exposure." },
  ],
  reviews: [],
  reviewStats: { rating: 0, count: 0 },
  faq: [
    { q: "When will Ashwagandha be available?", a: "Ashwagandha launches in Q4. Reserve below and we'll notify you when shipping opens." },
    ...SHARED_FAQ,
  ],
  pricing: [
    { id: "ashwa-1", name: "One Bottle", desc: "Reserve your first.", priceCents: 3800, sub: "60 capsules · 30 days", save: null, featured: false, cta: "Join Waitlist", qty: 1 },
    { id: "ashwa-3", name: "Three Bottles", desc: "The 90-day commitment.", priceCents: 9800, sub: "$32.60 each · save $16", save: "Save 14%", featured: true, cta: "Join Waitlist", qty: 3 },
    { id: "ashwa-6", name: "Six Bottles", desc: "Half a year of root.", priceCents: 17800, sub: "$29.60 each · save $50", save: "Save 22%", featured: false, cta: "Join Waitlist", qty: 6 },
  ],
};

export const PRODUCTS: Product[] = [MORINGA, TULSI, ASHWAGANDHA];

export function getProduct(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}

export function formatPrice(cents: number, currency = "USD"): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
    minimumFractionDigits: cents % 100 === 0 ? 0 : 2,
  }).format(cents / 100);
}

import type { Metadata } from "next";
import { Fraunces, Inter_Tight, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
  axes: ["opsz", "SOFT", "WONK"],
});

const interTight = Inter_Tight({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const jetBrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"
  ),
  title: "HRP Botanicals — A Small Apothecary of Intelligent Leaves",
  description:
    "Single-estate Moringa, Tulsi, and Ashwagandha. Shade-dried, cold-milled, encapsulated within 72 hours. Shipped globally.",
  keywords: [
    "HRP",
    "Meganutrit",
    "moringa oleifera",
    "tulsi",
    "ashwagandha",
    "single-origin botanicals",
    "premium supplements",
  ],
  openGraph: {
    title: "HRP Botanicals",
    description:
      "A small apothecary of single-estate botanicals. Three formulas, one rigorous standard.",
    type: "website",
    images: [{ url: "/images/marketing-creative.jpg" }],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${interTight.variable} ${jetBrains.variable}`}
    >
      <body className="min-h-screen bg-cream-50 text-forest-800">
        {children}
      </body>
    </html>
  );
}

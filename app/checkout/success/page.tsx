import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ClearCartOnMount } from "@/components/clear-cart-on-mount";

export const metadata = {
  title: "Order Confirmed — Meganutrit",
};

export default function CheckoutSuccessPage() {
  return (
    <main className="min-h-screen bg-cream-50 grain-overlay flex items-center justify-center px-6 py-32">
      <ClearCartOnMount />
      <div className="max-w-xl text-center">
        <p className="font-mono text-[11px] tracking-[0.3em] uppercase text-forest-600/70 mb-6">
          ― Order confirmed
        </p>
        <h1 className="font-display text-5xl md:text-6xl text-forest-700 leading-[0.95] tracking-[-0.02em] mb-6">
          Thank you. <em className="italic font-light">The leaf is on its way.</em>
        </h1>
        <p className="text-forest-700/75 leading-relaxed mb-10">
          A confirmation has been sent to your inbox. Most orders ship within
          24 hours from our atelier in Rawalpindi. You'll receive tracking
          shortly after.
        </p>
        <Button asChild size="lg">
          <Link href="/">Back to the home page</Link>
        </Button>
      </div>
    </main>
  );
}

import type { Metadata } from "next";
import { Suspense } from "react";
import { CartPageClient } from "@/components/CartPageClient";

export const metadata: Metadata = {
  title: "Cart — Bicol Online Directory & Marketplace",
  description: "Review and place orders per store in the Bicol Online Directory & Marketplace.",
};

export default function CartPage() {
  return (
    <Suspense fallback={null}>
      <CartPageClient />
    </Suspense>
  );
}

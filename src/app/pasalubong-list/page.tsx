import type { Metadata } from "next";
import { PasalubongPageClient } from "@/components/PasalubongPageClient";

export const metadata: Metadata = {
  title: "Pasalubong List | Bicol Online Directory & Marketplace",
  description: "Saved Bicol products and stores you plan to buy or visit.",
};

export default function PasalubongListPage() {
  return <PasalubongPageClient />;
}

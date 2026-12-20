import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Suspense } from "react";
import { CartProvider } from "@/context/CartContext";
import { PasalubongProvider } from "@/context/PasalubongContext";
import { RouteProgressBar } from "@/components/RouteProgressBar";
import { DemoWatermark } from "@/components/DemoWatermark";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Bicol Online Directory & Marketplace | Finest Made Products & Artisans",
  description:
    "Explore the official showcase of Region V’s signature delicacies, fiery siling labuyo condiments, handwoven abaca, fine gold, and heritage crafts across all six Bicol provinces.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} h-full bg-surface antialiased`}>
      <body className="flex min-h-screen flex-col bg-surface text-slate-900 font-sans antialiased selection:bg-[#FBE6BF] selection:text-shell">
        <CartProvider>
          <PasalubongProvider>
            <Suspense fallback={null}>
              <RouteProgressBar />
            </Suspense>
            {children}
            <DemoWatermark />
          </PasalubongProvider>
        </CartProvider>
      </body>
    </html>
  );
}

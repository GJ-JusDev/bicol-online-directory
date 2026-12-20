import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Suspense } from "react";
import { CartProvider } from "@/context/CartContext";
import { PasalubongProvider } from "@/context/PasalubongContext";
import { RouteProgressBar } from "@/components/RouteProgressBar";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Bicol Online Directory & Marketplace — Finest Made Products & Artisans",
  description:
    "Explore the official showcase of Region V’s signature delicacies, fiery siling labuyo condiments, handwoven abaca, fine gold, and heritage crafts across all six Bicol provinces.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} h-full bg-slate-50 antialiased`}>
      <body className="min-h-dvh flex flex-col bg-slate-50 text-slate-900 font-sans antialiased selection:bg-[#FBE6BF] selection:text-[#022658]">
        <CartProvider>
          <PasalubongProvider>
            <Suspense fallback={null}>
              <RouteProgressBar />
            </Suspense>
            {children}
          </PasalubongProvider>
        </CartProvider>
      </body>
    </html>
  );
}

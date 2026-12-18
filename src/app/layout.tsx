import type { Metadata } from "next";
import { Inter } from "next/font/google";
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
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-dvh flex flex-col text-slate-900 font-sans antialiased selection:bg-[#FBE6BF] selection:text-[#022658]">
        {/* Fixed Mayon Volcano Landscape Backdrop */}
        <div
          aria-hidden="true"
          className="fixed inset-0 -z-20 bg-cover bg-top bg-no-repeat"
          style={{ backgroundImage: "url('/images/mayon-bg.jpg')" }}
        />
        {/* Subtle Readability Layer */}
        <div
          aria-hidden="true"
          className="fixed inset-0 -z-10 bg-gradient-to-b from-[#022658]/15 via-transparent to-[#022658]/25 pointer-events-none"
        />
        {children}
      </body>
    </html>
  );
}

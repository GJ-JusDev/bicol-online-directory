"use client";

import Link from "next/link";
import { BICOL_PROVINCES } from "@/data/products";

interface FooterProps {
  onSelectProvince: (province: string) => void;
}

export function Footer({ onSelectProvince }: FooterProps) {
  return (
    <footer
      id="provinces-section"
      className="bg-[#022658]/95 backdrop-blur-md text-white mt-12 border-t border-white/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pb-8 border-b border-white/15">
          {/* Linear Brand Lockup & Partnership in Footer */}
          <div>
            <div className="flex items-center gap-2.5 mb-3">
              <div className="h-9 w-9 shrink-0 rounded-lg bg-white p-1 flex items-center justify-center">
                <img
                  src="/images/logo.png"
                  alt="Bicol Online Directory Logo"
                  className="h-full w-full object-contain"
                />
              </div>
              <span className="h-5 w-[1.5px] bg-[#F5A800]/75 shrink-0" aria-hidden="true" />
              <span className="text-xs sm:text-sm font-extrabold tracking-tight text-white">
                Bicol Online Directory &amp; <span className="text-[#F5A800]">Marketplace</span>
              </span>
            </div>
            <p className="mt-1 text-xs sm:text-sm text-slate-300 leading-relaxed">
              Celebrating homegrown enterprises, indigenous weavers, cacao farmers, goldsmiths, and culinary artisans across Region V, Philippines.
            </p>

            {/* Official Partnership Company: Nexbikol */}
            <div className="mt-4 rounded-xl bg-white/10 border border-[#F5A800]/35 px-3.5 py-3">
              <span className="block text-[10px] font-bold uppercase tracking-wider text-[#F5A800]">
                Official Partner
              </span>
              <div className="mt-1 flex items-center justify-between gap-2">
                <span className="text-sm font-extrabold tracking-tight text-white">
                  Nex<span className="text-[#F5A800]">bikol</span>
                </span>
                <span className="rounded-full bg-[#EE7600] px-2.5 py-0.5 text-[10px] font-bold text-white">
                  Technology &amp; Growth Partner
                </span>
              </div>
              <p className="mt-1 text-[11px] text-slate-300 leading-snug">
                Powering digital storefronts and local enterprise onboarding across Region V.
              </p>
            </div>
          </div>

          {/* Quick Province Filters */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#F5A800] mb-3">
              Explore by Bicol Province
            </h3>
            <div className="flex flex-wrap gap-2">
              {BICOL_PROVINCES.map((province) => (
                <button
                  key={province}
                  type="button"
                  onClick={() => onSelectProvince(province)}
                  className="rounded-lg bg-white/10 hover:bg-[#EE7600] px-3 py-1.5 text-xs font-semibold text-[#FBE6BF] hover:text-white transition cursor-pointer"
                >
                  {province}
                </button>
              ))}
            </div>
          </div>

          {/* Contact Us */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#F5A800] mb-3">
              Contact Us
            </h3>
            <ul className="space-y-2.5 text-xs sm:text-sm text-slate-200">
              <li className="flex items-start gap-2.5">
                <span className="text-[#F5A800] font-bold shrink-0" aria-hidden="true">✉</span>
                <a
                  href="mailto:hello@bicolmarketplace.ph"
                  className="hover:text-[#F5A800] transition break-all"
                >
                  hello@bicolmarketplace.ph
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="text-[#F5A800] font-bold shrink-0" aria-hidden="true">☎</span>
                <a
                  href="tel:+639170005000"
                  className="hover:text-[#F5A800] transition"
                >
                  +63 917 000 5000
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="text-[#F5A800] font-bold shrink-0" aria-hidden="true">⌖</span>
                <span className="text-slate-300">
                  Legazpi City &amp; Naga City, Region V (Bicol), Philippines
                </span>
              </li>
            </ul>
            <div className="mt-4">
              <Link
                href="/pre-register?role=business"
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#EE7600] hover:bg-[#d96b00] px-3.5 py-2 text-xs font-bold text-white shadow-sm transition"
              >
                <span>Partner or List With Us</span>
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400">
          <span>
            &copy; 2026 Bicol Online Directory &amp; Marketplace — In Partnership with{" "}
            <strong className="text-white font-semibold">Nexbikol</strong>.
          </span>
          <span className="text-[#FBE6BF] font-semibold">Dios Mabalos!</span>
        </div>
      </div>
    </footer>
  );
}

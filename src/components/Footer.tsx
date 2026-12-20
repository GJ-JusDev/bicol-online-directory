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
      className="mt-auto shrink-0 bg-shell text-white border-t border-white/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pb-8 border-b border-white/15">
          {/* Brand Lockup & Partner Note */}
          <div>
            <div className="flex items-center gap-2.5 mb-3">
              <div className="h-9 w-9 shrink-0 rounded-md bg-white p-1 flex items-center justify-center">
                <img
                  src="/images/logo.png"
                  alt="Bicol Online Directory Logo"
                  className="h-full w-full object-contain"
                />
              </div>
              <span className="h-5 w-px bg-white/25 shrink-0" aria-hidden="true" />
              <span className="text-xs sm:text-sm font-bold tracking-tight text-white">
                Bicol Online Directory &amp; <span className="text-[#F5A800]">Marketplace</span>
              </span>
            </div>
            <p className="mt-2 text-xs sm:text-sm text-slate-300 leading-relaxed">
              A directory of local makers, food shops, and businesses across all six provinces in Bicol.
            </p>
            <p className="mt-3 text-xs text-slate-300 leading-relaxed">
              In partnership with <strong className="text-white font-semibold">Nexbikol</strong>.
            </p>
          </div>

          {/* Quick Province Filters */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#F5A800] mb-3">
              Explore by Province
            </h3>
            <div className="flex flex-wrap gap-2">
              {BICOL_PROVINCES.map((province) => (
                <button
                  key={province}
                  type="button"
                  onClick={() => onSelectProvince(province)}
                  className="rounded-md bg-white/10 hover:bg-accent px-3 py-1.5 text-xs font-medium text-slate-100 hover:text-white transition-colors cursor-pointer"
                >
                  {province}
                </button>
              ))}
            </div>
          </div>

          {/* Contact Us */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#F5A800] mb-3">
              Contact Us
            </h3>
            <ul className="space-y-2 text-xs sm:text-sm text-slate-200">
              <li>
                <a
                  href="mailto:hello@bicolmarketplace.ph"
                  className="hover:text-white transition-colors break-all"
                >
                  hello@bicolmarketplace.ph
                </a>
              </li>
              <li>
                <a
                  href="tel:+639170005000"
                  className="hover:text-white transition-colors"
                >
                  +63 917 000 5000
                </a>
              </li>
              <li className="text-slate-300">
                Legazpi City &amp; Naga City, Bicol
              </li>
            </ul>
            <div className="mt-4">
              <Link
                href="/pre-register?role=business"
                className="inline-flex items-center gap-1.5 rounded-md bg-accent hover:bg-accent-hover px-3.5 py-2 text-xs font-semibold text-white transition-colors"
              >
                <span>Partner or List With Us</span>
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400">
          <span>
            &copy; 2026 Bicol Online Directory &amp; Marketplace · In partnership with{" "}
            <strong className="text-white font-semibold">Nexbikol</strong>.
          </span>
          <span className="text-[#FBE6BF] font-medium">Dios Mabalos!</span>
        </div>
      </div>
    </footer>
  );
}

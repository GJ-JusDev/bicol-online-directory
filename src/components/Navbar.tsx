"use client";

import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { usePasalubong } from "@/context/PasalubongContext";

interface NavbarProps {
  mode?: "directory" | "subpage";
  onResetFilters?: () => void;
  onOpenSubmitModal?: () => void;
}

export function Navbar({
  mode = "directory",
  onResetFilters,
  onOpenSubmitModal,
}: NavbarProps) {
  const isDirectory = mode === "directory";
  const showListBusiness = Boolean(isDirectory && onOpenSubmitModal);
  const { totalCount } = useCart();
  const { savedCount } = usePasalubong();

  const brandLockup = (
    <>
      <div className="h-9 w-9 sm:h-10 sm:w-10 shrink-0 rounded-md bg-white p-1 flex items-center justify-center">
        <img
          src="/images/logo.png"
          alt="Bicol Online Directory Logo"
          className="h-full w-full object-contain"
        />
      </div>
      <span className="h-5 w-px bg-white/25 shrink-0" aria-hidden="true" />
      <span className="text-sm sm:text-base font-bold tracking-tight text-white whitespace-nowrap">
        <span className="sm:hidden">Bicol Directory</span>
        <span className="hidden sm:inline">
          Bicol Online Directory &amp; <span className="text-[#F5A800]">Marketplace</span>
        </span>
      </span>
    </>
  );

  return (
    <header className="sticky top-0 z-40 shrink-0 bg-shell border-b border-white/10 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-18 flex items-center justify-between gap-4">
        {/* Brand Lockup */}
        {isDirectory ? (
          <a
            href="#top"
            onClick={onResetFilters}
            className="flex items-center gap-2.5 sm:gap-3 rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F5A800] min-w-0"
            aria-label="Bicol Online Directory & Marketplace Home"
          >
            {brandLockup}
          </a>
        ) : (
          <Link
            href="/"
            className="flex items-center gap-2.5 sm:gap-3 rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F5A800] min-w-0"
            aria-label="Bicol Online Directory & Marketplace Home"
          >
            {brandLockup}
          </Link>
        )}

        {/* Desktop Navigation Links — flat, minimal, un-pill-shaped */}
        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-4 lg:gap-6 text-sm font-medium text-white shrink-0"
        >
          <Link
            href={isDirectory ? "#directory-grid" : "/#directory-grid"}
            className="text-white hover:text-slate-200 transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F5A800] rounded"
          >
            Best Products
          </Link>
          <Link
            href={isDirectory ? "#provinces-overview" : "/#provinces-overview"}
            className="text-white hover:text-slate-200 transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F5A800] rounded"
          >
            6 Provinces
          </Link>
          <Link
            href="/pasalubong-list"
            className="inline-flex items-center gap-2 text-white hover:text-slate-200 transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F5A800] rounded"
          >
            <span>Pasalubong List</span>
            <span className="rounded-md bg-white/10 px-1.5 py-0.5 text-xs font-semibold text-white leading-none">
              {savedCount}
            </span>
          </Link>
          <Link
            href="/cart"
            className="inline-flex items-center gap-1.5 text-white hover:text-slate-200 transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F5A800] rounded"
          >
            <span>Cart</span>
            {totalCount > 0 && (
              <span className="rounded-md bg-white/10 px-1.5 py-0.5 text-xs font-semibold text-white leading-none">
                {totalCount}
              </span>
            )}
          </Link>
          <Link
            href="/pre-register"
            className={
              showListBusiness
                ? "text-white hover:text-slate-200 transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F5A800] rounded whitespace-nowrap"
                : "rounded-md bg-accent px-3.5 py-1.5 text-sm font-semibold text-white hover:bg-accent-hover transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5A800]"
            }
          >
            Pre-Register
          </Link>
        </nav>

        {/* Action Controls */}
        <div className="flex items-center gap-2.5 shrink-0">
          {/* Mobile Pasalubong List Link */}
          <Link
            href="/pasalubong-list"
            aria-label={`View Saved Pasalubong List (${savedCount} saved)`}
            className="md:hidden inline-flex items-center gap-1.5 rounded-md bg-white/10 hover:bg-white/15 px-2.5 py-2 text-xs font-semibold text-white"
          >
            <svg className="w-3.5 h-3.5 text-[#F5A800]" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
              <path d="M5 4a2 2 0 012-2h6a2 2 0 012 2v14l-5-2.5L5 18V4z" />
            </svg>
            <span>{savedCount}</span>
          </Link>

          {/* Mobile Cart & Pre-Register Links */}
          <Link
            href="/cart"
            className="md:hidden inline-flex items-center gap-1 text-xs font-semibold px-2 py-2 rounded-md text-white hover:text-slate-200"
          >
            <span>Cart</span>
            {totalCount > 0 && (
              <span className="rounded bg-white/10 px-1.5 py-0.5 text-[11px] font-semibold text-white leading-none">
                {totalCount}
              </span>
            )}
          </Link>
          <Link
            href="/pre-register"
            className={
              showListBusiness
                ? "md:hidden text-xs font-semibold px-2 py-2 rounded-md text-white hover:text-slate-200 whitespace-nowrap"
                : "md:hidden rounded-md bg-accent px-2.5 py-1.5 text-xs font-semibold text-white hover:bg-accent-hover transition-colors whitespace-nowrap"
            }
          >
            Pre-Register
          </Link>

          {/* Primary Orange CTA Button (Directory Home Only) */}
          {showListBusiness && (
            <button
              type="button"
              onClick={onOpenSubmitModal}
              className="inline-flex items-center gap-1.5 rounded-md bg-accent hover:bg-accent-hover px-3.5 sm:px-4 py-2 text-xs sm:text-sm font-semibold text-white transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5A800]"
            >
              <span className="hidden sm:inline">List Your Business</span>
              <span className="sm:hidden">List Business</span>
            </button>
          )}
        </div>
      </div>
    </header>
  );
}

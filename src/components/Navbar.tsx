"use client";

import Link from "next/link";

interface NavbarProps {
  mode?: "directory" | "subpage";
  savedCount?: number;
  onResetFilters?: () => void;
  onOpenSavedModal?: () => void;
  onOpenSubmitModal?: () => void;
}

export function Navbar({
  mode = "directory",
  savedCount = 0,
  onResetFilters,
  onOpenSavedModal,
  onOpenSubmitModal,
}: NavbarProps) {
  const isDirectory = mode === "directory";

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
      <span className="text-sm sm:text-base font-bold tracking-tight text-white truncate">
        Bicol Online Directory &amp; <span className="text-[#F5A800]">Marketplace</span>
      </span>
    </>
  );

  return (
    <header className="sticky top-0 z-40 bg-[#022658] border-b border-white/10 text-white">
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
          className="hidden md:flex items-center gap-7 text-sm font-medium text-white shrink-0"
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
          {isDirectory && onOpenSavedModal && (
            <button
              type="button"
              onClick={onOpenSavedModal}
              className="inline-flex items-center gap-2 text-white hover:text-slate-200 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F5A800] rounded"
            >
              <span>Pasalubong List</span>
              <span className="rounded-md bg-white/10 px-1.5 py-0.5 text-xs font-semibold text-white leading-none">
                {savedCount}
              </span>
            </button>
          )}
          <Link
            href="/pre-register"
            aria-current={!isDirectory ? "page" : undefined}
            className={`transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F5A800] rounded ${
              !isDirectory
                ? "text-[#F5A800] font-semibold"
                : "text-white hover:text-slate-200"
            }`}
          >
            Pre-Register
          </Link>
        </nav>

        {/* Action Controls */}
        <div className="flex items-center gap-2.5 shrink-0">
          {/* Mobile Saved Counter */}
          {isDirectory && onOpenSavedModal && (
            <button
              type="button"
              onClick={onOpenSavedModal}
              aria-label={`View Saved Pasalubong List (${savedCount} saved)`}
              className="md:hidden inline-flex items-center gap-1.5 rounded-md bg-white/10 hover:bg-white/15 px-2.5 py-2 text-xs font-semibold text-white cursor-pointer"
            >
              <svg className="w-3.5 h-3.5 text-[#F5A800]" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                <path d="M5 4a2 2 0 012-2h6a2 2 0 012 2v14l-5-2.5L5 18V4z" />
              </svg>
              <span>{savedCount}</span>
            </button>
          )}

          {/* Mobile Pre-Register Link */}
          <Link
            href="/pre-register"
            aria-current={!isDirectory ? "page" : undefined}
            className={`md:hidden text-xs font-semibold px-2 py-2 rounded-md ${
              !isDirectory ? "text-[#F5A800]" : "text-white hover:text-slate-200"
            }`}
          >
            Pre-Register
          </Link>

          {/* Primary Orange CTA Button */}
          {isDirectory && onOpenSubmitModal ? (
            <button
              type="button"
              onClick={onOpenSubmitModal}
              className="inline-flex items-center gap-1.5 rounded-md bg-[#EE7600] hover:bg-[#d96b00] px-3.5 sm:px-4 py-2 text-xs sm:text-sm font-semibold text-white transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5A800]"
            >
              <span className="hidden sm:inline">List Your Business</span>
              <span className="sm:hidden">List Business</span>
            </button>
          ) : (
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-md bg-[#EE7600] hover:bg-[#d96b00] px-3.5 sm:px-4 py-2 text-xs sm:text-sm font-semibold text-white transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5A800]"
            >
              <span>Directory</span>
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}

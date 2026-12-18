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

  return (
    <header className="sticky top-0 z-40 bg-[#022658]/95 backdrop-blur-md text-white shadow-md border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 min-h-16 sm:min-h-20 py-2 flex items-center justify-between gap-2 sm:gap-4">
        {/* Linear Brand Lockup: Logo | Bicol Online Directory & Marketplace */}
        {isDirectory ? (
          <a
            href="#top"
            onClick={onResetFilters}
            className="flex items-center gap-2.5 sm:gap-3 group focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F5A800] rounded-xl min-w-0"
            aria-label="Bicol Online Directory & Marketplace Home"
          >
            <div className="h-10 w-10 sm:h-12 sm:w-12 shrink-0 rounded-xl bg-white p-1.5 shadow-sm ring-1 ring-[#F5A800]/60 group-hover:scale-105 transition flex items-center justify-center">
              <img
                src="/images/logo.png"
                alt="Bicol Online Directory Logo"
                className="h-full w-full object-contain"
              />
            </div>
            <span className="h-6 w-[1.5px] bg-[#F5A800]/75 shrink-0" aria-hidden="true" />
            <span className="text-xs sm:text-base lg:text-lg font-extrabold tracking-tight text-white truncate">
              Bicol Online Directory &amp; <span className="text-[#F5A800]">Marketplace</span>
            </span>
          </a>
        ) : (
          <Link
            href="/"
            className="flex items-center gap-2.5 sm:gap-3 group focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F5A800] rounded-xl min-w-0"
            aria-label="Bicol Online Directory & Marketplace Home"
          >
            <div className="h-10 w-10 sm:h-12 sm:w-12 shrink-0 rounded-xl bg-white p-1.5 shadow-sm ring-1 ring-[#F5A800]/60 group-hover:scale-105 transition flex items-center justify-center">
              <img
                src="/images/logo.png"
                alt="Bicol Online Directory Logo"
                className="h-full w-full object-contain"
              />
            </div>
            <span className="h-6 w-[1.5px] bg-[#F5A800]/75 shrink-0" aria-hidden="true" />
            <span className="text-xs sm:text-base lg:text-lg font-extrabold tracking-tight text-white truncate">
              Bicol Online Directory &amp; <span className="text-[#F5A800]">Marketplace</span>
            </span>
          </Link>
        )}

        {/* Desktop Navigation Links */}
        <nav aria-label="Primary" className="hidden md:flex items-center gap-5 lg:gap-6 text-sm font-medium text-slate-200 shrink-0">
          <Link
            href={isDirectory ? "#directory-grid" : "/#directory-grid"}
            className="hover:text-[#F5A800] transition focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F5A800] rounded"
          >
            Best Products
          </Link>
          <Link
            href={isDirectory ? "#provinces-overview" : "/#provinces-overview"}
            className="hover:text-[#F5A800] transition focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F5A800] rounded"
          >
            6 Provinces
          </Link>
          {isDirectory && onOpenSavedModal && (
            <button
              type="button"
              onClick={onOpenSavedModal}
              className="inline-flex items-center gap-2 rounded-xl bg-white/10 hover:bg-white/15 px-3.5 py-2 text-xs font-semibold text-[#FBE6BF] transition cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5A800]"
            >
              <svg className="w-4 h-4 text-[#F5A800]" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                <path d="M5 4a2 2 0 012-2h6a2 2 0 012 2v14l-5-2.5L5 18V4z" />
              </svg>
              <span>Pasalubong List</span>
              <span className="rounded-full bg-[#EE7600] px-2 py-0.5 text-[11px] font-bold text-white">
                {savedCount}
              </span>
            </button>
          )}
        </nav>

        {/* Action Buttons */}
        <div className="flex items-center gap-2 shrink-0">
          {/* Mobile Saved Counter */}
          {isDirectory && onOpenSavedModal && (
            <button
              type="button"
              onClick={onOpenSavedModal}
              aria-label={`View Saved Pasalubong List (${savedCount} saved)`}
              className="md:hidden inline-flex items-center gap-1.5 rounded-xl bg-white/10 hover:bg-white/15 px-2.5 py-2.5 text-xs font-semibold text-[#FBE6BF] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5A800]"
            >
              <svg className="w-4 h-4 text-[#F5A800]" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                <path d="M5 4a2 2 0 012-2h6a2 2 0 012 2v14l-5-2.5L5 18V4z" />
              </svg>
              <span className="rounded-full bg-[#EE7600] px-1.5 py-0.5 text-[11px] font-bold text-white leading-none">
                {savedCount}
              </span>
            </button>
          )}

          {/* Pre-Register CTA */}
          <Link
            href="/pre-register"
            aria-current={!isDirectory ? "page" : undefined}
            className={`inline-flex items-center gap-1.5 rounded-xl px-3 sm:px-3.5 py-2.5 text-xs sm:text-sm font-bold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5A800] ${
              !isDirectory
                ? "bg-[#F5A800] text-[#022658] shadow-md"
                : "bg-white/10 hover:bg-white/20 text-[#FBE6BF] border border-[#F5A800]/50"
            }`}
          >
            <span>Pre-Register</span>
          </Link>

          {isDirectory && onOpenSubmitModal ? (
            <button
              type="button"
              onClick={onOpenSubmitModal}
              className="inline-flex items-center gap-1.5 sm:gap-2 rounded-xl bg-[#EE7600] hover:bg-[#d96b00] active:scale-[0.98] px-3 sm:px-4 py-2.5 text-xs sm:text-sm font-bold text-white shadow-md transition cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5A800]"
            >
              <svg
                className="w-4 h-4 shrink-0"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
              </svg>
              <span className="hidden sm:inline">List Your Business</span>
              <span className="sm:hidden">List</span>
            </button>
          ) : (
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#EE7600] hover:bg-[#d96b00] px-3 sm:px-4 py-2.5 text-xs sm:text-sm font-bold text-white shadow-md transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5A800]"
            >
              <span>Directory</span>
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}

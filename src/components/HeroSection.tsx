"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { PRODUCT_CATEGORIES, SHOWCASE_SLIDES } from "@/data/products";

interface HeroSectionProps {
  searchQuery: string;
  activeCategory: string;
  onSearchChange: (value: string) => void;
  onClearSearch: () => void;
  onSelectCategory: (category: string) => void;
}

export function HeroSection({
  searchQuery,
  activeCategory,
  onSearchChange,
  onClearSearch,
  onSelectCategory,
}: HeroSectionProps) {
  const [currentDeckIndex, setCurrentDeckIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setCurrentDeckIndex((prev) => (prev + 1) % SHOWCASE_SLIDES.length);
    }, 4200);
    return () => clearInterval(timer);
  }, [isPaused]);

  const total = SHOWCASE_SLIDES.length;

  return (
    <section id="top" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-10 lg:pt-12 pb-4">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
        {/* LEFT SECTION: Standalone Image-Only Showcase (No outer card frame, no captions, no extra overlays) */}
        <div className="lg:col-span-5 flex flex-col items-center">
          <div
            className="z-deck-stage w-full max-w-md h-72 sm:h-80 lg:h-[380px] mx-auto select-none"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            role="region"
            aria-roledescription="carousel"
            aria-label="Bicol Craftsmanship Photo Showcase"
          >
            {SHOWCASE_SLIDES.map((slide, idx) => {
              const depth = (idx - currentDeckIndex + total) % total;
              const zIndex = total - depth;

              let transform = "translate3d(34px, -28px, -120px) scale(0.85)";
              let opacity = 0;
              let filter = "brightness(0.8)";

              if (depth === 0) {
                transform = "translate3d(0px, 0px, 0px) scale(1)";
                opacity = 1;
                filter = "brightness(1)";
              } else if (depth === 1) {
                transform = "translate3d(14px, -12px, -40px) scale(0.95)";
                opacity = 0.82;
                filter = "brightness(0.93)";
              } else if (depth === 2) {
                transform = "translate3d(26px, -22px, -80px) scale(0.90)";
                opacity = 0.55;
                filter = "brightness(0.86)";
              }

              return (
                <div
                  key={slide.src}
                  className="z-deck-card"
                  style={{ zIndex, transform, opacity, filter }}
                  aria-hidden={depth !== 0}
                >
                  <img
                    src={slide.src}
                    alt={slide.alt}
                    className="h-full w-full object-cover"
                  />
                </div>
              );
            })}

            {/* Interactive Slide Indicator Dots inside the bottom edge of the image */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-30 flex items-center justify-center gap-2 rounded-full bg-[#022658]/45 backdrop-blur-xs px-3 py-1.5">
              {SHOWCASE_SLIDES.map((slide, idx) => {
                const isActive = idx === currentDeckIndex;
                return (
                  <button
                    key={slide.src}
                    type="button"
                    onClick={() => setCurrentDeckIndex(idx)}
                    aria-label={`Show photo ${idx + 1} of ${total}`}
                    aria-current={isActive ? "true" : undefined}
                    className={`h-2 rounded-full transition-all duration-500 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
                      isActive
                        ? "bg-[#EE7600] w-6"
                        : "bg-white/65 w-2 hover:bg-white"
                    }`}
                  />
                );
              })}
            </div>
          </div>
        </div>

        {/* RIGHT SECTION: Standalone Frosted Content Panel */}
        <div className="lg:col-span-7 rounded-3xl bg-white/88 backdrop-blur-md border border-white/70 shadow-xl p-6 sm:p-8 lg:p-10 text-center lg:text-left">
          <div className="inline-flex items-center gap-2 rounded-full bg-[#022658] px-3.5 py-1.5 text-[11px] sm:text-xs font-bold tracking-wide text-[#FBE6BF] shadow-xs mb-4">
            <span className="h-2 w-2 rounded-full bg-[#F5A800]" aria-hidden="true" />
            DISCOVER AUTHENTIC BICOLANO CRAFTSMANSHIP
          </div>

          <h1 className="text-2xl sm:text-3xl lg:text-4xl xl:text-[42px] font-extrabold tracking-tight text-[#022658] leading-tight">
            Proudly Oragon: Bicol’s Finest Made Products &amp; Artisans
          </h1>

          <p className="mt-3.5 text-sm sm:text-base text-[#022658]/85 leading-relaxed">
            Explore the official showcase of Region V’s signature delicacies, fiery siling labuyo condiments, handwoven abaca, fine gold, and heritage crafts across all six Bicol provinces.
          </p>

          {/* Search Input Bar */}
          <search className="mt-6 block">
            <form
              onSubmit={(e) => {
                e.preventDefault();
              }}
              className="relative flex items-center rounded-2xl bg-white p-1.5 shadow-md ring-1 ring-[#022658]/15 focus-within:ring-2 focus-within:ring-[#EE7600]"
            >
              <label htmlFor="search-input" className="sr-only">
                Search Bicol products, provinces, or makers
              </label>
              <div className="pl-3 pr-1.5 sm:pl-3.5 sm:pr-2 text-[#022658]/60" aria-hidden="true">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35M17 11A6 6 0 115 11a6 6 0 0112 0z" />
                </svg>
              </div>
              <input
                id="search-input"
                type="search"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Search pili nuts, abaca, laing, Albay, Sorsogon, Paracale..."
                className="w-full min-w-0 bg-transparent py-2.5 px-2 text-sm sm:text-base text-[#022658] placeholder-slate-400 focus:outline-none"
              />
              {searchQuery.trim().length > 0 && (
                <button
                  type="button"
                  onClick={onClearSearch}
                  className="rounded-xl px-2.5 sm:px-3 py-2 text-xs font-semibold text-slate-500 hover:text-[#022658] cursor-pointer shrink-0"
                >
                  Clear
                </button>
              )}
              <button
                type="submit"
                className="shrink-0 rounded-xl bg-[#022658] hover:bg-[#033478] px-4 sm:px-5 py-2.5 text-xs sm:text-sm font-semibold text-white transition cursor-pointer"
              >
                Search
              </button>
            </form>
          </search>

          {/* Category Filter Pills */}
          <div
            className="mt-5 flex flex-wrap items-center justify-center lg:justify-start gap-2"
            role="tablist"
            aria-label="Product Categories"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeCategory === "All"}
              onClick={() => onSelectCategory("All")}
              className={`rounded-full px-3.5 py-2 text-xs sm:text-sm transition cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#022658] ${
                activeCategory === "All"
                  ? "bg-[#EE7600] text-white font-bold shadow-xs"
                  : "bg-white hover:bg-[#FBE6BF] text-[#022658] font-semibold border border-[#022658]/15"
              }`}
            >
              All Products
            </button>

            {PRODUCT_CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => onSelectCategory(category)}
                  className={`rounded-full px-3.5 py-2 text-xs sm:text-sm transition cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#022658] ${
                    isActive
                      ? "bg-[#EE7600] text-white font-bold shadow-xs"
                      : "bg-white hover:bg-[#FBE6BF] text-[#022658] font-semibold border border-[#022658]/15"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          {/* Early-Access Pre-Registration CTA */}
          <div className="mt-6 pt-5 border-t border-[#022658]/10 flex flex-col sm:flex-row items-center justify-between gap-3">
            <p className="text-xs sm:text-sm font-medium text-[#022658]/80">
              Want early access or verified Bicol merchant status?
            </p>
            <Link
              href="/pre-register"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-[#EE7600] hover:bg-[#d96b00] px-4 py-2.5 text-xs sm:text-sm font-bold text-white shadow-sm transition shrink-0"
            >
              <span>Pre-Register Now</span>
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

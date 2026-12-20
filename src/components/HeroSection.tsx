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
  onOpenSubmitModal?: () => void;
}

export function HeroSection({
  searchQuery,
  activeCategory,
  onSearchChange,
  onClearSearch,
  onSelectCategory,
  onOpenSubmitModal,
}: HeroSectionProps) {
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [failedSlides, setFailedSlides] = useState<Record<string, boolean>>({});

  const total = SHOWCASE_SLIDES.length;

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setCurrentSlideIndex((prev) => (prev + 1) % total);
    }, 4200);
    return () => clearInterval(timer);
  }, [isPaused, total]);

  const handlePrev = () => {
    setCurrentSlideIndex((prev) => (prev - 1 + total) % total);
  };

  const handleNext = () => {
    setCurrentSlideIndex((prev) => (prev + 1) % total);
  };

  const currentSlide = SHOWCASE_SLIDES[currentSlideIndex];

  return (
    <section
      id="top"
      className="bg-white border-b border-border"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* LEFT COLUMN: Editorial Headline, Subtext, Search, Category Chips, Dual CTAs */}
          <div className="lg:col-span-7 text-left">
            <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold tracking-tight text-primary leading-[1.15]">
              Find Bicol&apos;s local shops, food, and crafts in one place.
            </h1>

            <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
              Browse verified makers, delicacies, and services across all six provinces without digging through old posts.
            </p>

            {/* Search Input Bar */}
            <search className="mt-6 block max-w-2xl">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                }}
                className="flex items-center rounded-lg border border-slate-300 bg-white p-1.5 focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/15"
              >
                <label htmlFor="search-input" className="sr-only">
                  Search Bicol products, provinces, or makers
                </label>
                <div className="pl-2.5 pr-1.5 text-slate-400" aria-hidden="true">
                  <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35M17 11A6 6 0 115 11a6 6 0 0112 0z" />
                  </svg>
                </div>
                <input
                  id="search-input"
                  type="search"
                  value={searchQuery}
                  onChange={(e) => onSearchChange(e.target.value)}
                  placeholder="Search pili nuts, abaca, laing, Albay, Sorsogon, Paracale..."
                  className="w-full min-w-0 bg-transparent py-2 px-2 text-sm sm:text-base text-primary placeholder-slate-400 focus:outline-none"
                />
                {searchQuery.trim().length > 0 && (
                  <button
                    type="button"
                    onClick={onClearSearch}
                    className="rounded-md px-2.5 py-1.5 text-xs font-medium text-slate-500 hover:text-primary hover:bg-slate-100 cursor-pointer shrink-0"
                  >
                    Clear
                  </button>
                )}
                <button
                  type="submit"
                  className="shrink-0 rounded-md bg-primary hover:bg-primary-hover px-4 py-2 text-xs sm:text-sm font-semibold text-white transition-colors cursor-pointer"
                >
                  Search
                </button>
              </form>
            </search>

            <p className="mt-2 text-xs font-medium text-red-600 leading-snug">
              Note: This is for UI/UX design interface only. The search bar does not work yet because it has no connected search data.
            </p>

            {/* Category Filter Chips (rounded-md, hairline borders) */}
            <div
              className="mt-2.5 flex flex-wrap items-center gap-2"
              role="tablist"
              aria-label="Product Categories"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeCategory === "All"}
                onClick={() => onSelectCategory("All")}
                className={`rounded-md px-3 py-1.5 text-xs sm:text-sm font-medium border transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                  activeCategory === "All"
                    ? "bg-primary text-white border-primary"
                    : "bg-surface hover:bg-slate-100 text-slate-700 border-border"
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
                    className={`rounded-md px-3 py-1.5 text-xs sm:text-sm font-medium border transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                      isActive
                        ? "bg-primary text-white border-primary"
                        : "bg-surface hover:bg-slate-100 text-slate-700 border-border"
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            {/* Dual CTAs */}
            <div className="mt-6 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <Link
                href="/pre-register"
                className="inline-flex items-center justify-center rounded-md bg-accent hover:bg-accent-hover px-5 py-2.5 text-sm font-semibold text-white transition-colors"
              >
                Pre-Register Now
              </Link>
              {onOpenSubmitModal ? (
                <button
                  type="button"
                  onClick={onOpenSubmitModal}
                  className="inline-flex items-center justify-center rounded-md border border-slate-300 bg-white hover:bg-surface px-5 py-2.5 text-sm font-semibold text-primary transition-colors cursor-pointer"
                >
                  List Your Business
                </button>
              ) : (
                <a
                  href="#directory-grid"
                  className="inline-flex items-center justify-center rounded-md border border-slate-300 bg-white hover:bg-surface px-5 py-2.5 text-sm font-semibold text-primary transition-colors"
                >
                  Browse Directory
                </a>
              )}
            </div>
          </div>

          {/* RIGHT COLUMN: Clean Featured Image Preview + Subtle Carousel Controls */}
          <div className="lg:col-span-5">
            <div
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
              role="region"
              aria-roledescription="carousel"
              aria-label="Featured Bicol Products"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg border border-border bg-slate-100">
                {SHOWCASE_SLIDES.map((slide, idx) => {
                  const isActive = idx === currentSlideIndex;
                  const hasFailed = Boolean(failedSlides[slide.src]);
                  if (hasFailed) {
                    return (
                      <div
                        key={slide.src}
                        className={`absolute inset-0 h-full w-full bg-slate-100 transition-opacity duration-500 ${
                          isActive ? "opacity-100" : "opacity-0 pointer-events-none"
                        }`}
                        aria-hidden={!isActive}
                      />
                    );
                  }
                  return (
                    <img
                      key={slide.src}
                      src={slide.src}
                      alt={slide.alt}
                      width={800}
                      height={600}
                      onError={() =>
                        setFailedSlides((prev) => ({ ...prev, [slide.src]: true }))
                      }
                      className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ${
                        isActive ? "opacity-100" : "opacity-0 pointer-events-none"
                      }`}
                      aria-hidden={!isActive}
                    />
                  );
                })}
              </div>

              {/* Subtle Carousel Controls Directly Below */}
              <div className="mt-3 flex items-center justify-between gap-3">
                <p className="text-xs text-slate-600 truncate">
                  {currentSlide.alt}
                </p>

                <div className="flex items-center gap-2 shrink-0">
                  <div className="flex items-center gap-1" role="group" aria-label="Slide indicators">
                    {SHOWCASE_SLIDES.map((slide, idx) => {
                      const isActive = idx === currentSlideIndex;
                      return (
                        <button
                          key={slide.src}
                          type="button"
                          onClick={() => setCurrentSlideIndex(idx)}
                          aria-label={`Show photo ${idx + 1} of ${total}`}
                          aria-current={isActive ? "true" : undefined}
                          className={`h-1.5 rounded-sm transition-all cursor-pointer ${
                            isActive
                              ? "w-5 bg-accent"
                              : "w-2 bg-slate-300 hover:bg-slate-400"
                          }`}
                        />
                      );
                    })}
                  </div>

                  <div className="flex items-center gap-1 ml-1">
                    <button
                      type="button"
                      onClick={handlePrev}
                      aria-label="Previous photo"
                      className="rounded-md border border-border bg-white hover:bg-surface p-1.5 text-slate-600 hover:text-primary transition-colors cursor-pointer"
                    >
                      <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                      </svg>
                    </button>
                    <button
                      type="button"
                      onClick={handleNext}
                      aria-label="Next photo"
                      className="rounded-md border border-border bg-white hover:bg-surface p-1.5 text-slate-600 hover:text-primary transition-colors cursor-pointer"
                    >
                      <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

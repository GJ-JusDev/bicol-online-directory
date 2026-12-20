"use client";

import Link from "next/link";
import { useMemo, useRef, useState } from "react";
import { BICOL_PROVINCES, type BicolProduct } from "@/data/products";
import { CraftIcon } from "@/components/CraftIcon";
import {
  copyTextToClipboard,
  getFacebookShareUrl,
  getProductShareUrl,
} from "@/utils/share";

const FOOD_CATEGORIES = new Set<string>([
  "Restaurants",
  "Cafes & Bakeries",
  "Delicacies & Sweets",
  "Spicy & Condiments",
  "Beverages & Cacao",
]);

const FOOD_FILTER_OPTIONS = [
  "All Food",
  "Restaurants",
  "Cafes & Bakeries",
  "Delicacies & Sweets",
  "Spicy & Condiments",
  "Beverages & Cacao",
] as const;

const PLACES_CATEGORIES = new Set<string>([
  "Handicrafts & Pasalubong",
  "Abaca & Handicrafts",
  "Stores & Retail",
  "Skincare & Wellness",
]);

const HOTELS_CATEGORIES = new Set<string>(["Hotels & Stays"]);

const INITIAL_SECTION_LIMIT = 8;

interface DirectoryGridProps {
  products: BicolProduct[];
  selectedProvince: string;
  savedIds: Set<number>;
  onProvinceChange: (province: string) => void;
  onToggleSave: (productId: number) => void;
  onResetFilters: () => void;
}

function ProductCardImage({ item }: { item: BicolProduct }) {
  const [hasError, setHasError] = useState(false);
  const imgSrc = item.bestSeller.image || item.image;

  if (!imgSrc || hasError) {
    return (
      <div className="aspect-[4/3] w-full rounded-t-md bg-slate-100 border-b border-slate-100 text-slate-400 flex flex-col items-center justify-center gap-2 px-4 text-center">
        <div className="h-10 w-10 rounded-md overflow-hidden opacity-85">
          <CraftIcon icon={item.icon} />
        </div>
        <span className="text-xs font-medium text-slate-500">Photo coming soon</span>
      </div>
    );
  }

  return (
    <div className="aspect-[4/3] w-full overflow-hidden rounded-t-md bg-slate-100 border-b border-slate-100">
      <img
        src={imgSrc}
        alt={`${item.bestSeller.name} — ${item.name}`}
        width={400}
        height={300}
        onError={() => setHasError(true)}
        className="h-full w-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
      />
    </div>
  );
}

function StoreCard({
  item,
  isSaved,
  onToggleSave,
}: {
  item: BicolProduct;
  isSaved: boolean;
  onToggleSave: (productId: number) => void;
}) {
  const [copied, setCopied] = useState(false);
  const copyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const storeHref = `/stores/${item.slug}?highlight=best-seller`;
  const bestSellerProductId =
    item.catalog.find((c) => c.isBestSeller)?.id ?? item.catalog[0]?.id ?? `${item.id}-1`;
  const formattedHours =
    item.hours && item.hours !== "Unconfirmed" ? item.hours : "Hours not listed";

  const handleCopyLink = async (e: React.MouseEvent) => {
    e.stopPropagation();
    const url = getProductShareUrl(item.slug, bestSellerProductId);
    await copyTextToClipboard(url);
    setCopied(true);
    if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    copyTimerRef.current = setTimeout(() => setCopied(false), 2000);
  };

  const handleShareFacebook = (e: React.MouseEvent) => {
    e.stopPropagation();
    const url = getProductShareUrl(item.slug, bestSellerProductId);
    window.open(getFacebookShareUrl(url), "_blank", "noopener,noreferrer");
  };

  return (
    <article className="group flex h-full flex-col rounded-md border border-slate-200 hover:border-slate-300 bg-white overflow-hidden transition-colors">
      {/* Cropped Image Preview -> Links to Store */}
      <Link
        href={storeHref}
        className="block shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0f2942]"
      >
        <ProductCardImage item={item} />
      </Link>

      <div className="flex flex-1 flex-col p-4">
        {/* Top Info */}
        <div>
          <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
            <span className="truncate font-medium">
              {item.province} · {item.category}
            </span>
            {item.rating && (
              <span className="inline-flex items-center gap-1 shrink-0 font-medium text-slate-700">
                <span className="text-[#EE7600]" aria-hidden="true">
                  ★
                </span>
                {item.rating}
              </span>
            )}
          </div>

          <h3 className="mt-2 text-base font-bold text-[#0f2942] group-hover:text-[#EE7600] transition-colors leading-snug line-clamp-2 min-h-[2.75rem]">
            <Link
              href={storeHref}
              className="hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0f2942] rounded"
            >
              {item.name}
            </Link>
          </h3>

          {item.address && (
            <p className="mt-1 text-xs text-slate-500 line-clamp-1">
              {item.address} · {formattedHours}
            </p>
          )}
        </div>

        {/* Anchored Bottom Section: Best Seller Box + Static Footer */}
        <div className="mt-auto pt-3">
          <Link
            href={storeHref}
            className="block rounded-md bg-slate-50 hover:bg-slate-100 border border-slate-200 p-2.5 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0f2942]"
          >
            <span className="block text-[11px] font-medium text-slate-500">
              Best seller
            </span>
            <div className="mt-0.5 flex items-baseline justify-between gap-2">
              <span className="min-w-0 flex-1 text-xs font-semibold text-[#0f2942] truncate">
                {item.bestSeller.name}
              </span>
              <span className="text-xs font-bold text-[#EE7600] shrink-0">
                {item.bestSeller.price}
              </span>
            </div>
          </Link>

          <div className="mt-3 pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
            <Link
              href={`/stores/${item.slug}`}
              className="text-xs font-semibold text-[#0f2942] hover:text-[#EE7600] transition-colors"
            >
              View store →
            </Link>

            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={handleCopyLink}
                aria-label={copied ? `Copied link for ${item.bestSeller.name}` : `Copy link for ${item.bestSeller.name}`}
                title={copied ? "Copied" : "Copy link"}
                className={`rounded-md p-2 border transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0f2942] ${
                  copied
                    ? "bg-slate-100 border-slate-300 text-emerald-700"
                    : "bg-white border-slate-200 text-slate-500 hover:text-[#0f2942] hover:border-slate-300"
                }`}
              >
                {copied ? (
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                ) : (
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
                  </svg>
                )}
              </button>

              <button
                type="button"
                onClick={handleShareFacebook}
                aria-label={`Share ${item.bestSeller.name} on Facebook`}
                title="Share on Facebook"
                className="rounded-md p-2 border border-slate-200 bg-white text-slate-500 hover:text-[#0f2942] hover:border-slate-300 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0f2942]"
              >
                <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
                </svg>
              </button>

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onToggleSave(item.id);
                }}
                aria-label={
                  isSaved
                    ? `Remove ${item.name} from Pasalubong List`
                    : `Bookmark ${item.name}`
                }
                aria-pressed={isSaved}
                className={`rounded-md p-2 border transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0f2942] ${
                  isSaved
                    ? "bg-[#FBE6BF] border-[#F5A800] text-[#EE7600]"
                    : "bg-white border-slate-200 text-slate-500 hover:text-[#0f2942] hover:border-slate-300"
                }`}
              >
                <svg
                  className="w-3.5 h-3.5"
                  fill={isSaved ? "currentColor" : "none"}
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z"
                  />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}

export function DirectoryGrid({
  products,
  selectedProvince,
  savedIds,
  onProvinceChange,
  onToggleSave,
  onResetFilters,
}: DirectoryGridProps) {
  const [foodFilter, setFoodFilter] = useState<string>("All Food");
  const [showAllFood, setShowAllFood] = useState(false);
  const [showAllPlaces, setShowAllPlaces] = useState(false);
  const [showAllHotels, setShowAllHotels] = useState(false);

  const summaryText =
    products.length === 0
      ? "Showing 0 stores"
      : `Showing ${products.length} ${products.length === 1 ? "store" : "stores"}`;

  const foodAllItems = useMemo(
    () => products.filter((item) => FOOD_CATEGORIES.has(item.category)),
    [products]
  );

  const foodFilteredItems = useMemo(() => {
    if (foodFilter === "All Food") return foodAllItems;
    return foodAllItems.filter((item) => item.category === foodFilter);
  }, [foodAllItems, foodFilter]);

  const placesItems = useMemo(
    () => products.filter((item) => PLACES_CATEGORIES.has(item.category)),
    [products]
  );

  const hotelsItems = useMemo(
    () => products.filter((item) => HOTELS_CATEGORIES.has(item.category)),
    [products]
  );

  const visibleFood = showAllFood
    ? foodFilteredItems
    : foodFilteredItems.slice(0, INITIAL_SECTION_LIMIT);
  const visiblePlaces = showAllPlaces
    ? placesItems
    : placesItems.slice(0, INITIAL_SECTION_LIMIT);
  const visibleHotels = showAllHotels
    ? hotelsItems
    : hotelsItems.slice(0, INITIAL_SECTION_LIMIT);

  return (
    <main
      id="directory-grid"
      className="bg-slate-50 border-t border-slate-200 py-12 sm:py-16 flex-1 w-full scroll-mt-16"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Shared Top Bar */}
        <div className="pb-6 border-b border-slate-200 mb-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0f2942]">
                Products &amp; Businesses in Bicol
              </h2>
              <p className="text-sm text-slate-600 mt-1" aria-live="polite">
                {summaryText}
              </p>
            </div>

            {/* Province Dropdown Filter */}
            <div className="flex items-center gap-2.5 shrink-0">
              <label
                htmlFor="province-select"
                className="text-xs font-semibold uppercase tracking-wider text-slate-500"
              >
                Province
              </label>
              <select
                id="province-select"
                value={selectedProvince}
                onChange={(e) => onProvinceChange(e.target.value)}
                className="rounded-md border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-[#0f2942] focus:border-[#0f2942] focus:outline-none focus:ring-2 focus:ring-[#0f2942]/15 cursor-pointer"
              >
                <option value="All">All Bicol Provinces (6)</option>
                {BICOL_PROVINCES.map((province) => (
                  <option key={province} value={province}>
                    {province}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Quick Anchor Links */}
          <nav aria-label="Directory sections" className="mt-4 flex items-center gap-5 text-sm font-medium">
            <a href="#food" className="text-slate-600 hover:text-[#0f2942] transition-colors">
              Food
            </a>
            <a href="#places" className="text-slate-600 hover:text-[#0f2942] transition-colors">
              Places
            </a>
            <a href="#hotels" className="text-slate-600 hover:text-[#0f2942] transition-colors">
              Hotels
            </a>
          </nav>
        </div>

        {products.length === 0 ? (
          <div className="rounded-md bg-white border border-slate-200 p-10 text-center my-4">
            <h3 className="text-lg font-bold text-[#0f2942]">No matching listings found</h3>
            <p className="text-sm text-slate-600 mt-1 max-w-md mx-auto">
              Try changing your search term, picking another category, or viewing all six provinces.
            </p>
            <button
              type="button"
              onClick={onResetFilters}
              className="mt-5 rounded-md bg-[#EE7600] hover:bg-[#d96b00] px-4 py-2 text-sm font-semibold text-white transition-colors cursor-pointer"
            >
              Reset All Filters
            </button>
          </div>
        ) : (
          <>
            {/* SECTION 1: FOOD */}
            <section id="food" aria-labelledby="food-heading" className="scroll-mt-20">
              <div className="flex items-baseline justify-between gap-4">
                <h3 id="food-heading" className="text-xl sm:text-2xl font-bold text-[#0f2942]">
                  Food
                </h3>
                <span className="text-xs font-medium text-slate-500">
                  {foodFilteredItems.length}{" "}
                  {foodFilteredItems.length === 1 ? "listing" : "listings"}
                </span>
              </div>

              {/* Compact Food Category Filter Buttons */}
              <div className="mt-3 flex flex-wrap items-center gap-2" role="group" aria-label="Food category filters">
                {FOOD_FILTER_OPTIONS.map((option) => {
                  const isActive = foodFilter === option;
                  return (
                    <button
                      key={option}
                      type="button"
                      aria-pressed={isActive}
                      onClick={() => {
                        setFoodFilter(option);
                        setShowAllFood(false);
                      }}
                      className={`rounded-md border px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                        isActive
                          ? "border-[#0f2942] bg-[#0f2942] text-white"
                          : "border-slate-300 bg-white hover:bg-slate-50 text-[#0f2942]"
                      }`}
                    >
                      {option}
                    </button>
                  );
                })}
              </div>

              {foodFilteredItems.length === 0 ? (
                <p className="mt-6 text-sm text-slate-500">
                  No food listings in this province yet.
                </p>
              ) : (
                <>
                  <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                    {visibleFood.map((item) => (
                      <StoreCard
                        key={item.id}
                        item={item}
                        isSaved={savedIds.has(item.id)}
                        onToggleSave={onToggleSave}
                      />
                    ))}
                  </div>

                  {foodFilteredItems.length > INITIAL_SECTION_LIMIT && (
                    <div className="mt-6 flex justify-center">
                      <button
                        type="button"
                        onClick={() => setShowAllFood((prev) => !prev)}
                        className="rounded-md border border-slate-300 bg-white hover:bg-slate-50 px-4 py-2 text-xs sm:text-sm font-semibold text-[#0f2942] transition-colors cursor-pointer"
                      >
                        {showAllFood
                          ? "Show less"
                          : `Show all (${foodFilteredItems.length})`}
                      </button>
                    </div>
                  )}
                </>
              )}
            </section>

            {/* SECTION 2: PLACES & SHOPS */}
            <section
              id="places"
              aria-labelledby="places-heading"
              className="mt-14 pt-12 border-t border-slate-200 scroll-mt-20"
            >
              <div className="flex items-baseline justify-between gap-4">
                <div>
                  <h3 id="places-heading" className="text-xl sm:text-2xl font-bold text-[#0f2942]">
                    Places &amp; Shops
                  </h3>
                  <p className="mt-1 text-sm text-slate-600">
                    Handicrafts, pasalubong centers, and local retail.
                  </p>
                </div>
                <span className="text-xs font-medium text-slate-500 shrink-0">
                  {placesItems.length} {placesItems.length === 1 ? "listing" : "listings"}
                </span>
              </div>

              {placesItems.length === 0 ? (
                <p className="mt-6 text-sm text-slate-500">
                  No places or shops listed in this province yet.
                </p>
              ) : (
                <>
                  <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                    {visiblePlaces.map((item) => (
                      <StoreCard
                        key={item.id}
                        item={item}
                        isSaved={savedIds.has(item.id)}
                        onToggleSave={onToggleSave}
                      />
                    ))}
                  </div>

                  {placesItems.length > INITIAL_SECTION_LIMIT && (
                    <div className="mt-6 flex justify-center">
                      <button
                        type="button"
                        onClick={() => setShowAllPlaces((prev) => !prev)}
                        className="rounded-md border border-slate-300 bg-white hover:bg-slate-50 px-4 py-2 text-xs sm:text-sm font-semibold text-[#0f2942] transition-colors cursor-pointer"
                      >
                        {showAllPlaces
                          ? "Show less"
                          : `Show all (${placesItems.length})`}
                      </button>
                    </div>
                  )}
                </>
              )}
            </section>

            {/* SECTION 3: HOTELS & STAYS */}
            <section
              id="hotels"
              aria-labelledby="hotels-heading"
              className="mt-14 pt-12 border-t border-slate-200 scroll-mt-20"
            >
              <div className="flex items-baseline justify-between gap-4">
                <h3 id="hotels-heading" className="text-xl sm:text-2xl font-bold text-[#0f2942]">
                  Hotels &amp; Stays
                </h3>
                <span className="text-xs font-medium text-slate-500 shrink-0">
                  {hotelsItems.length} {hotelsItems.length === 1 ? "listing" : "listings"}
                </span>
              </div>

              {hotelsItems.length === 0 ? (
                <p className="mt-6 text-sm text-slate-500">
                  No hotels listed in this province yet.
                </p>
              ) : (
                <>
                  <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                    {visibleHotels.map((item) => (
                      <StoreCard
                        key={item.id}
                        item={item}
                        isSaved={savedIds.has(item.id)}
                        onToggleSave={onToggleSave}
                      />
                    ))}
                  </div>

                  {hotelsItems.length > INITIAL_SECTION_LIMIT && (
                    <div className="mt-6 flex justify-center">
                      <button
                        type="button"
                        onClick={() => setShowAllHotels((prev) => !prev)}
                        className="rounded-md border border-slate-300 bg-white hover:bg-slate-50 px-4 py-2 text-xs sm:text-sm font-semibold text-[#0f2942] transition-colors cursor-pointer"
                      >
                        {showAllHotels
                          ? "Show less"
                          : `Show all (${hotelsItems.length})`}
                      </button>
                    </div>
                  )}
                </>
              )}
            </section>
          </>
        )}
      </div>
    </main>
  );
}

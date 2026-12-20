"use client";

import { useState } from "react";
import {
  BICOL_PROVINCES,
  type BicolProduct,
} from "@/data/products";
import { CraftIcon } from "@/components/CraftIcon";

interface DirectoryGridProps {
  products: BicolProduct[];
  selectedProvince: string;
  savedIds: Set<number>;
  onProvinceChange: (province: string) => void;
  onToggleSave: (productId: number) => void;
  onOpenDetails: (product: BicolProduct) => void;
  onResetFilters: () => void;
}

function ProductCardImage({ item }: { item: BicolProduct }) {
  const [hasError, setHasError] = useState(false);

  if (!item.image || hasError) {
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
        src={item.image}
        alt={item.name}
        onError={() => setHasError(true)}
        className="h-full w-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
      />
    </div>
  );
}

export function DirectoryGrid({
  products,
  selectedProvince,
  savedIds,
  onProvinceChange,
  onToggleSave,
  onOpenDetails,
  onResetFilters,
}: DirectoryGridProps) {
  const summaryText =
    products.length === 0
      ? "Showing 0 items"
      : `Showing ${products.length} ${products.length === 1 ? "item" : "items"}`;

  return (
    <main
      id="directory-grid"
      className="bg-slate-50 border-t border-slate-200 py-12 sm:py-16 flex-1 w-full scroll-mt-16"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Clean Editorial Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-slate-200 mb-8">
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

        {/* Products Grid or Empty State */}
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
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {products.map((item) => {
              const isSaved = savedIds.has(item.id);
              const formattedHours =
                item.hours && item.hours !== "Unconfirmed"
                  ? item.hours
                  : "Hours not listed";

              return (
                <article
                  key={item.id}
                  className="group rounded-md bg-white border border-slate-200 hover:border-slate-300 transition-colors flex flex-col justify-between overflow-hidden"
                >
                  <div>
                    <ProductCardImage item={item} />

                    <div className="p-4">
                      {/* Single Plain-Text Metadata Line + Understated Rating */}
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

                      <h3 className="mt-2 text-base font-bold text-[#0f2942] group-hover:text-[#EE7600] transition-colors leading-snug">
                        {item.name}
                      </h3>

                      {item.address ? (
                        <div className="mt-1.5 space-y-1">
                          <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                            {item.address}
                          </p>
                          <p className="text-xs text-slate-500 truncate">
                            {formattedHours}
                          </p>
                        </div>
                      ) : (
                        <p className="mt-1.5 text-sm text-slate-600 line-clamp-3 leading-relaxed">
                          {item.description}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Clean Card Footer */}
                  <div className="px-4 py-3.5 bg-white border-t border-slate-100 flex items-center justify-between gap-2">
                    <span className="text-xs sm:text-sm font-bold text-[#0f2942] truncate">
                      {item.price ?? item.province}
                    </span>

                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => onToggleSave(item.id)}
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
                          className="w-4 h-4"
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

                      <button
                        type="button"
                        onClick={() => onOpenDetails(item)}
                        className="rounded-md bg-[#0f2942] hover:bg-[#EE7600] px-3 py-2 text-xs font-semibold text-white transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0f2942]"
                      >
                        View Details
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </main>
  );
}

"use client";

import { BICOL_PROVINCES, type BicolProduct } from "@/data/products";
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
      ? "Showing 0 matching products"
      : `Showing ${products.length} authentic Bicol ${products.length === 1 ? "product" : "products"}`;

  return (
    <main id="directory-grid" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10 flex-1 w-full scroll-mt-20">
      {/* Filter Status Bar */}
      <div className="rounded-2xl bg-white/90 backdrop-blur-md border border-white/60 shadow-md px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h2 className="text-xl sm:text-2xl font-extrabold text-[#022658]">
            Bicol Best-Made Products Directory
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 mt-0.5" aria-live="polite">
            {summaryText}
          </p>
        </div>

        {/* Province Dropdown Filter */}
        <div className="flex items-center gap-2.5">
          <label
            htmlFor="province-select"
            className="text-xs font-bold uppercase tracking-wider text-[#022658]"
          >
            Province:
          </label>
          <select
            id="province-select"
            value={selectedProvince}
            onChange={(e) => onProvinceChange(e.target.value)}
            className="rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-xs sm:text-sm font-semibold text-[#022658] focus:border-[#EE7600] focus:outline-none focus:ring-2 focus:ring-[#EE7600]/30 cursor-pointer"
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
        <div className="rounded-2xl bg-white/95 backdrop-blur-md border border-slate-200 p-10 text-center my-6 shadow-md">
          <div className="mx-auto h-14 w-14 rounded-2xl bg-[#FBE6BF] text-[#022658] flex items-center justify-center font-extrabold text-xl mb-3">
            ?
          </div>
          <h3 className="text-lg font-bold text-[#022658]">No matching Bicol products found</h3>
          <p className="text-sm text-slate-600 mt-1 max-w-md mx-auto">
            Try adjusting your search keyword, switching categories, or viewing all six Bicol provinces.
          </p>
          <button
            type="button"
            onClick={onResetFilters}
            className="mt-5 rounded-xl bg-[#EE7600] hover:bg-[#d96b00] px-5 py-2.5 text-sm font-bold text-white transition cursor-pointer"
          >
            Reset All Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((item) => {
            const isSaved = savedIds.has(item.id);

            return (
              <article
                key={item.id}
                className="group rounded-2xl bg-white/95 backdrop-blur-sm border border-white/70 hover:border-[#EE7600] shadow-md hover:shadow-xl transition-all duration-200 flex flex-col justify-between overflow-hidden"
              >
                <div className="p-5 pb-4">
                  <div className="flex items-start justify-between gap-3">
                    <div className="h-14 w-14 shrink-0 rounded-2xl overflow-hidden shadow-xs group-hover:scale-105 transition">
                      <CraftIcon icon={item.icon} />
                    </div>
                    <div className="flex flex-col items-end gap-1.5">
                      <span className="inline-flex items-center gap-1 rounded-full bg-[#F5A800] px-2.5 py-0.5 text-[11px] font-extrabold text-[#022658]">
                        {item.province}
                      </span>
                      {item.featured && (
                        <span className="inline-flex items-center rounded-full bg-[#EE7600] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
                          Oragon Pick
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="mt-4 flex items-center justify-between gap-2">
                    <span className="inline-block rounded-lg bg-[#FBE6BF] px-2.5 py-1 text-[11px] font-bold text-[#022658]">
                      {item.category}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-[#022658]">
                      <span className="text-[#F5A800] text-sm" aria-hidden="true">
                        ★
                      </span>{" "}
                      {item.rating}
                    </span>
                  </div>

                  <h3 className="mt-3 text-lg font-extrabold text-[#022658] group-hover:text-[#EE7600] transition leading-snug">
                    {item.name}
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm text-slate-600 line-clamp-3 leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="px-5 py-4 bg-[#F8FAFC]/90 border-t border-slate-100 flex items-center justify-between gap-3">
                  <div>
                    <span className="block text-[10px] font-bold uppercase tracking-wider text-slate-400">
                      Est. Price
                    </span>
                    <span className="text-sm font-extrabold text-[#022658]">{item.price}</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onToggleSave(item.id)}
                      aria-label={isSaved ? `Remove ${item.name} from Pasalubong List` : `Bookmark ${item.name}`}
                      aria-pressed={isSaved}
                      className={`rounded-xl p-2.5 border transition cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#022658] ${
                        isSaved
                          ? "bg-[#FBE6BF] border-[#F5A800] text-[#EE7600]"
                          : "bg-white border-slate-200 text-slate-500 hover:text-[#022658] hover:border-[#022658]/30"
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
                      className="rounded-xl bg-[#022658] hover:bg-[#EE7600] px-3.5 py-2.5 text-xs font-bold text-white transition cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#022658]"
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
    </main>
  );
}

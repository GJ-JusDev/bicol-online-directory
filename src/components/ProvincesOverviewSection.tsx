"use client";

import { BICOL_PROVINCE_DETAILS, type BicolProvinceInfo } from "@/data/provinces";

interface ProvincesOverviewSectionProps {
  selectedProvince: string;
  provinceCounts: Record<string, number>;
  onBrowseProvince: (province: string) => void;
  onResetProvince: () => void;
  onOpenOverview: (provinceInfo: BicolProvinceInfo) => void;
}

export function ProvincesOverviewSection({
  selectedProvince,
  provinceCounts,
  onBrowseProvince,
  onResetProvince,
  onOpenOverview,
}: ProvincesOverviewSectionProps) {
  return (
    <section
      id="provinces-overview"
      aria-labelledby="provinces-overview-heading"
      className="bg-white border-t border-slate-200 py-12 sm:py-16 w-full scroll-mt-16"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Clean Editorial Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-slate-200">
          <div>
            <h2
              id="provinces-overview-heading"
              className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0f2942]"
            >
              Browse by province
            </h2>
            <p className="mt-1 text-sm sm:text-base text-slate-600">
              Select a province to see local products, shops, and services.
            </p>
          </div>

          <button
            type="button"
            onClick={onResetProvince}
            className={`self-start sm:self-end shrink-0 rounded-md border px-3.5 py-2 text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
              selectedProvince === "All"
                ? "border-[#0f2942] bg-[#0f2942] text-white"
                : "border-slate-300 bg-white hover:bg-slate-50 text-[#0f2942]"
            }`}
          >
            All 6 Provinces
          </button>
        </div>

        {/* 3x2 Grid of Clean Province Cards */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {BICOL_PROVINCE_DETAILS.map((prov) => {
            const count = provinceCounts[prov.name] ?? 0;
            const isSelected = selectedProvince === prov.name;

            return (
              <article
                key={prov.name}
                className={`rounded-lg bg-white p-5 sm:p-6 flex flex-col justify-between transition-colors border ${
                  isSelected
                    ? "border-[#EE7600] ring-1 ring-[#EE7600]"
                    : "border-slate-200 hover:border-slate-300"
                }`}
              >
                <div>
                  {/* Top Row: Province Name + Quiet Listing Count */}
                  <div className="flex items-baseline justify-between gap-3">
                    <h3 className="text-lg font-bold text-[#0f2942]">{prov.name}</h3>
                    <span className="shrink-0 text-xs font-medium text-slate-500">
                      {count} {count === 1 ? "listing" : "listings"}
                    </span>
                  </div>

                  {/* Factual Key Towns */}
                  <p className="mt-1 text-xs text-slate-500">
                    {prov.capitalAndHubs.join(", ")}
                  </p>

                  {/* Plain Comma-Separated Specialties */}
                  <p className="mt-3 text-sm text-slate-700 leading-relaxed">
                    {prov.specialties.join(", ")}
                  </p>
                </div>

                {/* Simplified Card Footer */}
                <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => onBrowseProvince(prov.name)}
                    className="inline-flex items-center gap-1 rounded-md text-xs sm:text-sm font-semibold text-[#EE7600] hover:text-[#d96b00] transition-colors cursor-pointer"
                  >
                    <span>Browse products</span>
                    <span aria-hidden="true">→</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => onOpenOverview(prov)}
                    className="text-xs sm:text-sm font-medium text-slate-600 hover:text-[#0f2942] transition-colors cursor-pointer"
                  >
                    Overview
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

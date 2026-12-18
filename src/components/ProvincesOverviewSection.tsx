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
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-8 sm:pb-10 w-full scroll-mt-24"
    >
      <div className="rounded-3xl bg-white/90 backdrop-blur-md border border-white/70 shadow-xl p-6 sm:p-8 lg:p-10">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-6 border-b border-[#022658]/10">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#022658] px-3.5 py-1.5 text-[11px] sm:text-xs font-bold tracking-wide text-[#FBE6BF] shadow-xs mb-3">
              <span className="h-2 w-2 rounded-full bg-[#F5A800]" aria-hidden="true" />
              REGION V • BICOL REGION OVERVIEW
            </div>
            <h2
              id="provinces-overview-heading"
              className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-[#022658]"
            >
              Explore All 6 Provinces of Bicol
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-[#022658]/80 leading-relaxed">
              Discover the signature delicacies, indigenous crafts, heritage towns, and homegrown enterprises across Region V. Select any province to filter its local products and businesses.
            </p>
          </div>

          <button
            type="button"
            onClick={onResetProvince}
            className={`self-start lg:self-end shrink-0 rounded-full px-4 py-2 text-xs sm:text-sm font-bold transition cursor-pointer ${
              selectedProvince === "All"
                ? "bg-[#EE7600] text-white shadow-xs"
                : "bg-white hover:bg-[#FBE6BF] text-[#022658] border border-[#022658]/20"
            }`}
          >
            All 6 Provinces
          </button>
        </div>

        {/* 3x2 Grid of Province Cards */}
        <div className="mt-7 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {BICOL_PROVINCE_DETAILS.map((prov) => {
            const count = provinceCounts[prov.name] ?? 0;
            const isSelected = selectedProvince === prov.name;

            return (
              <article
                key={prov.name}
                className={`rounded-2xl bg-white p-5 sm:p-6 flex flex-col justify-between transition-all duration-200 border ${
                  isSelected
                    ? "border-[#EE7600] ring-2 ring-[#EE7600]/35 shadow-lg"
                    : "border-slate-200 hover:border-[#EE7600]/60 shadow-sm hover:shadow-md"
                }`}
              >
                <div>
                  {/* Top Row: Province Name + Listing Count Badge */}
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="text-xl font-extrabold text-[#022658]">{prov.name}</h3>
                      <p className="text-xs font-bold text-[#EE7600] mt-0.5">{prov.tagline}</p>
                    </div>
                    <span className="shrink-0 rounded-full bg-[#F5A800] px-2.5 py-1 text-[11px] font-extrabold text-[#022658]">
                      {count} {count === 1 ? "Listing" : "Listings"}
                    </span>
                  </div>

                  {/* Capital & Key Hubs */}
                  <div className="mt-3.5">
                    <span className="block text-[10px] font-bold uppercase tracking-wider text-slate-400">
                      Capital &amp; Key Hubs
                    </span>
                    <p className="text-xs sm:text-sm font-medium text-slate-700 mt-0.5">
                      {prov.capitalAndHubs.join(", ")}
                    </p>
                  </div>

                  {/* Top Specialties Pills */}
                  <div className="mt-4">
                    <span className="block text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1.5">
                      Signature Specialties
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {prov.specialties.slice(0, 4).map((item) => (
                        <span
                          key={item}
                          className="inline-block rounded-lg bg-[#FBE6BF] px-2.5 py-1 text-[11px] font-bold text-[#022658]"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Card Actions */}
                <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between gap-2.5">
                  <button
                    type="button"
                    onClick={() => onOpenOverview(prov)}
                    className="rounded-xl bg-slate-100 hover:bg-slate-200 px-3.5 py-2.5 text-xs font-bold text-[#022658] transition cursor-pointer"
                  >
                    Province Overview
                  </button>
                  <button
                    type="button"
                    onClick={() => onBrowseProvince(prov.name)}
                    className="rounded-xl bg-[#022658] hover:bg-[#EE7600] px-3.5 py-2.5 text-xs font-bold text-white transition cursor-pointer inline-flex items-center gap-1"
                  >
                    <span>Browse Products</span>
                    <span aria-hidden="true">→</span>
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

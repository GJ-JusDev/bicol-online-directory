"use client";

import type { BicolProvinceInfo } from "@/data/provinces";
import { ModalDialog } from "@/components/ModalDialog";

interface ProvinceOverviewModalProps {
  provinceInfo: BicolProvinceInfo | null;
  listingCount: number;
  onClose: () => void;
  onViewListings: (provinceName: string) => void;
}

export function ProvinceOverviewModal({
  provinceInfo,
  listingCount,
  onClose,
  onViewListings,
}: ProvinceOverviewModalProps) {
  return (
    <ModalDialog
      isOpen={provinceInfo !== null}
      onClose={onClose}
      labelledBy="province-modal-title"
      maxWidthClass="max-w-xl"
    >
      {provinceInfo && (
        <div>
          {/* Top Navy Header */}
          <div className="bg-[#022658] px-5 sm:px-6 py-5 flex items-start justify-between gap-4 text-white">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-[#F5A800] px-2.5 py-0.5 text-xs font-extrabold text-[#022658]">
                  Region V • Bicol
                </span>
                <span className="rounded-full bg-white/15 px-2.5 py-0.5 text-xs font-semibold text-[#FBE6BF]">
                  {listingCount} {listingCount === 1 ? "Listing" : "Listings"} in Directory
                </span>
              </div>
              <h1 id="province-modal-title" className="mt-2 text-xl sm:text-2xl font-extrabold text-white">
                {provinceInfo.name}
              </h1>
              <p className="text-xs sm:text-sm font-semibold text-[#F5A800] mt-0.5">
                {provinceInfo.tagline}
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close province overview"
              className="rounded-xl bg-white/10 hover:bg-white/20 p-2 text-white transition cursor-pointer shrink-0"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Body */}
          <div className="p-5 sm:p-6 space-y-5 max-h-[75dvh] overflow-y-auto">
            <div>
              <h2 className="text-xs font-bold uppercase tracking-wider text-[#022658] mb-1.5">
                Regional Overview
              </h2>
              <p className="text-sm text-slate-700 leading-relaxed">{provinceInfo.overview}</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div className="rounded-xl bg-[#F8FAFC] border border-slate-200 p-3.5">
                <span className="block text-[11px] font-bold uppercase tracking-wider text-[#022658]">
                  Capital &amp; Key Municipalities
                </span>
                <p className="mt-1 text-xs sm:text-sm font-medium text-slate-700">
                  {provinceInfo.capitalAndHubs.join(" • ")}
                </p>
              </div>
              <div className="rounded-xl bg-[#FBE6BF]/45 border border-[#F5A800]/40 p-3.5">
                <span className="block text-[11px] font-bold uppercase tracking-wider text-[#022658]">
                  Top Industries &amp; Categories
                </span>
                <p className="mt-1 text-xs sm:text-sm font-medium text-[#022658]">
                  {provinceInfo.topIndustries.join(" • ")}
                </p>
              </div>
            </div>

            <div>
              <h2 className="text-xs font-bold uppercase tracking-wider text-[#022658] mb-2">
                Signature Bicolano Specialties
              </h2>
              <div className="flex flex-wrap gap-2">
                {provinceInfo.specialties.map((spec) => (
                  <span
                    key={spec}
                    className="rounded-lg bg-[#FBE6BF] px-3 py-1.5 text-xs font-bold text-[#022658]"
                  >
                    {spec}
                  </span>
                ))}
              </div>
            </div>

            {/* Modal Actions */}
            <div className="pt-2 flex flex-col sm:flex-row items-center justify-end gap-3 border-t border-slate-100">
              <button
                type="button"
                onClick={onClose}
                className="w-full sm:w-auto rounded-xl bg-slate-100 hover:bg-slate-200 px-5 py-3 text-sm font-semibold text-[#022658] transition cursor-pointer"
              >
                Close
              </button>
              <button
                type="button"
                onClick={() => onViewListings(provinceInfo.name)}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-[#EE7600] hover:bg-[#d96b00] px-5 py-3 text-sm font-bold text-white shadow-sm transition cursor-pointer"
              >
                <span>View All {provinceInfo.name} Listings</span>
                <span aria-hidden="true">→</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </ModalDialog>
  );
}

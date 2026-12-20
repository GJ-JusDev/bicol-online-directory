"use client";

/**
 * Legacy optional modal variant for Province Overview (superseded by /provinces/[slug]).
 */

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
          {/* Top Header */}
          <div className="bg-[#0f2942] px-5 sm:px-6 py-5 flex items-start justify-between gap-4 text-white">
            <div>
              <p className="text-xs font-medium text-slate-300">
                Region V · {listingCount} {listingCount === 1 ? "listing" : "listings"}
              </p>
              <h1 id="province-modal-title" className="mt-1 text-xl sm:text-2xl font-bold text-white">
                {provinceInfo.name}
              </h1>
              <p className="text-xs sm:text-sm text-slate-300 mt-0.5">
                {provinceInfo.capitalAndHubs.join(", ")}
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close province overview"
              className="rounded-md bg-white/10 hover:bg-white/20 p-2 text-white transition cursor-pointer shrink-0"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Body */}
          <div className="p-5 sm:p-6 space-y-5 max-h-[75dvh] overflow-y-auto">
            <div>
              <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1.5">
                Overview
              </h2>
              <p className="text-sm text-slate-700 leading-relaxed">{provinceInfo.overview}</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div className="rounded-lg bg-slate-50 border border-slate-200 p-3.5">
                <span className="block text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                  Key Towns &amp; Cities
                </span>
                <p className="mt-1 text-xs sm:text-sm font-medium text-[#0f2942]">
                  {provinceInfo.capitalAndHubs.join(", ")}
                </p>
              </div>
              <div className="rounded-lg bg-slate-50 border border-slate-200 p-3.5">
                <span className="block text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                  Main Categories
                </span>
                <p className="mt-1 text-xs sm:text-sm font-medium text-[#0f2942]">
                  {provinceInfo.topIndustries.join(", ")}
                </p>
              </div>
            </div>

            <div>
              <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1.5">
                Local Specialties
              </h2>
              <p className="text-sm text-slate-700">
                {provinceInfo.specialties.join(", ")}
              </p>
            </div>

            {/* Modal Actions */}
            <div className="pt-3 flex flex-col sm:flex-row items-center justify-end gap-3 border-t border-slate-100">
              <button
                type="button"
                onClick={onClose}
                className="w-full sm:w-auto rounded-md border border-slate-300 bg-white hover:bg-slate-50 px-4 py-2.5 text-sm font-medium text-[#0f2942] transition cursor-pointer"
              >
                Close
              </button>
              <button
                type="button"
                onClick={() => onViewListings(provinceInfo.name)}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 rounded-md bg-[#EE7600] hover:bg-[#d96b00] px-5 py-2.5 text-sm font-semibold text-white transition cursor-pointer"
              >
                <span>View {provinceInfo.name} Listings</span>
                <span aria-hidden="true">→</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </ModalDialog>
  );
}

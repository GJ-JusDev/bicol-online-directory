"use client";

import type { BicolProduct } from "@/data/products";
import { CraftIcon } from "@/components/CraftIcon";
import { ModalDialog } from "@/components/ModalDialog";

interface ProductDetailModalProps {
  product: BicolProduct | null;
  isSaved: boolean;
  onClose: () => void;
  onToggleSave: (productId: number) => void;
}

export function ProductDetailModal({
  product,
  isSaved,
  onClose,
  onToggleSave,
}: ProductDetailModalProps) {
  return (
    <ModalDialog
      isOpen={product !== null}
      onClose={onClose}
      labelledBy="detail-modal-title"
      maxWidthClass="max-w-xl"
    >
      {product && (
        <div>
          {/* Top Cream Banner */}
          <div className="bg-[#FBE6BF] px-5 sm:px-6 py-5 flex items-start justify-between gap-4 border-b border-[#F5A800]/30">
            <div className="flex items-center gap-3.5">
              <div className="h-14 w-14 shrink-0 rounded-2xl bg-white p-2 shadow-xs border border-[#F5A800]/40 flex items-center justify-center">
                <CraftIcon icon={product.icon} />
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-[#F5A800] px-2.5 py-0.5 text-xs font-extrabold text-[#022658]">
                    {product.province}, Bicol
                  </span>
                  <span className="rounded-full bg-[#022658] px-2.5 py-0.5 text-xs font-semibold text-[#FBE6BF]">
                    {product.category}
                  </span>
                </div>
                <h1 id="detail-modal-title" className="mt-1.5 text-lg sm:text-xl font-extrabold text-[#022658]">
                  {product.name}
                </h1>
              </div>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close product details"
              className="rounded-xl bg-white/80 hover:bg-white p-2 text-[#022658] transition cursor-pointer shrink-0"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Body */}
          <div className="p-5 sm:p-6 space-y-5 max-h-[75dvh] overflow-y-auto">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-slate-100">
              <div>
                <span className="text-xs uppercase font-bold tracking-wider text-slate-400">
                  Typical Price Range
                </span>
                <p className="text-lg font-extrabold text-[#EE7600]">{product.price}</p>
              </div>
              <div className="text-left sm:text-right">
                <span className="text-xs uppercase font-bold tracking-wider text-slate-400">
                  Community Rating
                </span>
                <p className="text-sm font-bold text-[#022658]">
                  ★ {product.rating} / 5.0 (Verified Bicol Craft)
                </p>
              </div>
            </div>

            <div>
              <h2 className="text-xs font-bold uppercase tracking-wider text-[#022658] mb-1">
                About This Bicol Specialty
              </h2>
              <p className="text-sm text-slate-700 leading-relaxed">{product.description}</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div className="rounded-xl bg-[#F8FAFC] border border-slate-200 p-3.5">
                <span className="block text-[11px] font-bold uppercase tracking-wider text-[#022658]">
                  Notable Makers / Origin
                </span>
                <p className="mt-1 text-xs sm:text-sm font-medium text-slate-700">{product.maker}</p>
              </div>
              <div className="rounded-xl bg-[#FBE6BF]/45 border border-[#F5A800]/40 p-3.5">
                <span className="block text-[11px] font-bold uppercase tracking-wider text-[#022658]">
                  Where to Buy in Bicol
                </span>
                <p className="mt-1 text-xs sm:text-sm font-medium text-[#022658]">
                  {product.whereToBuy}
                </p>
              </div>
            </div>

            {/* Modal Actions */}
            <div className="pt-2 flex flex-col sm:flex-row items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => onToggleSave(product.id)}
                className={`w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-bold shadow-sm transition cursor-pointer ${
                  isSaved
                    ? "bg-[#FBE6BF] hover:bg-[#f7dba6] text-[#022658]"
                    : "bg-[#EE7600] hover:bg-[#d96b00] text-white"
                }`}
              >
                {isSaved ? "✓ Saved in Pasalubong List" : "Save to Pasalubong List"}
              </button>
              <button
                type="button"
                onClick={onClose}
                className="w-full sm:w-auto rounded-xl bg-slate-100 hover:bg-slate-200 px-5 py-3 text-sm font-semibold text-[#022658] transition cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </ModalDialog>
  );
}

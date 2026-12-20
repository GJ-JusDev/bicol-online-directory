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
  const formattedHours =
    product?.hours && product.hours !== "Unconfirmed"
      ? product.hours
      : "Hours not listed";

  return (
    <ModalDialog
      isOpen={product !== null}
      onClose={onClose}
      labelledBy="detail-modal-title"
      maxWidthClass="max-w-xl"
    >
      {product && (
        <div>
          {/* Top Banner */}
          <div className="bg-[#0f2942] px-5 sm:px-6 py-5 flex items-start justify-between gap-4 text-white">
            <div className="flex items-center gap-3.5">
              <div className="h-12 w-12 shrink-0 rounded-md bg-white p-1.5 flex items-center justify-center">
                <CraftIcon icon={product.icon} />
              </div>
              <div>
                <p className="text-xs font-medium text-slate-300">
                  {product.province} · {product.category}
                </p>
                <h1 id="detail-modal-title" className="mt-1 text-lg sm:text-xl font-bold text-white">
                  {product.name}
                </h1>
              </div>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close product details"
              className="rounded-md bg-white/10 hover:bg-white/20 p-2 text-white transition cursor-pointer shrink-0"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Body */}
          <div className="p-5 sm:p-6 space-y-5 max-h-[75dvh] overflow-y-auto">
            {(product.price || product.rating || product.hours) && (
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-100">
                {product.price ? (
                  <div>
                    <span className="text-xs uppercase font-semibold tracking-wider text-slate-400">
                      Price Range
                    </span>
                    <p className="text-lg font-bold text-[#EE7600]">{product.price}</p>
                  </div>
                ) : (
                  <div>
                    <span className="text-xs uppercase font-semibold tracking-wider text-slate-400">
                      Operating Hours
                    </span>
                    <p className="text-sm font-semibold text-[#0f2942] mt-0.5">{formattedHours}</p>
                  </div>
                )}

                {product.rating && (
                  <div className="text-left sm:text-right">
                    <span className="text-xs uppercase font-semibold tracking-wider text-slate-400">
                      Rating
                    </span>
                    <p className="text-sm font-bold text-[#0f2942]">
                      ★ {product.rating} / 5.0
                    </p>
                  </div>
                )}
              </div>
            )}

            <div>
              <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1">
                Details
              </h2>
              <p className="text-sm text-slate-700 leading-relaxed">{product.description}</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div className="rounded-md bg-slate-50 border border-slate-200 p-3.5">
                <span className="block text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                  {product.address ? "Business" : "Maker / Origin"}
                </span>
                <p className="mt-1 text-xs sm:text-sm font-medium text-[#0f2942]">{product.maker}</p>
              </div>
              <div className="rounded-md bg-slate-50 border border-slate-200 p-3.5">
                <span className="block text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                  {product.address ? "Address" : "Where to Buy"}
                </span>
                <p className="mt-1 text-xs sm:text-sm font-medium text-[#0f2942]">
                  {product.address ?? product.whereToBuy}
                </p>
              </div>
            </div>

            {/* Modal Actions */}
            <div className="pt-2 flex flex-col sm:flex-row items-center justify-end gap-3 border-t border-slate-100">
              <button
                type="button"
                onClick={() => onToggleSave(product.id)}
                className={`w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-md px-5 py-2.5 text-sm font-semibold transition cursor-pointer ${
                  isSaved
                    ? "bg-[#FBE6BF] hover:bg-[#f7dba6] text-[#0f2942]"
                    : "bg-[#EE7600] hover:bg-[#d96b00] text-white"
                }`}
              >
                {isSaved ? "✓ Saved in Pasalubong List" : "Save to Pasalubong List"}
              </button>
              <button
                type="button"
                onClick={onClose}
                className="w-full sm:w-auto rounded-md border border-slate-300 bg-white hover:bg-slate-50 px-5 py-2.5 text-sm font-medium text-[#0f2942] transition cursor-pointer"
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

"use client";

/**
 * Legacy optional modal variant for the Pasalubong List (superseded by /pasalubong-list).
 */

import type { BicolProduct } from "@/data/products";
import { ModalDialog } from "@/components/ModalDialog";

interface PasalubongListModalProps {
  isOpen: boolean;
  savedProducts: BicolProduct[];
  onClose: () => void;
  onRemoveItem: (productId: number) => void;
  onCopyList: () => void;
}

export function PasalubongListModal({
  isOpen,
  savedProducts,
  onClose,
  onRemoveItem,
  onCopyList,
}: PasalubongListModalProps) {
  return (
    <ModalDialog
      isOpen={isOpen}
      onClose={onClose}
      labelledBy="saved-modal-title"
      maxWidthClass="max-w-lg"
    >
      <div>
        <div className="bg-[#022658] px-6 py-4 flex items-center justify-between text-white">
          <div className="flex items-center gap-2.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[#F5A800]" aria-hidden="true" />
            <h1 id="saved-modal-title" className="text-lg font-extrabold">
              My Bicol Pasalubong List
            </h1>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close saved list"
            className="rounded-xl bg-white/10 hover:bg-white/20 p-2 text-white transition cursor-pointer"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="p-6">
          <div className="space-y-3 max-h-80 overflow-y-auto">
            {savedProducts.length === 0 ? (
              <div className="rounded-xl bg-[#FBE6BF]/45 border border-[#F5A800]/30 p-6 text-center">
                <p className="text-sm font-bold text-[#022658]">Your Pasalubong List is empty</p>
                <p className="text-xs text-[#022658]/75 mt-1">
                  Click the bookmark icon on any Bicol product card to save items for your trip.
                </p>
              </div>
            ) : (
              savedProducts.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between gap-3 rounded-xl bg-[#F8FAFC] border border-slate-200 p-3"
                >
                  <div>
                    <span className="inline-block rounded bg-[#F5A800] px-2 py-0.5 text-[10px] font-extrabold text-[#022658]">
                      {item.province}
                    </span>
                    <h2 className="text-sm font-bold text-[#022658] mt-1">{item.name}</h2>
                    <span className="text-xs font-semibold text-[#EE7600]">
                      {item.price ?? item.category}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => onRemoveItem(item.id)}
                    className="rounded-lg bg-white hover:bg-red-50 border border-slate-200 px-2.5 py-1.5 text-xs font-semibold text-slate-600 hover:text-red-600 cursor-pointer shrink-0"
                  >
                    Remove
                  </button>
                </div>
              ))
            )}
          </div>

          <div className="mt-6 pt-4 border-t border-slate-100 flex flex-wrap justify-between items-center gap-3">
            <button
              type="button"
              onClick={onCopyList}
              className="rounded-xl bg-[#FBE6BF] hover:bg-[#f7dba6] px-4 py-2.5 text-xs sm:text-sm font-bold text-[#022658] transition cursor-pointer"
            >
              Copy List to Clipboard
            </button>
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl bg-[#022658] hover:bg-[#033478] px-5 py-2.5 text-xs sm:text-sm font-semibold text-white transition cursor-pointer"
            >
              Done
            </button>
          </div>
        </div>
      </div>
    </ModalDialog>
  );
}

"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import { INITIAL_BICOL_PRODUCTS, type BicolProduct } from "@/data/products";
import { usePasalubong } from "@/context/PasalubongContext";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { CraftIcon } from "@/components/CraftIcon";
import { Toast } from "@/components/Toast";

function SavedItemImage({ item }: { item: BicolProduct }) {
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
        alt={item.bestSeller.name}
        width={400}
        height={300}
        onError={() => setHasError(true)}
        className="h-full w-full object-cover"
      />
    </div>
  );
}

export function PasalubongPageClient() {
  const router = useRouter();
  const { savedIds, isHydrated, removeItem, clearAll } = usePasalubong();
  const [confirmClear, setConfirmClear] = useState(false);
  const [toastMessage, setToastMessage] = useState("");
  const [toastVisible, setToastVisible] = useState(false);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setToastVisible(true);
    setTimeout(() => setToastVisible(false), 2600);
  };

  const savedProducts = useMemo(
    () => INITIAL_BICOL_PRODUCTS.filter((item) => savedIds.has(item.id)),
    [savedIds]
  );

  const handleCopyList = async () => {
    if (savedProducts.length === 0) return;
    const lines = [
      "My Bicol Pasalubong List:",
      ...savedProducts.map(
        (item) =>
          `• ${item.bestSeller.name} — ${item.name} (${item.province}) · ${item.bestSeller.price}`
      ),
    ];
    const text = lines.join("\n");

    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        showToast("Pasalubong list copied to clipboard");
        return;
      }
    } catch {
      // Fallback below
    }

    const textArea = document.createElement("textarea");
    textArea.value = text;
    textArea.style.position = "fixed";
    textArea.style.left = "-9999px";
    document.body.appendChild(textArea);
    textArea.select();
    try {
      document.execCommand("copy");
      showToast("Pasalubong list copied to clipboard");
    } catch {
      showToast("Copied!");
    }
    document.body.removeChild(textArea);
  };

  const handleClearAll = () => {
    clearAll();
    setConfirmClear(false);
    showToast("Cleared Pasalubong List");
  };

  return (
    <div className="min-h-dvh flex flex-col bg-slate-50">
      <Navbar mode="subpage" />

      <main className="flex-1 w-full bg-slate-50 py-10 sm:py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-6">
            <Link
              href="/#directory-grid"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-[#0f2942] transition-colors"
            >
              <span aria-hidden="true">←</span>
              <span>Back to directory</span>
            </Link>
          </div>

          {/* Clean Light Header */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-slate-200 mb-8">
            <div>
              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0f2942]">
                Pasalubong List
              </h1>
              <p className="mt-1 text-sm sm:text-base text-slate-600">
                Saved items you plan to buy or visit.{" "}
                <span className="text-slate-500">
                  ({savedProducts.length} {savedProducts.length === 1 ? "saved item" : "saved items"})
                </span>
              </p>
            </div>

            {savedProducts.length > 0 && (
              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <button
                  type="button"
                  onClick={handleCopyList}
                  className="rounded-md border border-slate-300 bg-white hover:bg-slate-50 px-3.5 py-2 text-xs sm:text-sm font-semibold text-[#0f2942] transition-colors cursor-pointer"
                >
                  Copy list
                </button>

                {!confirmClear ? (
                  <button
                    type="button"
                    onClick={() => setConfirmClear(true)}
                    className="text-xs sm:text-sm font-medium text-slate-500 hover:text-red-600 px-1 py-2 transition-colors cursor-pointer"
                  >
                    Clear all
                  </button>
                ) : (
                  <div className="inline-flex items-center gap-2 text-xs">
                    <button
                      type="button"
                      onClick={handleClearAll}
                      className="font-semibold text-red-600 hover:underline cursor-pointer"
                    >
                      Confirm clear
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmClear(false)}
                      className="text-slate-500 hover:text-[#0f2942] cursor-pointer"
                    >
                      Cancel
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Saved Items Grid or Empty State */}
          {!isHydrated ? (
            <div className="rounded-md bg-white border border-slate-200 p-8 text-center text-sm text-slate-500">
              Loading saved items...
            </div>
          ) : savedProducts.length === 0 ? (
            <div className="rounded-md bg-white border border-slate-200 p-10 text-center max-w-lg mx-auto">
              <p className="text-base font-bold text-[#0f2942]">
                Your pasalubong list is empty.
              </p>
              <Link
                href="/"
                className="mt-5 inline-flex items-center justify-center rounded-md bg-[#0f2942] hover:bg-[#193b5c] px-5 py-2.5 text-sm font-semibold text-white transition-colors"
              >
                Browse products
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {savedProducts.map((item) => (
                <article
                  key={item.id}
                  className="rounded-md bg-white border border-slate-200 flex flex-col justify-between overflow-hidden"
                >
                  <div>
                    <Link href={`/stores/${item.slug}`} className="block">
                      <SavedItemImage item={item} />
                    </Link>

                    <div className="p-4">
                      <p className="text-xs text-slate-500 font-medium truncate">
                        {item.province} · {item.name}
                      </p>
                      <h2 className="mt-1.5 text-base font-bold text-[#0f2942] leading-snug">
                        {item.bestSeller.name}
                      </h2>
                      <p className="mt-1 text-sm font-bold text-[#EE7600]">
                        {item.bestSeller.price}
                      </p>
                    </div>
                  </div>

                  <div className="px-4 py-3 border-t border-slate-100 flex items-center justify-between gap-3">
                    <Link
                      href={`/stores/${item.slug}`}
                      className="text-xs font-semibold text-[#0f2942] hover:text-[#EE7600] transition-colors"
                    >
                      View store →
                    </Link>

                    <button
                      type="button"
                      onClick={() => {
                        removeItem(item.id);
                        showToast(`Removed "${item.name}"`);
                      }}
                      className="rounded-md border border-slate-300 bg-white hover:bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-700 hover:text-red-600 transition-colors cursor-pointer"
                    >
                      Remove
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </main>

      <Footer
        onSelectProvince={(province) => {
          router.push(`/?province=${encodeURIComponent(province)}#directory-grid`);
        }}
      />

      <Toast message={toastMessage} visible={toastVisible} />
    </div>
  );
}

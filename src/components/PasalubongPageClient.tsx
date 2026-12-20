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
      <div className="w-full sm:w-28 h-24 rounded-md bg-slate-100 border border-border text-slate-400 flex flex-col items-center justify-center gap-1 px-2 text-center shrink-0">
        <div className="h-7 w-7 rounded-md overflow-hidden opacity-85">
          <CraftIcon icon={item.icon} />
        </div>
        <span className="text-[10px] font-medium text-slate-500 leading-tight">Photo coming soon</span>
      </div>
    );
  }

  return (
    <div className="w-full sm:w-28 h-24 overflow-hidden rounded-md bg-slate-100 border border-border shrink-0">
      <img
        src={imgSrc}
        alt={item.bestSeller.name}
        width={112}
        height={96}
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
          `• ${item.bestSeller.name}, ${item.name} (${item.province}) · ${item.bestSeller.price}`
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
    <div className="min-h-screen flex flex-col bg-surface">
      <Navbar mode="subpage" />

      <main className="min-h-[calc(100vh-4rem)] w-full bg-surface/50 pt-4 pb-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-4">
            <Link
              href="/#directory-grid"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-primary transition-colors"
            >
              <span aria-hidden="true">←</span>
              <span>Back to directory</span>
            </Link>
          </div>

          {/* Clean Light Header */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 border-b border-border mb-6">
            <div>
              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-primary">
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
                  className="rounded-md border border-slate-300 bg-white hover:bg-surface px-3.5 py-2 text-xs sm:text-sm font-semibold text-primary transition-colors cursor-pointer"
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
                      className="text-slate-500 hover:text-primary cursor-pointer"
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
            <div className="rounded-md bg-white border border-border p-8 text-center text-sm text-slate-500">
              Loading saved items...
            </div>
          ) : savedProducts.length === 0 ? (
            <div className="rounded-md bg-white border border-border p-10 text-center max-w-lg mx-auto">
              <p className="text-base font-bold text-primary">
                Your pasalubong list is empty.
              </p>
              <Link
                href="/"
                className="mt-5 inline-flex items-center justify-center rounded-md bg-primary hover:bg-primary-hover px-5 py-2.5 text-sm font-semibold text-white transition-colors"
              >
                Browse products
              </Link>
            </div>
          ) : (
            <div className="flex flex-col gap-3">
              {savedProducts.map((item) => (
                <article
                  key={item.id}
                  className="flex flex-col sm:flex-row items-start sm:items-center gap-4 p-4 rounded-md border border-border bg-white"
                >
                  <Link href={`/stores/${item.slug}`} className="w-full sm:w-auto shrink-0">
                    <SavedItemImage item={item} />
                  </Link>

                  <div className="min-w-0 flex-1 w-full">
                    <p className="text-xs text-slate-500 truncate">
                      {item.province} · {item.name}
                    </p>
                    <h2 className="mt-0.5 text-base font-semibold text-primary truncate">
                      {item.bestSeller.name}
                    </h2>
                    <p className="mt-0.5 text-sm font-medium text-accent">
                      {item.bestSeller.price}
                    </p>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <Link
                      href={`/stores/${item.slug}`}
                      className="rounded-md border border-slate-300 bg-white px-3 py-1.5 text-sm font-medium text-primary hover:bg-surface transition-colors"
                    >
                      View store
                    </Link>

                    <button
                      type="button"
                      onClick={() => {
                        removeItem(item.id);
                        showToast(`Removed "${item.name}"`);
                      }}
                      className="rounded-md border border-slate-300 bg-white px-3 py-1.5 text-sm font-medium text-slate-600 hover:bg-surface hover:text-red-600 transition-colors cursor-pointer"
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

"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import type { BicolProduct, CatalogItem } from "@/data/products";
import { formatPhp, useCart } from "@/context/CartContext";
import {
  copyTextToClipboard,
  getFacebookShareUrl,
  getProductShareUrl,
} from "@/utils/share";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { CraftIcon } from "@/components/CraftIcon";
import { ModalDialog } from "@/components/ModalDialog";

interface StoreDetailClientProps {
  store: BicolProduct;
}

function StoreBannerImage({ store }: { store: BicolProduct }) {
  const [hasError, setHasError] = useState(false);
  const imgSrc = store.image || store.bestSeller.image;

  if (!imgSrc || hasError) {
    return (
      <div className="aspect-[16/9] sm:aspect-[21/9] w-full rounded-md bg-slate-100 border border-slate-200 text-slate-400 flex flex-col items-center justify-center gap-2 px-4 text-center">
        <div className="h-12 w-12 rounded-md overflow-hidden opacity-85">
          <CraftIcon icon={store.icon} />
        </div>
        <span className="text-xs font-medium text-slate-500">Photo coming soon</span>
      </div>
    );
  }

  return (
    <div className="aspect-[16/9] sm:aspect-[21/9] w-full overflow-hidden rounded-md bg-slate-100 border border-slate-200">
      <img
        src={imgSrc}
        alt={store.name}
        width={1200}
        height={514}
        onError={() => setHasError(true)}
        className="h-full w-full object-cover"
      />
    </div>
  );
}

function CatalogItemImage({
  item,
  store,
}: {
  item: CatalogItem;
  store: BicolProduct;
}) {
  const [hasError, setHasError] = useState(false);
  const imgSrc = item.image || (item.isBestSeller ? store.bestSeller.image : undefined) || store.image;

  if (!imgSrc || hasError) {
    return (
      <div className="aspect-[4/3] w-full max-w-sm rounded-md bg-slate-100 border border-slate-200 text-slate-400 flex flex-col items-center justify-center gap-2 px-4 text-center">
        <div className="h-10 w-10 rounded-md overflow-hidden opacity-85">
          <CraftIcon icon={store.icon} />
        </div>
        <span className="text-xs font-medium text-slate-500">Photo coming soon</span>
      </div>
    );
  }

  return (
    <div className="aspect-[4/3] w-full max-w-sm overflow-hidden rounded-md bg-slate-100 border border-slate-200">
      <img
        src={imgSrc}
        alt={item.name}
        width={400}
        height={300}
        onError={() => setHasError(true)}
        className="h-full w-full object-cover"
      />
    </div>
  );
}

export function StoreDetailClient({ store }: StoreDetailClientProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const highlightBestSeller = searchParams.get("highlight") === "best-seller";
  const sharedProductId = searchParams.get("product");
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});
  const [highlightedProductId, setHighlightedProductId] = useState<string | null>(null);
  const [copiedProductId, setCopiedProductId] = useState<string | null>(null);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [justAddedId, setJustAddedId] = useState<string | null>(null);
  const addedTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const copiedTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (!sharedProductId) return;
    const exists = store.catalog.some((item) => item.id === sharedProductId);
    if (!exists) return;

    let clearHighlightTimer: ReturnType<typeof setTimeout> | null = null;
    const rafId = requestAnimationFrame(() => {
      setExpandedIds((prev) => ({ ...prev, [sharedProductId]: true }));
      setHighlightedProductId(sharedProductId);

      const el = document.getElementById(`product-${sharedProductId}`);
      el?.scrollIntoView({ behavior: "smooth", block: "center" });

      clearHighlightTimer = setTimeout(() => {
        setHighlightedProductId(null);
      }, 2500);
    });

    return () => {
      cancelAnimationFrame(rafId);
      if (clearHighlightTimer) clearTimeout(clearHighlightTimer);
    };
  }, [sharedProductId, store.catalog]);

  const {
    carts,
    addItem,
    ensureItemInCart,
    updateQuantity,
    removeItem,
    getStoreCount,
    getStoreSubtotal,
  } = useCart();

  const storeCart = carts[store.slug];
  const storeCount = getStoreCount(store.slug);
  const storeSubtotal = getStoreSubtotal(store.slug);

  const formattedHours =
    store.hours && store.hours !== "Unconfirmed"
      ? store.hours
      : "Hours not listed";

  const sortedCatalog = [...store.catalog].sort((a, b) => {
    if (a.isBestSeller && !b.isBestSeller) return -1;
    if (!a.isBestSeller && b.isBestSeller) return 1;
    return 0;
  });

  const toggleItem = (id: string) => {
    setExpandedIds((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const handleAddToCart = (item: CatalogItem) => {
    const itemImg =
      item.image || (item.isBestSeller ? store.bestSeller.image : undefined) || store.image;

    addItem(
      { slug: store.slug, name: store.name, province: store.province },
      {
        productId: item.id,
        name: item.name,
        priceLabel: item.price,
        image: itemImg,
      }
    );

    setJustAddedId(item.id);
    if (addedTimerRef.current) {
      clearTimeout(addedTimerRef.current);
    }
    addedTimerRef.current = setTimeout(() => {
      setJustAddedId(null);
    }, 1800);
  };

  const handleOrderNow = (item: CatalogItem) => {
    const itemImg =
      item.image || (item.isBestSeller ? store.bestSeller.image : undefined) || store.image;

    ensureItemInCart(
      { slug: store.slug, name: store.name, province: store.province },
      {
        productId: item.id,
        name: item.name,
        priceLabel: item.price,
        image: itemImg,
      }
    );

    router.push(`/cart?store=${encodeURIComponent(store.slug)}&checkout=1`);
  };

  const handleCopyProductLink = async (productId: string) => {
    const url = getProductShareUrl(store.slug, productId);
    await copyTextToClipboard(url);
    setCopiedProductId(productId);
    if (copiedTimerRef.current) clearTimeout(copiedTimerRef.current);
    copiedTimerRef.current = setTimeout(() => setCopiedProductId(null), 2000);
  };

  const handleShareProductFacebook = (productId: string) => {
    const url = getProductShareUrl(store.slug, productId);
    window.open(getFacebookShareUrl(url), "_blank", "noopener,noreferrer");
  };

  return (
    <div className="min-h-dvh flex flex-col bg-slate-50">
      <Navbar mode="subpage" />

      <main className="flex-1 w-full bg-slate-50 py-10 sm:py-14">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-6 flex items-center justify-between gap-4">
            <Link
              href="/#directory-grid"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-[#0f2942] transition-colors"
            >
              <span aria-hidden="true">←</span>
              <span>Back to directory</span>
            </Link>

            {/* Store-Scoped Cart Button (follows this store only) */}
            <button
              type="button"
              onClick={() => setIsDrawerOpen(true)}
              className="inline-flex items-center gap-2 rounded-md border border-slate-300 bg-white hover:bg-slate-50 px-3.5 py-2 text-xs sm:text-sm font-semibold text-[#0f2942] transition-colors cursor-pointer"
            >
              <svg
                className="w-4 h-4 text-[#EE7600]"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-1.5 6h13"
                />
              </svg>
              <span>Store Cart ({storeCount})</span>
            </button>
          </div>

          {/* Store Header */}
          <section className="rounded-md bg-white border border-slate-200 p-6 sm:p-8">
            <StoreBannerImage store={store} />

            <div className="mt-6 flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-6 border-b border-slate-200">
              <div>
                <p className="text-xs font-semibold text-slate-500">
                  {store.province} · {store.category}
                  {store.rating ? ` · ★ ${store.rating}` : ""}
                </p>
                <h1 className="mt-1.5 text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0f2942]">
                  {store.name}
                </h1>
                <p className="mt-2 text-sm sm:text-base text-slate-600 leading-relaxed">
                  {store.description}
                </p>
              </div>

              <div className="shrink-0">
                <Link
                  href={`/?province=${encodeURIComponent(store.province)}#directory-grid`}
                  className="inline-flex items-center rounded-md border border-slate-300 bg-white hover:bg-slate-50 px-3.5 py-2 text-xs font-semibold text-[#0f2942] transition-colors"
                >
                  More in {store.province}
                </Link>
              </div>
            </div>

            {/* Store Address & Hours */}
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="rounded-md bg-slate-50 border border-slate-200 p-4">
                <span className="block text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                  Address
                </span>
                <p className="mt-1 text-sm font-medium text-[#0f2942]">
                  {store.address ?? store.whereToBuy}
                </p>
              </div>
              <div className="rounded-md bg-slate-50 border border-slate-200 p-4">
                <span className="block text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                  Operating Hours
                </span>
                <p className="mt-1 text-sm font-medium text-[#0f2942]">
                  {formattedHours}
                </p>
              </div>
            </div>
          </section>

          {/* Expandable Product Catalog */}
          <section aria-labelledby="catalog-heading" className="mt-8">
            <div className="flex items-baseline justify-between gap-4 pb-4 border-b border-slate-200">
              <h2 id="catalog-heading" className="text-xl font-bold text-[#0f2942]">
                Catalog
              </h2>
              <span className="text-xs font-medium text-slate-500">
                {sortedCatalog.length} {sortedCatalog.length === 1 ? "item" : "items"}
              </span>
            </div>

            <div className="mt-4 space-y-3">
              {sortedCatalog.map((item) => {
                const isExpanded = Boolean(expandedIds[item.id]);
                const isDeepLinkHighlighted = highlightedProductId === item.id;
                const isHighlighted = Boolean(item.isBestSeller && highlightBestSeller);
                const panelId = `catalog-panel-${item.id}`;
                const cartQty =
                  storeCart?.items.find((ci) => ci.productId === item.id)?.quantity ?? 0;
                const showAdded = justAddedId === item.id;
                const showCopied = copiedProductId === item.id;

                return (
                  <div
                    key={item.id}
                    id={`product-${item.id}`}
                    className={`rounded-md border overflow-hidden transition-colors scroll-mt-24 ${
                      isDeepLinkHighlighted
                        ? "border-[#0f2942]/40 ring-1 ring-[#0f2942]/40 bg-slate-50/70"
                        : isHighlighted
                        ? "bg-white border-[#EE7600] ring-1 ring-[#EE7600]/30"
                        : "bg-white border-slate-200"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => toggleItem(item.id)}
                      aria-expanded={isExpanded}
                      aria-controls={panelId}
                      className="w-full text-left p-4 sm:p-5 flex items-center justify-between gap-4 hover:bg-slate-50/70 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#0f2942]"
                    >
                      <div className="min-w-0">
                        {item.isBestSeller && (
                          <span className="block text-xs font-semibold text-[#EE7600] mb-0.5">
                            Best seller
                          </span>
                        )}
                        <h3 className="text-base font-bold text-[#0f2942]">{item.name}</h3>
                        {item.description && (
                          <p className="mt-1 text-sm text-slate-600 line-clamp-2">
                            {item.description}
                          </p>
                        )}
                      </div>

                      <div className="flex items-center gap-3 shrink-0">
                        <span className="text-sm sm:text-base font-bold text-[#0f2942]">
                          {item.price}
                        </span>
                        <span
                          aria-hidden="true"
                          className="text-slate-500 text-sm w-4 text-center select-none"
                        >
                          {isExpanded ? "▾" : "▸"}
                        </span>
                      </div>
                    </button>

                    {isExpanded && (
                      <div
                        id={panelId}
                        className="px-4 pb-4 pt-3 sm:px-5 sm:pb-5 border-t border-slate-100 bg-slate-50/50"
                      >
                        <div className="flex flex-col sm:flex-row gap-4 sm:items-start">
                          <CatalogItemImage item={item} store={store} />
                          <div className="flex-1 min-w-0 flex flex-col justify-between">
                            <div>
                              {item.isBestSeller && (
                                <span className="block text-xs font-semibold text-[#EE7600] mb-1">
                                  Best seller
                                </span>
                              )}
                              <p className="text-base font-bold text-[#0f2942]">{item.name}</p>
                              <p className="mt-1 text-sm font-bold text-[#EE7600]">{item.price}</p>
                              {item.description && (
                                <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                                  {item.description}
                                </p>
                              )}
                            </div>

                            {/* Add to Cart & Order Now Actions */}
                            <div className="mt-4 flex flex-wrap items-center gap-2.5">
                              <button
                                type="button"
                                onClick={() => handleAddToCart(item)}
                                className="rounded-md border border-slate-300 bg-white hover:bg-slate-50 px-4 py-2 text-xs sm:text-sm font-semibold text-[#0f2942] transition-colors cursor-pointer"
                              >
                                {showAdded
                                  ? `Added (${cartQty})`
                                  : cartQty > 0
                                  ? `Add to Cart (${cartQty})`
                                  : "Add to Cart"}
                              </button>

                              <button
                                type="button"
                                onClick={() => handleOrderNow(item)}
                                className="rounded-md bg-amber-500 hover:bg-amber-600 px-4 py-2 text-xs sm:text-sm font-semibold text-white transition-colors cursor-pointer"
                              >
                                Order Now
                              </button>

                              <button
                                type="button"
                                onClick={() => handleCopyProductLink(item.id)}
                                className="rounded-md border border-slate-300 bg-white hover:bg-slate-50 px-3 py-2 text-xs font-medium text-[#0f2942] transition-colors cursor-pointer"
                              >
                                {showCopied ? "Copied" : "Copy link"}
                              </button>

                              <button
                                type="button"
                                onClick={() => handleShareProductFacebook(item.id)}
                                className="rounded-md border border-slate-300 bg-white hover:bg-slate-50 px-3 py-2 text-xs font-medium text-[#0f2942] transition-colors cursor-pointer"
                              >
                                Share on Facebook
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        </div>
      </main>

      {/* Store-Scoped Cart Drawer Modal */}
      <ModalDialog
        isOpen={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
        labelledBy="store-cart-title"
        maxWidthClass="max-w-lg"
      >
        <div>
          <div className="bg-[#022658] px-5 py-4 flex items-center justify-between text-white">
            <div>
              <h1 id="store-cart-title" className="text-base sm:text-lg font-bold">
                {store.name} — Cart
              </h1>
              <p className="text-xs text-slate-300">{store.province}</p>
            </div>
            <button
              type="button"
              onClick={() => setIsDrawerOpen(false)}
              aria-label="Close store cart"
              className="rounded-md bg-white/10 hover:bg-white/20 p-2 text-white transition cursor-pointer"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <div className="p-5">
            {!storeCart || storeCart.items.length === 0 ? (
              <div className="rounded-md bg-slate-50 border border-slate-200 p-6 text-center">
                <p className="text-sm font-semibold text-[#0f2942]">
                  Your cart for {store.name} is empty
                </p>
                <p className="text-xs text-slate-600 mt-1">
                  Expand any item in the catalog above and click Add to Cart.
                </p>
              </div>
            ) : (
              <div className="space-y-3 max-h-80 overflow-y-auto">
                {storeCart.items.map((item) => (
                  <div
                    key={item.productId}
                    className="rounded-md bg-slate-50 border border-slate-200 p-3 flex items-center justify-between gap-3"
                  >
                    <div className="min-w-0">
                      <p className="text-sm font-bold text-[#0f2942] truncate">{item.name}</p>
                      <p className="text-xs text-slate-600 mt-0.5">{item.priceLabel}</p>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <div className="inline-flex items-center rounded-md border border-slate-300 bg-white">
                        <button
                          type="button"
                          onClick={() => updateQuantity(store.slug, item.productId, -1)}
                          aria-label={`Decrease quantity of ${item.name}`}
                          className="px-2 py-1 text-xs font-bold text-[#0f2942] hover:bg-slate-100 cursor-pointer"
                        >
                          −
                        </button>
                        <span className="px-2 text-xs font-semibold text-[#0f2942]">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(store.slug, item.productId, 1)}
                          aria-label={`Increase quantity of ${item.name}`}
                          className="px-2 py-1 text-xs font-bold text-[#0f2942] hover:bg-slate-100 cursor-pointer"
                        >
                          +
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => removeItem(store.slug, item.productId)}
                        className="text-xs font-medium text-slate-500 hover:text-red-600 px-1.5 py-1 cursor-pointer"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}

            <div className="mt-5 pt-4 border-t border-slate-200 space-y-3">
              {storeCart && storeCart.items.length > 0 && (
                <div className="flex items-center justify-between text-sm">
                  <span className="font-medium text-slate-600">Store subtotal</span>
                  <span className="font-bold text-[#0f2942]">{formatPhp(storeSubtotal)}</span>
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-3">
                <Link
                  href="/cart"
                  onClick={() => setIsDrawerOpen(false)}
                  className="text-xs font-semibold text-[#0f2942] hover:text-[#EE7600] underline underline-offset-2"
                >
                  View all stores in cart
                </Link>

                {storeCart && storeCart.items.length > 0 ? (
                  <Link
                    href={`/cart?store=${encodeURIComponent(store.slug)}&checkout=1`}
                    onClick={() => setIsDrawerOpen(false)}
                    className="rounded-md bg-amber-500 hover:bg-amber-600 px-4 py-2 text-xs sm:text-sm font-semibold text-white transition-colors"
                  >
                    Proceed to Order
                  </Link>
                ) : (
                  <button
                    type="button"
                    onClick={() => setIsDrawerOpen(false)}
                    className="rounded-md border border-slate-300 bg-white hover:bg-slate-50 px-4 py-2 text-xs sm:text-sm font-semibold text-[#0f2942] cursor-pointer"
                  >
                    Close
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </ModalDialog>

      <Footer
        onSelectProvince={(province) => {
          router.push(`/?province=${encodeURIComponent(province)}#directory-grid`);
        }}
      />
    </div>
  );
}

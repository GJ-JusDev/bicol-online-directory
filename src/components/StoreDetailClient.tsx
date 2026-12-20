"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useMemo, useRef, useState } from "react";
import type { BicolProduct, CatalogItem } from "@/data/products";
import { formatPhp, useCart } from "@/context/CartContext";
import { usePasalubong } from "@/context/PasalubongContext";
import { useAuthStatus } from "@/utils/authStatus";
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

function SpotlightProductImage({
  item,
  store,
}: {
  item: CatalogItem;
  store: BicolProduct;
}) {
  const imgSrc =
    item.image || (item.isBestSeller ? store.bestSeller.image : undefined) || store.image;

  return <SpotlightImageInner key={imgSrc ?? item.id} imgSrc={imgSrc} alt={item.name} icon={store.icon} />;
}

function SpotlightImageInner({
  imgSrc,
  alt,
  icon,
}: {
  imgSrc?: string;
  alt: string;
  icon: BicolProduct["icon"];
}) {
  const [hasError, setHasError] = useState(false);

  if (!imgSrc || hasError) {
    return (
      <div className="aspect-[16/10] max-h-[380px] w-full rounded-md bg-slate-100 border border-border text-slate-400 flex flex-col items-center justify-center gap-2 px-4 text-center">
        <div className="h-12 w-12 rounded-md overflow-hidden opacity-85">
          <CraftIcon icon={icon} />
        </div>
        <span className="text-xs font-medium text-slate-500">Photo coming soon</span>
      </div>
    );
  }

  return (
    <div className="aspect-[16/10] max-h-[380px] w-full overflow-hidden rounded-md bg-slate-100 border border-border">
      <img
        src={imgSrc}
        alt={alt}
        width={800}
        height={500}
        onError={() => setHasError(true)}
        className="h-full w-full object-cover"
      />
    </div>
  );
}

function ProductThumbnail({
  item,
  store,
}: {
  item: CatalogItem;
  store: BicolProduct;
}) {
  const imgSrc =
    item.image || (item.isBestSeller ? store.bestSeller.image : undefined) || store.image;

  return <ProductThumbnailInner key={imgSrc ?? item.id} imgSrc={imgSrc} alt={item.name} icon={store.icon} />;
}

function ProductThumbnailInner({
  imgSrc,
  alt,
  icon,
}: {
  imgSrc?: string;
  alt: string;
  icon: BicolProduct["icon"];
}) {
  const [hasError, setHasError] = useState(false);

  if (!imgSrc || hasError) {
    return (
      <div className="w-14 h-14 rounded-md bg-slate-100 border border-border flex items-center justify-center shrink-0 overflow-hidden">
        <div className="h-7 w-7 opacity-80">
          <CraftIcon icon={icon} />
        </div>
      </div>
    );
  }

  return (
    <div className="w-14 h-14 rounded-md bg-slate-100 border border-border overflow-hidden shrink-0">
      <img
        src={imgSrc}
        alt={alt}
        width={56}
        height={56}
        onError={() => setHasError(true)}
        className="h-full w-full object-cover"
      />
    </div>
  );
}

export function StoreDetailClient({ store }: StoreDetailClientProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const sharedProductId = searchParams.get("product");

  const sortedCatalog = useMemo(() => {
    return [...store.catalog].sort((a, b) => {
      if (a.isBestSeller && !b.isBestSeller) return -1;
      if (!a.isBestSeller && b.isBestSeller) return 1;
      return 0;
    });
  }, [store.catalog]);

  const initialProductId = useMemo(() => {
    if (sharedProductId && sortedCatalog.some((item) => item.id === sharedProductId)) {
      return sharedProductId;
    }
    return sortedCatalog[0]?.id ?? "";
  }, [sharedProductId, sortedCatalog]);

  const [selectedProductId, setSelectedProductId] = useState<string>(initialProductId);
  const [copiedProductId, setCopiedProductId] = useState<string | null>(null);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [justAddedId, setJustAddedId] = useState<string | null>(null);
  const spotlightRef = useRef<HTMLElement | null>(null);
  const addedTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const copiedTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const activeItem =
    sortedCatalog.find((item) => item.id === selectedProductId) ?? sortedCatalog[0];

  const {
    carts,
    addItem,
    ensureItemInCart,
    updateQuantity,
    removeItem,
    getStoreCount,
    getStoreSubtotal,
  } = useCart();

  const { savedIds, toggleSave } = usePasalubong();
  const { isPreRegistered } = useAuthStatus();
  const isSaved = savedIds.has(store.id);

  const storeCart = carts[store.slug];
  const storeCount = getStoreCount(store.slug);
  const storeSubtotal = getStoreSubtotal(store.slug);

  const formattedHours =
    store.hours && store.hours !== "Unconfirmed"
      ? store.hours
      : "Hours not listed";

  const handleSelectProduct = (item: CatalogItem) => {
    setSelectedProductId(item.id);

    const nextUrl = `/stores/${store.slug}?product=${encodeURIComponent(item.id)}`;
    if (typeof window !== "undefined") {
      window.history.replaceState(null, "", nextUrl);
      if (window.innerWidth < 1024) {
        spotlightRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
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

    if (!isPreRegistered) {
      const redirectTarget = `/cart?store=${encodeURIComponent(store.slug)}`;
      router.push(`/pre-register?redirect=${encodeURIComponent(redirectTarget)}&reason=order`);
      return;
    }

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

  const activeCartQty = activeItem
    ? storeCart?.items.find((ci) => ci.productId === activeItem.id)?.quantity ?? 0
    : 0;
  const showAdded = activeItem ? justAddedId === activeItem.id : false;
  const showCopied = activeItem ? copiedProductId === activeItem.id : false;

  return (
    <div className="min-h-dvh flex flex-col bg-surface">
      <Navbar mode="subpage" />

      <main className="flex-1 w-full bg-surface/50 pt-4 pb-10">
        <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          {/* Compact Top Bar */}
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <Link
              href="/#directory-grid"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-primary transition-colors"
            >
              <span aria-hidden="true">←</span>
              <span>Back to directory</span>
            </Link>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => setIsDrawerOpen(true)}
                className="inline-flex items-center gap-2 rounded-md border border-slate-300 bg-white hover:bg-surface px-3.5 py-2 text-xs sm:text-sm font-semibold text-primary transition-colors cursor-pointer"
              >
                <svg
                  className="w-4 h-4 text-accent"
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

              <Link
                href={`/?province=${encodeURIComponent(store.province)}#directory-grid`}
                className="inline-flex items-center rounded-md border border-slate-300 bg-white hover:bg-surface px-3.5 py-2 text-xs sm:text-sm font-semibold text-primary transition-colors"
              >
                More in {store.province}
              </Link>
            </div>
          </div>

          {/* Horizontal 2-Column Master–Detail Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
            {/* Left Column: Active Product Spotlight (Sticky on Desktop) */}
            <section
              ref={spotlightRef}
              aria-labelledby="active-product-title"
              className="lg:col-span-7 lg:sticky lg:top-20 rounded-md bg-white border border-border p-4 sm:p-5 scroll-mt-20"
            >
              {activeItem && (
                <>
                  <SpotlightProductImage item={activeItem} store={store} />

                  <div className="mt-5">
                    {activeItem.isBestSeller && (
                      <span className="block text-xs font-semibold text-accent mb-1">
                        Best seller
                      </span>
                    )}

                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h1
                        id="active-product-title"
                        className="text-xl sm:text-2xl font-bold tracking-tight text-primary"
                      >
                        {activeItem.name}
                      </h1>
                      <span className="text-lg sm:text-xl font-bold text-primary">
                        {activeItem.price}
                      </span>
                    </div>

                    {activeItem.description && (
                      <p className="mt-2.5 text-sm sm:text-base text-slate-600 leading-relaxed">
                        {activeItem.description}
                      </p>
                    )}

                    {/* Action Row */}
                    <div className="mt-5 flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => handleAddToCart(activeItem)}
                        className="rounded-md border border-slate-300 bg-white hover:bg-surface px-4 py-2 text-xs sm:text-sm font-semibold text-primary transition-colors cursor-pointer"
                      >
                        {showAdded
                          ? `Added (${activeCartQty})`
                          : activeCartQty > 0
                          ? `Add to Cart (${activeCartQty})`
                          : "Add to Cart"}
                      </button>

                      <button
                        type="button"
                        onClick={() => handleOrderNow(activeItem)}
                        className="rounded-md bg-accent hover:bg-accent-hover px-4 py-2 text-xs sm:text-sm font-semibold text-white transition-colors cursor-pointer"
                      >
                        Order Now
                      </button>

                      <div className="flex items-center gap-1.5 sm:ml-auto">
                        <button
                          type="button"
                          onClick={() => handleCopyProductLink(activeItem.id)}
                          aria-label={`Copy link for ${activeItem.name}`}
                          title="Copy link"
                          className="inline-flex items-center gap-1.5 rounded-md border border-slate-300 bg-white hover:bg-surface px-2.5 py-2 text-xs font-medium text-primary transition-colors cursor-pointer"
                        >
                          <svg
                            className="w-3.5 h-3.5"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            viewBox="0 0 24 24"
                            aria-hidden="true"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1"
                            />
                          </svg>
                          <span>{showCopied ? "Copied" : "Copy link"}</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => handleShareProductFacebook(activeItem.id)}
                          aria-label={`Share ${activeItem.name} on Facebook`}
                          title="Share on Facebook"
                          className="inline-flex items-center gap-1.5 rounded-md border border-slate-300 bg-white hover:bg-surface px-2.5 py-2 text-xs font-medium text-primary transition-colors cursor-pointer"
                        >
                          <svg
                            className="w-3.5 h-3.5"
                            fill="currentColor"
                            viewBox="0 0 24 24"
                            aria-hidden="true"
                          >
                            <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
                          </svg>
                          <span>Share</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => toggleSave(store.id)}
                          aria-label={
                            isSaved
                              ? `Remove ${store.name} from Pasalubong List`
                              : `Save ${store.name} to Pasalubong List`
                          }
                          aria-pressed={isSaved}
                          title={isSaved ? "Saved in Pasalubong List" : "Save to Pasalubong List"}
                          className={`inline-flex items-center justify-center rounded-md border px-2.5 py-2 text-xs transition-colors cursor-pointer ${
                            isSaved
                              ? "border-primary bg-surface text-primary"
                              : "border-slate-300 bg-white text-slate-600 hover:bg-surface hover:text-primary"
                          }`}
                        >
                          <svg
                            className="w-4 h-4"
                            fill={isSaved ? "currentColor" : "none"}
                            stroke="currentColor"
                            strokeWidth="2"
                            viewBox="0 0 24 24"
                            aria-hidden="true"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z"
                            />
                          </svg>
                        </button>
                      </div>
                    </div>
                  </div>
                </>
              )}

              {/* Overview & Origin Section */}
              <div className="border-t border-border pt-4 mt-5">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h2 className="text-base font-bold text-primary">{store.name}</h2>
                  <span className="text-xs font-medium text-slate-500">
                    {store.category}
                    {store.rating ? ` · ★ ${store.rating}` : ""}
                  </span>
                </div>

                <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                  {store.description}
                </p>

                <dl className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                  <div className="rounded-md bg-surface border border-border p-3">
                    <dt className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                      Province &amp; Address
                    </dt>
                    <dd className="mt-1 font-medium text-primary">
                      {store.province}: {store.address ?? store.whereToBuy}
                    </dd>
                  </div>

                  <div className="rounded-md bg-surface border border-border p-3">
                    <dt className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                      Operating Hours
                    </dt>
                    <dd className="mt-1 font-medium text-primary">{formattedHours}</dd>
                  </div>
                </dl>
              </div>
            </section>

            {/* Right Column: Product List */}
            <aside
              aria-labelledby="products-list-heading"
              className="lg:col-span-5 rounded-md bg-white border border-border p-4 sm:p-5"
            >
              <div className="flex items-baseline justify-between gap-3 pb-3 border-b border-border">
                <h2
                  id="products-list-heading"
                  className="text-base font-bold text-primary"
                >
                  Products in this store
                </h2>
                <span className="text-xs font-medium text-slate-500">
                  {sortedCatalog.length} {sortedCatalog.length === 1 ? "item" : "items"}
                </span>
              </div>

              <div className="mt-3 space-y-2.5">
                {sortedCatalog.map((item) => {
                  const isActive = activeItem?.id === item.id;
                  const cartQty =
                    storeCart?.items.find((ci) => ci.productId === item.id)?.quantity ?? 0;

                  return (
                    <button
                      key={item.id}
                      id={`product-${item.id}`}
                      type="button"
                      onClick={() => handleSelectProduct(item)}
                      aria-current={isActive ? "true" : undefined}
                      className={`w-full rounded-md border p-3 flex items-center gap-3 text-left transition-colors cursor-pointer ${
                        isActive
                          ? "border-primary bg-surface"
                          : "border-border bg-white hover:bg-surface/70"
                      }`}
                    >
                      <ProductThumbnail item={item} store={store} />

                      <div className="min-w-0 flex-1">
                        {item.isBestSeller && (
                          <span className="block text-[11px] font-semibold text-accent leading-tight mb-0.5">
                            Best seller
                          </span>
                        )}
                        <p className="text-sm font-semibold text-primary truncate">
                          {item.name}
                        </p>
                        <div className="mt-0.5 flex items-center justify-between gap-2">
                          <span className="text-xs font-bold text-primary">
                            {item.price}
                          </span>
                          {cartQty > 0 && (
                            <span className="text-[11px] font-medium text-slate-500">
                              In cart ({cartQty})
                            </span>
                          )}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </aside>
          </div>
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
          <div className="bg-shell px-5 py-4 flex items-center justify-between text-white">
            <div>
              <h1 id="store-cart-title" className="text-base sm:text-lg font-bold">
                {store.name}: Cart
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
              <div className="rounded-md bg-surface border border-border p-6 text-center">
                <p className="text-sm font-semibold text-primary">
                  Your cart for {store.name} is empty
                </p>
                <p className="text-xs text-slate-600 mt-1">
                  Select any product and click Add to Cart.
                </p>
              </div>
            ) : (
              <div className="space-y-3 max-h-80 overflow-y-auto">
                {storeCart.items.map((item) => (
                  <div
                    key={item.productId}
                    className="rounded-md bg-surface border border-border p-3 flex items-center justify-between gap-3"
                  >
                    <div className="min-w-0">
                      <p className="text-sm font-bold text-primary truncate">{item.name}</p>
                      <p className="text-xs text-slate-600 mt-0.5">{item.priceLabel}</p>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <div className="inline-flex items-center rounded-md border border-slate-300 bg-white">
                        <button
                          type="button"
                          onClick={() => updateQuantity(store.slug, item.productId, -1)}
                          aria-label={`Decrease quantity of ${item.name}`}
                          className="px-2 py-1 text-xs font-bold text-primary hover:bg-slate-100 cursor-pointer"
                        >
                          −
                        </button>
                        <span className="px-2 text-xs font-semibold text-primary">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(store.slug, item.productId, 1)}
                          aria-label={`Increase quantity of ${item.name}`}
                          className="px-2 py-1 text-xs font-bold text-primary hover:bg-slate-100 cursor-pointer"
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

            <div className="mt-5 pt-4 border-t border-border space-y-3">
              {storeCart && storeCart.items.length > 0 && (
                <div className="flex items-center justify-between text-sm">
                  <span className="font-medium text-slate-600">Store subtotal</span>
                  <span className="font-bold text-primary">{formatPhp(storeSubtotal)}</span>
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-3">
                <Link
                  href="/cart"
                  onClick={() => setIsDrawerOpen(false)}
                  className="text-xs font-semibold text-primary hover:text-accent underline underline-offset-2"
                >
                  View all stores in cart
                </Link>

                {storeCart && storeCart.items.length > 0 ? (
                  <Link
                    href={
                      isPreRegistered
                        ? `/cart?store=${encodeURIComponent(store.slug)}&checkout=1`
                        : `/pre-register?redirect=${encodeURIComponent(
                            `/cart?store=${store.slug}`
                          )}&reason=order`
                    }
                    onClick={() => setIsDrawerOpen(false)}
                    className="rounded-md bg-accent hover:bg-accent-hover px-4 py-2 text-xs sm:text-sm font-semibold text-white transition-colors"
                  >
                    Proceed to Order
                  </Link>
                ) : (
                  <button
                    type="button"
                    onClick={() => setIsDrawerOpen(false)}
                    className="rounded-md border border-slate-300 bg-white hover:bg-surface px-4 py-2 text-xs sm:text-sm font-semibold text-primary cursor-pointer"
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

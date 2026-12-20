"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { formatPhp, useCart } from "@/context/CartContext";
import { useAuthStatus } from "@/utils/authStatus";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Toast } from "@/components/Toast";

interface CompletedOrder {
  storeSlug: string;
  storeName: string;
  referenceId: string;
  total: string;
}

export function CartPageClient() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const activeStoreFilter = searchParams.get("store");
  const isCheckoutFocus = searchParams.get("checkout") === "1";

  const {
    carts,
    isHydrated,
    updateQuantity,
    removeItem,
    clearStoreCart,
    getStoreSubtotal,
  } = useCart();

  const [completedOrders, setCompletedOrders] = useState<CompletedOrder[]>([]);
  const [toastMessage, setToastMessage] = useState("");
  const [toastVisible, setToastVisible] = useState(false);
  const { isPreRegistered } = useAuthStatus();

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setToastVisible(true);
    setTimeout(() => setToastVisible(false), 2600);
  };

  const allStoreCarts = Object.values(carts).filter((c) => c.items.length > 0);
  const visibleStoreCarts = activeStoreFilter
    ? allStoreCarts.filter((c) => c.storeSlug === activeStoreFilter)
    : allStoreCarts;

  const handlePlaceStoreOrder = (storeSlug: string, storeName: string) => {
    if (!isPreRegistered) {
      const redirectTarget = `/cart?store=${encodeURIComponent(storeSlug)}`;
      router.push(`/pre-register?redirect=${encodeURIComponent(redirectTarget)}&reason=order`);
      return;
    }

    const subtotal = getStoreSubtotal(storeSlug);
    const refId = `ORD-${Math.floor(100000 + Math.random() * 900000)}`;
    clearStoreCart(storeSlug);
    setCompletedOrders((prev) => [
      {
        storeSlug,
        storeName,
        referenceId: refId,
        total: formatPhp(subtotal),
      },
      ...prev,
    ]);
    showToast(`Order placed for ${storeName} (${refId})`);
  };

  return (
    <div className="min-h-screen flex flex-col bg-surface">
      <Navbar mode="subpage" />

      <main className="min-h-[calc(100vh-4rem)] w-full bg-surface/50 pt-6 pb-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
            <Link
              href="/#directory-grid"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-primary transition-colors"
            >
              <span aria-hidden="true">←</span>
              <span>Back to directory</span>
            </Link>

            {activeStoreFilter && (
              <button
                type="button"
                onClick={() => router.replace("/cart")}
                className="rounded-md border border-slate-300 bg-white hover:bg-surface px-3.5 py-2 text-xs font-semibold text-primary transition-colors cursor-pointer"
              >
                Show all stores ({allStoreCarts.length})
              </button>
            )}
          </div>

          <div className="pb-6 border-b border-border mb-6">
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-primary">
              {activeStoreFilter && visibleStoreCarts[0]
                ? `${visibleStoreCarts[0].storeName}: Cart`
                : "Your Cart"}
            </h1>
            <p className="mt-1 text-sm text-slate-600">
              {activeStoreFilter
                ? "Showing items for this store only. Orders are placed per store."
                : "Items are grouped by store so you can review and order from each business separately."}
            </p>
          </div>

          {/* Completed Order Confirmations */}
          {completedOrders.length > 0 && (
            <div className="mb-6 space-y-3">
              {completedOrders.map((order) => (
                <div
                  key={order.referenceId}
                  className="rounded-md bg-white border border-emerald-300 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div>
                    <p className="text-xs font-semibold text-emerald-700">Order received</p>
                    <h2 className="text-base font-bold text-primary mt-0.5">
                      {order.storeName}
                    </h2>
                    <p className="text-xs text-slate-600 mt-1">
                      Reference: <span className="font-mono font-semibold">{order.referenceId}</span> · Total: {order.total}
                    </p>
                  </div>
                  <Link
                    href={`/stores/${order.storeSlug}`}
                    className="rounded-md border border-slate-300 bg-white hover:bg-surface px-3.5 py-2 text-xs font-semibold text-primary shrink-0"
                  >
                    Back to store
                  </Link>
                </div>
              ))}
            </div>
          )}

          {/* Store-Grouped Cart Sections */}
          {!isHydrated ? (
            <div className="rounded-md bg-white border border-border p-8 text-center text-sm text-slate-500">
              Loading cart...
            </div>
          ) : visibleStoreCarts.length === 0 ? (
            <div className="rounded-md bg-white border border-border p-10 text-center">
              <h2 className="text-lg font-bold text-primary">
                {activeStoreFilter
                  ? "No items in this store's cart"
                  : "Your cart is empty"}
              </h2>
              <p className="mt-1.5 text-sm text-slate-600 max-w-md mx-auto">
                {activeStoreFilter && allStoreCarts.length > 0
                  ? "You still have items saved from other Bicol stores."
                  : "Open any store in the directory and expand a catalog item to add it to your cart."}
              </p>
              <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                <Link
                  href="/#directory-grid"
                  className="rounded-md bg-primary hover:bg-primary-hover px-5 py-2.5 text-sm font-semibold text-white transition-colors"
                >
                  Browse Directory
                </Link>
                {activeStoreFilter && allStoreCarts.length > 0 && (
                  <button
                    type="button"
                    onClick={() => router.replace("/cart")}
                    className="rounded-md border border-slate-300 bg-white hover:bg-surface px-5 py-2.5 text-sm font-semibold text-primary transition-colors cursor-pointer"
                  >
                    Show all stores ({allStoreCarts.length})
                  </button>
                )}
              </div>
            </div>
          ) : (
            <div className="space-y-6">
              {visibleStoreCarts.map((storeCart) => {
                const subtotal = getStoreSubtotal(storeCart.storeSlug);
                const isFocusedCheckout =
                  isCheckoutFocus && activeStoreFilter === storeCart.storeSlug;

                return (
                  <section
                    key={storeCart.storeSlug}
                    aria-labelledby={`cart-store-${storeCart.storeSlug}`}
                    className={`rounded-md bg-white border p-6 ${
                      isFocusedCheckout ? "border-accent" : "border-border"
                    }`}
                  >
                    {/* Store Header */}
                    <div className="flex flex-wrap items-baseline justify-between gap-3 pb-4 border-b border-border">
                      <div>
                        <Link
                          href={`/stores/${storeCart.storeSlug}`}
                          id={`cart-store-${storeCart.storeSlug}`}
                          className="text-lg font-bold text-primary hover:text-accent transition-colors"
                        >
                          {storeCart.storeName}
                        </Link>
                        {storeCart.province && (
                          <p className="text-xs text-slate-500 mt-0.5">{storeCart.province}</p>
                        )}
                      </div>

                      <Link
                        href={`/stores/${storeCart.storeSlug}`}
                        className="text-xs font-semibold text-slate-600 hover:text-primary underline underline-offset-2"
                      >
                        Add more items
                      </Link>
                    </div>

                    {/* Store Items */}
                    <div className="divide-y divide-slate-100">
                      {storeCart.items.map((item) => (
                        <div
                          key={item.productId}
                          className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                        >
                          <div className="min-w-0">
                            <p className="text-sm font-bold text-primary">{item.name}</p>
                            <p className="text-xs text-slate-500 mt-0.5">
                              {item.priceLabel}
                              {item.unitPrice > 0
                                ? ` · Subtotal: ${formatPhp(item.unitPrice * item.quantity)}`
                                : ""}
                            </p>
                          </div>

                          <div className="flex items-center gap-3 shrink-0">
                            <div className="inline-flex items-center rounded-md border border-slate-300 bg-white">
                              <button
                                type="button"
                                onClick={() =>
                                  updateQuantity(storeCart.storeSlug, item.productId, -1)
                                }
                                aria-label={`Decrease quantity of ${item.name}`}
                                className="px-2.5 py-1.5 text-xs font-bold text-primary hover:bg-slate-100 cursor-pointer"
                              >
                                −
                              </button>
                              <span className="px-2.5 text-xs font-semibold text-primary">
                                {item.quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() =>
                                  updateQuantity(storeCart.storeSlug, item.productId, 1)
                                }
                                aria-label={`Increase quantity of ${item.name}`}
                                className="px-2.5 py-1.5 text-xs font-bold text-primary hover:bg-slate-100 cursor-pointer"
                              >
                                +
                              </button>
                            </div>

                            <button
                              type="button"
                              onClick={() => removeItem(storeCart.storeSlug, item.productId)}
                              className="text-xs font-medium text-slate-500 hover:text-red-600 px-2 py-1 cursor-pointer"
                            >
                              Remove
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Store Footer: Subtotal + Per-Store Order Action */}
                    <div className="pt-4 mt-2 border-t border-border flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div>
                        <span className="text-xs font-medium text-slate-500">Store subtotal</span>
                        <p className="text-lg font-extrabold text-primary">
                          {formatPhp(subtotal)}
                        </p>
                      </div>

                      <div className="flex items-center gap-3">
                        <button
                          type="button"
                          onClick={() => clearStoreCart(storeCart.storeSlug)}
                          className="rounded-md border border-slate-300 bg-white hover:bg-surface px-3.5 py-2 text-xs font-semibold text-slate-700 cursor-pointer"
                        >
                          Clear
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            handlePlaceStoreOrder(storeCart.storeSlug, storeCart.storeName)
                          }
                          className="rounded-md bg-accent hover:bg-accent-hover px-5 py-2 text-sm font-semibold text-white transition-colors cursor-pointer"
                        >
                          Place Order
                        </button>
                      </div>
                    </div>
                  </section>
                );
              })}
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

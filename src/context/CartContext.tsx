"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

const CART_STORAGE_KEY = "bicol_directory_store_carts";

export interface CartItem {
  productId: string;
  name: string;
  unitPrice: number;
  priceLabel: string;
  quantity: number;
  image?: string;
}

export interface StoreCart {
  storeSlug: string;
  storeName: string;
  province?: string;
  items: CartItem[];
}

export type StoreCartsMap = Record<string, StoreCart>;

export interface AddCartStoreInfo {
  slug: string;
  name: string;
  province?: string;
}

export interface AddCartItemInput {
  productId: string;
  name: string;
  priceLabel: string;
  image?: string;
}

export function parsePriceToNumber(priceLabel: string): number {
  const match = priceLabel.replace(/,/g, "").match(/\d+(?:\.\d+)?/);
  return match ? Number(match[0]) : 0;
}

export function formatPhp(amount: number): string {
  return `₱${amount.toLocaleString("en-PH", {
    minimumFractionDigits: amount % 1 === 0 ? 0 : 2,
    maximumFractionDigits: 2,
  })}`;
}

interface CartContextValue {
  carts: StoreCartsMap;
  isHydrated: boolean;
  totalCount: number;
  addItem: (store: AddCartStoreInfo, item: AddCartItemInput) => number;
  ensureItemInCart: (store: AddCartStoreInfo, item: AddCartItemInput) => void;
  updateQuantity: (storeSlug: string, productId: string, delta: number) => void;
  removeItem: (storeSlug: string, productId: string) => void;
  clearStoreCart: (storeSlug: string) => void;
  getStoreCount: (storeSlug: string) => number;
  getStoreSubtotal: (storeSlug: string) => number;
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [carts, setCarts] = useState<StoreCartsMap>({});
  const [isHydrated, setIsHydrated] = useState(false);

  // Hydrate from localStorage on client mount
  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      try {
        const raw = window.localStorage.getItem(CART_STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw) as StoreCartsMap;
          if (parsed && typeof parsed === "object") {
            setCarts(parsed);
          }
        }
      } catch {
        // Ignore storage read errors
      } finally {
        setIsHydrated(true);
      }
    });
    return () => cancelAnimationFrame(frame);
  }, []);

  // Persist to localStorage whenever carts change after hydration
  useEffect(() => {
    if (!isHydrated) return;
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(carts));
    } catch {
      // Ignore storage write errors
    }
  }, [carts, isHydrated]);

  const addItem = useCallback((store: AddCartStoreInfo, item: AddCartItemInput): number => {
    const unitPrice = parsePriceToNumber(item.priceLabel);
    let nextQty = 1;

    setCarts((prev) => {
      const existingStore = prev[store.slug];
      const existingItems = existingStore?.items ?? [];
      const existingIdx = existingItems.findIndex((i) => i.productId === item.productId);

      let updatedItems: CartItem[];
      if (existingIdx >= 0) {
        nextQty = existingItems[existingIdx].quantity + 1;
        updatedItems = existingItems.map((entry, idx) =>
          idx === existingIdx ? { ...entry, quantity: nextQty } : entry
        );
      } else {
        nextQty = 1;
        updatedItems = [
          ...existingItems,
          {
            productId: item.productId,
            name: item.name,
            unitPrice,
            priceLabel: item.priceLabel,
            quantity: 1,
            image: item.image,
          },
        ];
      }

      return {
        ...prev,
        [store.slug]: {
          storeSlug: store.slug,
          storeName: store.name,
          province: store.province,
          items: updatedItems,
        },
      };
    });

    return nextQty;
  }, []);

  const ensureItemInCart = useCallback((store: AddCartStoreInfo, item: AddCartItemInput) => {
    const unitPrice = parsePriceToNumber(item.priceLabel);

    setCarts((prev) => {
      const existingStore = prev[store.slug];
      const existingItems = existingStore?.items ?? [];
      const alreadyPresent = existingItems.some((i) => i.productId === item.productId);
      if (alreadyPresent) return prev;

      return {
        ...prev,
        [store.slug]: {
          storeSlug: store.slug,
          storeName: store.name,
          province: store.province,
          items: [
            ...existingItems,
            {
              productId: item.productId,
              name: item.name,
              unitPrice,
              priceLabel: item.priceLabel,
              quantity: 1,
              image: item.image,
            },
          ],
        },
      };
    });
  }, []);

  const updateQuantity = useCallback((storeSlug: string, productId: string, delta: number) => {
    setCarts((prev) => {
      const storeCart = prev[storeSlug];
      if (!storeCart) return prev;

      const updatedItems = storeCart.items
        .map((item) =>
          item.productId === productId
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0);

      if (updatedItems.length === 0) {
        const next = { ...prev };
        delete next[storeSlug];
        return next;
      }

      return {
        ...prev,
        [storeSlug]: {
          ...storeCart,
          items: updatedItems,
        },
      };
    });
  }, []);

  const removeItem = useCallback((storeSlug: string, productId: string) => {
    setCarts((prev) => {
      const storeCart = prev[storeSlug];
      if (!storeCart) return prev;

      const updatedItems = storeCart.items.filter((item) => item.productId !== productId);
      if (updatedItems.length === 0) {
        const next = { ...prev };
        delete next[storeSlug];
        return next;
      }

      return {
        ...prev,
        [storeSlug]: {
          ...storeCart,
          items: updatedItems,
        },
      };
    });
  }, []);

  const clearStoreCart = useCallback((storeSlug: string) => {
    setCarts((prev) => {
      if (!prev[storeSlug]) return prev;
      const next = { ...prev };
      delete next[storeSlug];
      return next;
    });
  }, []);

  const getStoreCount = useCallback(
    (storeSlug: string) => {
      const storeCart = carts[storeSlug];
      if (!storeCart) return 0;
      return storeCart.items.reduce((sum, item) => sum + item.quantity, 0);
    },
    [carts]
  );

  const getStoreSubtotal = useCallback(
    (storeSlug: string) => {
      const storeCart = carts[storeSlug];
      if (!storeCart) return 0;
      return storeCart.items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
    },
    [carts]
  );

  const totalCount = useMemo(() => {
    return Object.values(carts).reduce(
      (total, storeCart) =>
        total + storeCart.items.reduce((sum, item) => sum + item.quantity, 0),
      0
    );
  }, [carts]);

  const value = useMemo<CartContextValue>(
    () => ({
      carts,
      isHydrated,
      totalCount,
      addItem,
      ensureItemInCart,
      updateQuantity,
      removeItem,
      clearStoreCart,
      getStoreCount,
      getStoreSubtotal,
    }),
    [
      carts,
      isHydrated,
      totalCount,
      addItem,
      ensureItemInCart,
      updateQuantity,
      removeItem,
      clearStoreCart,
      getStoreCount,
      getStoreSubtotal,
    ]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return ctx;
}

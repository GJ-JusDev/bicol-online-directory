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

const PASALUBONG_STORAGE_KEY = "bicol_directory_pasalubong_ids";

interface PasalubongContextValue {
  savedIds: Set<number>;
  savedCount: number;
  isHydrated: boolean;
  toggleSave: (productId: number) => boolean;
  removeItem: (productId: number) => void;
  clearAll: () => void;
}

const PasalubongContext = createContext<PasalubongContextValue | null>(null);

export function PasalubongProvider({ children }: { children: ReactNode }) {
  const [idList, setIdList] = useState<number[]>([]);
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      try {
        const raw = window.localStorage.getItem(PASALUBONG_STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw) as unknown;
          if (Array.isArray(parsed)) {
            setIdList(parsed.filter((n): n is number => typeof n === "number"));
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

  useEffect(() => {
    if (!isHydrated) return;
    try {
      window.localStorage.setItem(PASALUBONG_STORAGE_KEY, JSON.stringify(idList));
    } catch {
      // Ignore storage write errors
    }
  }, [idList, isHydrated]);

  const savedIds = useMemo(() => new Set(idList), [idList]);

  const toggleSave = useCallback((productId: number): boolean => {
    let added = false;
    setIdList((prev) => {
      if (prev.includes(productId)) {
        added = false;
        return prev.filter((id) => id !== productId);
      }
      added = true;
      return [...prev, productId];
    });
    return added;
  }, []);

  const removeItem = useCallback((productId: number) => {
    setIdList((prev) => prev.filter((id) => id !== productId));
  }, []);

  const clearAll = useCallback(() => {
    setIdList([]);
  }, []);

  const value = useMemo<PasalubongContextValue>(
    () => ({
      savedIds,
      savedCount: idList.length,
      isHydrated,
      toggleSave,
      removeItem,
      clearAll,
    }),
    [savedIds, idList.length, isHydrated, toggleSave, removeItem, clearAll]
  );

  return (
    <PasalubongContext.Provider value={value}>
      {children}
    </PasalubongContext.Provider>
  );
}

export function usePasalubong(): PasalubongContextValue {
  const ctx = useContext(PasalubongContext);
  if (!ctx) {
    throw new Error("usePasalubong must be used within a PasalubongProvider");
  }
  return ctx;
}

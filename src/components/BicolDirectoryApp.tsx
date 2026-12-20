"use client";

import { useSearchParams } from "next/navigation";
import { useCallback, useMemo, useRef, useState } from "react";
import { BICOL_PROVINCES, INITIAL_BICOL_PRODUCTS, type BicolProduct } from "@/data/products";
import type { BicolProvinceInfo } from "@/data/provinces";
import { Navbar } from "@/components/Navbar";
import { DemoListingsTicker } from "@/components/DemoListingsTicker";
import { HeroSection } from "@/components/HeroSection";
import { DirectoryGrid } from "@/components/DirectoryGrid";
import { ProvincesOverviewSection } from "@/components/ProvincesOverviewSection";
import { CommunitySection } from "@/components/CommunitySection";
import { Footer } from "@/components/Footer";
import { ProductDetailModal } from "@/components/ProductDetailModal";
import { ProvinceOverviewModal } from "@/components/ProvinceOverviewModal";
import { PasalubongListModal } from "@/components/PasalubongListModal";
import { ListBusinessModal } from "@/components/ListBusinessModal";
import { Toast } from "@/components/Toast";

export function BicolDirectoryApp() {
  const searchParams = useSearchParams();
  const initialProvinceParam = searchParams.get("province");
  const initialProvince =
    initialProvinceParam && (BICOL_PROVINCES as readonly string[]).includes(initialProvinceParam)
      ? initialProvinceParam
      : "All";

  const [products, setProducts] = useState<BicolProduct[]>(INITIAL_BICOL_PRODUCTS);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedProvince, setSelectedProvince] = useState(initialProvince);
  const [savedIds, setSavedIds] = useState<Set<number>>(() => new Set());

  const [detailProduct, setDetailProduct] = useState<BicolProduct | null>(null);
  const [activeProvinceModal, setActiveProvinceModal] = useState<BicolProvinceInfo | null>(null);
  const [isSavedModalOpen, setIsSavedModalOpen] = useState(false);
  const [isSubmitModalOpen, setIsSubmitModalOpen] = useState(false);

  const [toastMessage, setToastMessage] = useState("Action completed!");
  const [toastVisible, setToastVisible] = useState(false);
  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
    setToastVisible(true);
    if (toastTimerRef.current) {
      clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = setTimeout(() => {
      setToastVisible(false);
    }, 2600);
  }, []);

  const copyToClipboard = useCallback(
    async (text: string, successMessage: string) => {
      try {
        if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(text);
          showToast(successMessage);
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
        showToast(successMessage);
      } catch {
        showToast("Copied!");
      }
      document.body.removeChild(textArea);
    },
    [showToast]
  );

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return products.filter((item) => {
      const matchesCategory = activeCategory === "All" || item.category === activeCategory;
      const matchesProvince = selectedProvince === "All" || item.province === selectedProvince;
      const matchesSearch =
        query === "" ||
        item.name.toLowerCase().includes(query) ||
        item.province.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query) ||
        item.maker.toLowerCase().includes(query) ||
        (item.address ? item.address.toLowerCase().includes(query) : false);

      return matchesCategory && matchesProvince && matchesSearch;
    });
  }, [products, activeCategory, selectedProvince, searchQuery]);

  const savedProducts = useMemo(
    () => products.filter((p) => savedIds.has(p.id)),
    [products, savedIds]
  );

  const provinceCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const prov of BICOL_PROVINCES) {
      counts[prov] = 0;
    }
    for (const item of products) {
      counts[item.province] = (counts[item.province] ?? 0) + 1;
    }
    return counts;
  }, [products]);

  const handleResetFilters = useCallback(() => {
    setSearchQuery("");
    setSelectedProvince("All");
    setActiveCategory("All");
  }, []);

  const handleSelectProvinceAndScroll = useCallback(
    (provinceName: string) => {
      setSelectedProvince(provinceName);
      setActiveProvinceModal(null);
      const grid = document.getElementById("directory-grid");
      grid?.scrollIntoView({ behavior: "smooth" });
      showToast(`Showing products from ${provinceName}`);
    },
    [showToast]
  );

  const handleToggleSave = useCallback(
    (productId: number) => {
      const product = products.find((p) => p.id === productId);
      if (!product) return;

      setSavedIds((prev) => {
        const next = new Set(prev);
        if (next.has(productId)) {
          next.delete(productId);
          showToast(`Removed "${product.name}" from list`);
        } else {
          next.add(productId);
          showToast(`Saved "${product.name}" to Pasalubong List`);
        }
        return next;
      });
    },
    [products, showToast]
  );

  const handleRemoveFromSaved = useCallback(
    (productId: number) => {
      const product = products.find((p) => p.id === productId);
      setSavedIds((prev) => {
        const next = new Set(prev);
        next.delete(productId);
        return next;
      });
      if (product) {
        showToast(`Removed "${product.name}" from list`);
      }
    },
    [products, showToast]
  );

  const handleCopyPasalubongList = useCallback(() => {
    if (savedProducts.length === 0) {
      showToast("Save at least one product first!");
      return;
    }
    const lines = [
      "My Bicol Online Directory & Marketplace Pasalubong List:",
      ...savedProducts.map(
        (item) => `• ${item.name} (${item.province}) — ${item.price ?? item.category}`
      ),
    ];
    void copyToClipboard(lines.join("\n"), "Pasalubong list copied!");
  }, [savedProducts, copyToClipboard, showToast]);

  const handleAddProduct = useCallback(
    (newProduct: BicolProduct) => {
      setProducts((prev) => [newProduct, ...prev]);
      setIsSubmitModalOpen(false);
      handleResetFilters();
      showToast(`Added "${newProduct.name}" to Bicol Online Directory!`);
    },
    [handleResetFilters, showToast]
  );

  return (
    <div className="min-h-dvh flex flex-col">
      <Navbar
        savedCount={savedIds.size}
        onResetFilters={handleResetFilters}
        onOpenSavedModal={() => setIsSavedModalOpen(true)}
        onOpenSubmitModal={() => setIsSubmitModalOpen(true)}
      />

      <DemoListingsTicker
        onSelectDemoItem={(item) => {
          setSelectedProvince(item.province);
          setActiveCategory("All");
          const grid = document.getElementById("directory-grid");
          grid?.scrollIntoView({ behavior: "smooth" });
          showToast(`${item.label} (demo) — showing ${item.province} listings`);
        }}
      />

      <HeroSection
        searchQuery={searchQuery}
        activeCategory={activeCategory}
        onSearchChange={setSearchQuery}
        onClearSearch={() => setSearchQuery("")}
        onSelectCategory={setActiveCategory}
        onOpenSubmitModal={() => setIsSubmitModalOpen(true)}
      />

      <DirectoryGrid
        products={filteredProducts}
        selectedProvince={selectedProvince}
        savedIds={savedIds}
        onProvinceChange={setSelectedProvince}
        onToggleSave={handleToggleSave}
        onOpenDetails={setDetailProduct}
        onResetFilters={handleResetFilters}
      />

      <ProvincesOverviewSection
        selectedProvince={selectedProvince}
        provinceCounts={provinceCounts}
        onBrowseProvince={handleSelectProvinceAndScroll}
        onResetProvince={() => {
          setSelectedProvince("All");
          showToast("Showing all 6 Bicol provinces");
        }}
        onOpenOverview={setActiveProvinceModal}
      />

      <CommunitySection />

      <Footer onSelectProvince={handleSelectProvinceAndScroll} />

      <ProductDetailModal
        product={detailProduct}
        isSaved={detailProduct ? savedIds.has(detailProduct.id) : false}
        onClose={() => setDetailProduct(null)}
        onToggleSave={handleToggleSave}
      />

      <ProvinceOverviewModal
        provinceInfo={activeProvinceModal}
        listingCount={activeProvinceModal ? (provinceCounts[activeProvinceModal.name] ?? 0) : 0}
        onClose={() => setActiveProvinceModal(null)}
        onViewListings={handleSelectProvinceAndScroll}
      />

      <PasalubongListModal
        isOpen={isSavedModalOpen}
        savedProducts={savedProducts}
        onClose={() => setIsSavedModalOpen(false)}
        onRemoveItem={handleRemoveFromSaved}
        onCopyList={handleCopyPasalubongList}
      />

      <ListBusinessModal
        isOpen={isSubmitModalOpen}
        onClose={() => setIsSubmitModalOpen(false)}
        onAddProduct={handleAddProduct}
      />

      <Toast message={toastMessage} visible={toastVisible} />
    </div>
  );
}

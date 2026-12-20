"use client";

import { useSearchParams } from "next/navigation";
import { useCallback, useMemo, useRef, useState } from "react";
import { BICOL_PROVINCES, INITIAL_BICOL_PRODUCTS, type BicolProduct } from "@/data/products";
import type { BicolProvinceInfo } from "@/data/provinces";
import { usePasalubong } from "@/context/PasalubongContext";
import { Navbar } from "@/components/Navbar";
import { DemoListingsTicker } from "@/components/DemoListingsTicker";
import { HeroSection } from "@/components/HeroSection";
import { DirectoryGrid } from "@/components/DirectoryGrid";
import { ProvincesOverviewSection } from "@/components/ProvincesOverviewSection";
import { CommunitySection } from "@/components/CommunitySection";
import { Footer } from "@/components/Footer";
import { ProductDetailModal } from "@/components/ProductDetailModal";
import { ProvinceOverviewModal } from "@/components/ProvinceOverviewModal";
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
  const { savedIds, toggleSave } = usePasalubong();

  const [detailProduct, setDetailProduct] = useState<BicolProduct | null>(null);
  const [activeProvinceModal, setActiveProvinceModal] = useState<BicolProvinceInfo | null>(null);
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
        item.bestSeller.name.toLowerCase().includes(query) ||
        (item.address ? item.address.toLowerCase().includes(query) : false);

      return matchesCategory && matchesProvince && matchesSearch;
    });
  }, [products, activeCategory, selectedProvince, searchQuery]);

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

      const added = toggleSave(productId);
      if (added) {
        showToast(`Saved "${product.name}" to Pasalubong List`);
      } else {
        showToast(`Removed "${product.name}" from list`);
      }
    },
    [products, toggleSave, showToast]
  );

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
        onResetFilters={handleResetFilters}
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

      <ListBusinessModal
        isOpen={isSubmitModalOpen}
        onClose={() => setIsSubmitModalOpen(false)}
        onAddProduct={handleAddProduct}
      />

      <Toast message={toastMessage} visible={toastVisible} />
    </div>
  );
}

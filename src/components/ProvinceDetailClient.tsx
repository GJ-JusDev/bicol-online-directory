"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { INITIAL_BICOL_PRODUCTS } from "@/data/products";
import type { BicolProvinceInfo } from "@/data/provinces";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

const ProvinceMap = dynamic(
  () => import("@/components/ProvinceMap").then((mod) => mod.ProvinceMap),
  {
    ssr: false,
    loading: () => (
      <div className="h-72 sm:h-80 w-full rounded-md border border-border bg-slate-100 flex items-center justify-center text-xs font-medium text-slate-500">
        Loading map...
      </div>
    ),
  }
);

interface PsgcTownRaw {
  code: string;
  name: string;
  isCity?: boolean;
  cityClass?: string;
}

interface TownItem {
  name: string;
  searchQuery: string;
  listingCount: number;
  isCity: boolean;
}

function normalizeTownSearchTerm(rawName: string): string {
  return rawName
    .replace(/^City of\s+/i, "")
    .replace(/\s*\(.*?\)\s*/g, "")
    .trim();
}

function countListingsInTown(provinceName: string, searchTerm: string): number {
  const needle = searchTerm.toLowerCase();
  if (!needle) return 0;

  return INITIAL_BICOL_PRODUCTS.filter((item) => {
    if (item.province !== provinceName) return false;
    const haystack = `${item.address ?? ""} ${item.whereToBuy} ${item.name}`.toLowerCase();
    return haystack.includes(needle);
  }).length;
}

interface ProvinceDetailClientProps {
  province: BicolProvinceInfo;
}

export function ProvinceDetailClient({ province }: ProvinceDetailClientProps) {
  const router = useRouter();
  const [towns, setTowns] = useState<TownItem[] | null>(null);
  const [townStatus, setTownStatus] = useState<"loading" | "loaded" | "fallback">("loading");

  const provinceListingCount = useMemo(
    () => INITIAL_BICOL_PRODUCTS.filter((p) => p.province === province.name).length,
    [province.name]
  );

  useEffect(() => {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 7000);

    const fetchTowns = async () => {
      try {
        const res = await fetch(
          `https://psgc.gitlab.io/api/provinces/${province.psgcCode}/cities-municipalities.json`,
          { signal: controller.signal }
        );
        if (!res.ok) throw new Error("PSGC request failed");
        const data = (await res.json()) as PsgcTownRaw[];
        if (!Array.isArray(data) || data.length === 0) {
          throw new Error("Empty PSGC response");
        }

        const mapped: TownItem[] = data
          .map((entry) => {
            const cleanTerm = normalizeTownSearchTerm(entry.name);
            const isCity =
              Boolean(entry.isCity) ||
              /^City of\s+/i.test(entry.name) ||
              /\bCity$/i.test(entry.name);
            return {
              name: entry.name,
              searchQuery: cleanTerm,
              listingCount: countListingsInTown(province.name, cleanTerm),
              isCity,
            };
          })
          .sort((a, b) => {
            if (b.listingCount !== a.listingCount) return b.listingCount - a.listingCount;
            return a.name.localeCompare(b.name);
          });

        setTowns(mapped);
        setTownStatus("loaded");
      } catch {
        // Quiet fallback to local key hubs
        const fallbackTowns: TownItem[] = province.capitalAndHubs.map((hub) => {
          const cleanTerm = normalizeTownSearchTerm(hub.replace(/\s+City$/i, ""));
          return {
            name: hub,
            searchQuery: cleanTerm,
            listingCount: countListingsInTown(province.name, cleanTerm),
            isCity: /\bCity$/i.test(hub),
          };
        });
        setTowns(fallbackTowns);
        setTownStatus("fallback");
      } finally {
        clearTimeout(timeoutId);
      }
    };

    void fetchTowns();

    return () => {
      clearTimeout(timeoutId);
      controller.abort();
    };
  }, [province]);

  return (
    <div className="min-h-dvh flex flex-col bg-surface">
      <Navbar mode="subpage" />

      <main className="flex-1 w-full bg-surface py-10 sm:py-14">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
            <Link
              href="/#provinces-overview"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-primary transition-colors"
            >
              <span aria-hidden="true">←</span>
              <span>Back to provinces</span>
            </Link>

            <Link
              href={`/?province=${encodeURIComponent(province.name)}#directory-grid`}
              className="inline-flex items-center gap-1.5 rounded-md bg-accent hover:bg-accent-hover px-4 py-2 text-xs sm:text-sm font-semibold text-white transition-colors"
            >
              <span>Browse products in {province.name}</span>
              <span aria-hidden="true">→</span>
            </Link>
          </div>

          {/* Province Overview Header */}
          <section className="rounded-md bg-white border border-border p-6 sm:p-8">
            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 pb-5 border-b border-border">
              <div>
                <p className="text-xs font-semibold text-slate-500">
                  Region V · {provinceListingCount}{" "}
                  {provinceListingCount === 1 ? "listing" : "listings"} in directory
                </p>
                <h1 className="mt-1 text-2xl sm:text-3xl font-extrabold tracking-tight text-primary">
                  {province.name}
                </h1>
              </div>
              <p className="text-xs text-slate-500">
                {province.capitalAndHubs.join(", ")}
              </p>
            </div>

            <p className="mt-4 text-sm sm:text-base text-slate-600 leading-relaxed max-w-3xl">
              {province.overview}
            </p>

            {/* Map + Info Split */}
            <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              <div className="lg:col-span-7">
                <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2.5">
                  Province Map
                </h2>
                <ProvinceMap
                  provinceName={province.name}
                  center={province.center}
                  zoom={province.zoom}
                />
              </div>

              <div className="lg:col-span-5 space-y-4">
                <div className="rounded-md bg-surface border border-border p-4">
                  <span className="block text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                    Local Specialties
                  </span>
                  <p className="mt-1.5 text-sm text-primary leading-relaxed">
                    {province.specialties.join(", ")}
                  </p>
                </div>

                <div className="rounded-md bg-surface border border-border p-4">
                  <span className="block text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                    Main Categories
                  </span>
                  <p className="mt-1.5 text-sm text-primary leading-relaxed">
                    {province.topIndustries.join(", ")}
                  </p>
                </div>

                <Link
                  href={`/?province=${encodeURIComponent(province.name)}#directory-grid`}
                  className="w-full inline-flex items-center justify-center gap-1.5 rounded-md bg-primary hover:bg-primary-hover px-5 py-2.5 text-sm font-semibold text-white transition-colors"
                >
                  <span>Browse products in {province.name}</span>
                  <span aria-hidden="true">→</span>
                </Link>
              </div>
            </div>
          </section>

          {/* Cities & Municipalities List (PSGC API) */}
          <section
            aria-labelledby="towns-heading"
            className="mt-8 rounded-md bg-white border border-border p-6 sm:p-8"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-2 pb-4 border-b border-border">
              <div>
                <h2 id="towns-heading" className="text-xl font-bold text-primary">
                  Cities &amp; Municipalities
                </h2>
                <p className="mt-1 text-xs sm:text-sm text-slate-600">
                  Select a town or city to filter listings in {province.name}.
                </p>
              </div>
              {towns && (
                <span className="text-xs font-medium text-slate-500">
                  {towns.length} {towns.length === 1 ? "locality" : "localities"}
                </span>
              )}
            </div>

            {townStatus === "loading" && (
              <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2.5">
                {[1, 2, 3, 4, 5, 6].map((n) => (
                  <div
                    key={n}
                    className="h-10 rounded-md border border-border bg-surface animate-pulse"
                  />
                ))}
              </div>
            )}

            {townStatus !== "loading" && towns && (
              <>
                {townStatus === "fallback" && (
                  <p className="mt-3 text-xs text-slate-500">
                    Showing key towns from local data (PSGC directory unavailable).
                  </p>
                )}

                <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2.5">
                  {towns.map((town) => (
                    <Link
                      key={town.name}
                      href={`/?province=${encodeURIComponent(
                        province.name
                      )}&q=${encodeURIComponent(town.searchQuery)}#directory-grid`}
                      className={`rounded-md border px-3 py-2 text-sm flex items-center justify-between gap-2 transition-colors ${
                        town.listingCount > 0
                          ? "border-slate-300 bg-surface/70 hover:border-primary text-primary font-semibold"
                          : "border-border bg-white hover:border-slate-300 text-slate-700 font-medium"
                      }`}
                    >
                      <span className="truncate">{town.name}</span>
                      {town.listingCount > 0 && (
                        <span className="shrink-0 text-xs font-semibold text-accent">
                          {town.listingCount}
                        </span>
                      )}
                    </Link>
                  ))}
                </div>
              </>
            )}
          </section>
        </div>
      </main>

      <Footer
        onSelectProvince={(provName) => {
          router.push(`/?province=${encodeURIComponent(provName)}#directory-grid`);
        }}
      />
    </div>
  );
}

import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { getStoreBySlug, INITIAL_BICOL_PRODUCTS } from "@/data/products";
import { StoreDetailClient } from "@/components/StoreDetailClient";

interface StorePageProps {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ product?: string }>;
}

export function generateStaticParams() {
  return INITIAL_BICOL_PRODUCTS.map((item) => ({
    slug: item.slug,
  }));
}

export async function generateMetadata({
  params,
  searchParams,
}: StorePageProps): Promise<Metadata> {
  const { slug } = await params;
  const { product } = await searchParams;
  const store = getStoreBySlug(slug);

  if (!store) {
    return {
      title: "Store Not Found | Bicol Online Directory & Marketplace",
    };
  }

  const sharedItem = product
    ? store.catalog.find((item) => item.id === product)
    : undefined;

  const title = sharedItem
    ? `${sharedItem.name} (${sharedItem.price}) | ${store.name}`
    : `${store.name} (${store.province}) | Bicol Online Directory & Marketplace`;

  const description = sharedItem
    ? `${sharedItem.name} at ${store.name} in ${store.province}. ${sharedItem.description ?? store.description}`
    : `${store.name} in ${store.province}. Best seller: ${store.bestSeller.name} (${store.bestSeller.price}).`;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      type: "website",
    },
  };
}

function StoreSkeleton() {
  return (
    <div className="min-h-dvh flex flex-col bg-surface">
      <div className="h-16 w-full bg-primary border-b border-white/10" />
      <main className="flex-1 w-full bg-surface/50 pt-4 pb-10">
        <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 animate-pulse">
          <div className="mb-4 flex items-center justify-between gap-3">
            <div className="h-5 w-36 rounded-md bg-slate-200" />
            <div className="flex items-center gap-2.5">
              <div className="h-9 w-28 rounded-md bg-slate-200" />
              <div className="h-9 w-28 rounded-md bg-slate-200" />
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
            <div className="lg:col-span-7 rounded-md bg-white border border-border p-4 sm:p-5">
              <div className="aspect-[16/10] max-h-[380px] w-full rounded-md bg-slate-100 border border-border" />
              <div className="mt-5 space-y-3">
                <div className="h-6 w-2/3 rounded-md bg-slate-200" />
                <div className="h-4 w-full rounded-md bg-slate-100" />
                <div className="h-4 w-5/6 rounded-md bg-slate-100" />
                <div className="pt-2 flex gap-2">
                  <div className="h-9 w-28 rounded-md bg-slate-200" />
                  <div className="h-9 w-28 rounded-md bg-slate-200" />
                </div>
              </div>
              <div className="border-t border-border pt-4 mt-5 space-y-3">
                <div className="h-5 w-1/2 rounded-md bg-slate-200" />
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="h-16 rounded-md bg-surface border border-border" />
                  <div className="h-16 rounded-md bg-surface border border-border" />
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 rounded-md bg-white border border-border p-4 sm:p-5 space-y-3">
              <div className="h-5 w-40 rounded-md bg-slate-200" />
              <div className="h-20 rounded-md bg-surface border border-border" />
              <div className="h-20 rounded-md bg-surface border border-border" />
              <div className="h-20 rounded-md bg-surface border border-border" />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

async function StoreContent({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const store = getStoreBySlug(slug);

  if (!store) {
    notFound();
  }

  return (
    <Suspense fallback={<StoreSkeleton />}>
      <StoreDetailClient store={store} />
    </Suspense>
  );
}

export default function StorePage({ params }: StorePageProps) {
  return (
    <Suspense fallback={<StoreSkeleton />}>
      <StoreContent params={params} />
    </Suspense>
  );
}

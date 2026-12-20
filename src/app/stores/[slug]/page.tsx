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
      title: "Store Not Found — Bicol Online Directory & Marketplace",
    };
  }

  const sharedItem = product
    ? store.catalog.find((item) => item.id === product)
    : undefined;

  const title = sharedItem
    ? `${sharedItem.name} (${sharedItem.price}) — ${store.name}`
    : `${store.name} (${store.province}) — Bicol Online Directory & Marketplace`;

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

export default async function StorePage({ params }: StorePageProps) {
  const { slug } = await params;
  const store = getStoreBySlug(slug);

  if (!store) {
    notFound();
  }

  return (
    <Suspense fallback={null}>
      <StoreDetailClient store={store} />
    </Suspense>
  );
}

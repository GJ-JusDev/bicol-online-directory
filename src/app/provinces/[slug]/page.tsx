import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { BICOL_PROVINCE_DETAILS, getProvinceBySlug } from "@/data/provinces";
import { ProvinceDetailClient } from "@/components/ProvinceDetailClient";

interface ProvincePageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return BICOL_PROVINCE_DETAILS.map((prov) => ({
    slug: prov.slug,
  }));
}

export async function generateMetadata({
  params,
}: ProvincePageProps): Promise<Metadata> {
  const { slug } = await params;
  const province = getProvinceBySlug(slug);

  if (!province) {
    return {
      title: "Province Not Found | Bicol Online Directory & Marketplace",
    };
  }

  return {
    title: `${province.name}, Provinces of Bicol | Bicol Online Directory`,
    description: province.overview,
  };
}

function ProvinceSkeleton() {
  return (
    <div className="min-h-dvh flex flex-col bg-surface">
      <div className="h-16 w-full bg-primary border-b border-white/10" />
      <main className="flex-1 w-full bg-surface/50 py-8 sm:py-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 animate-pulse">
          <div className="mb-6 flex items-center justify-between gap-3">
            <div className="h-5 w-36 rounded-md bg-slate-200" />
            <div className="h-9 w-40 rounded-md bg-slate-200" />
          </div>

          <div className="rounded-md bg-white border border-border p-6 space-y-3 mb-6">
            <div className="h-7 w-48 rounded-md bg-slate-200" />
            <div className="h-4 w-full rounded-md bg-slate-100" />
            <div className="h-4 w-3/4 rounded-md bg-slate-100" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-6 rounded-md bg-white border border-border p-4">
              <div className="h-72 sm:h-80 w-full rounded-md bg-slate-100 border border-border" />
            </div>
            <div className="lg:col-span-6 rounded-md bg-white border border-border p-4 space-y-3">
              <div className="h-5 w-48 rounded-md bg-slate-200" />
              <div className="grid grid-cols-2 gap-2.5">
                <div className="h-10 rounded-md bg-surface border border-border" />
                <div className="h-10 rounded-md bg-surface border border-border" />
                <div className="h-10 rounded-md bg-surface border border-border" />
                <div className="h-10 rounded-md bg-surface border border-border" />
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

async function ProvinceContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const province = getProvinceBySlug(slug);

  if (!province) {
    notFound();
  }

  return (
    <Suspense fallback={<ProvinceSkeleton />}>
      <ProvinceDetailClient province={province} />
    </Suspense>
  );
}

export default function ProvincePage({ params }: ProvincePageProps) {
  return (
    <Suspense fallback={<ProvinceSkeleton />}>
      <ProvinceContent params={params} />
    </Suspense>
  );
}

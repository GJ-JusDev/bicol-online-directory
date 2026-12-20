"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export function NotFoundShell() {
  const router = useRouter();

  return (
    <div className="min-h-dvh flex flex-col bg-slate-50">
      <Navbar mode="subpage" />

      <main className="flex-1 w-full bg-slate-50 flex items-center justify-center px-4 py-16">
        <div className="max-w-lg mx-auto w-full rounded-md bg-white border border-slate-200 p-8 sm:p-10 text-center">
          <p className="text-sm font-semibold text-amber-600">404</p>
          <h1 className="mt-2 text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0f2942]">
            Page not found
          </h1>
          <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
            This page doesn&apos;t exist or may have been moved. You can head back to the directory or browse by province.
          </p>

          <div className="mt-7 flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              href="/"
              className="w-full sm:w-auto inline-flex items-center justify-center rounded-md bg-[#0f2942] hover:bg-[#193b5c] px-5 py-2.5 text-sm font-semibold text-white transition-colors"
            >
              Back to Directory
            </Link>
            <Link
              href="/#provinces-overview"
              className="w-full sm:w-auto inline-flex items-center justify-center rounded-md border border-slate-300 bg-white hover:bg-slate-50 px-5 py-2.5 text-sm font-semibold text-[#0f2942] transition-colors"
            >
              Browse Provinces
            </Link>
          </div>
        </div>
      </main>

      <Footer
        onSelectProvince={(province) => {
          router.push(`/?province=${encodeURIComponent(province)}#directory-grid`);
        }}
      />
    </div>
  );
}

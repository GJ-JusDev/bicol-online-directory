"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useCallback, useRef, useState } from "react";
import type { BusinessAccountPlan, RegistrationRole } from "@/data/registration";
import { Navbar } from "@/components/Navbar";
import { PreRegistrationForm } from "@/components/PreRegistrationForm";
import { Footer } from "@/components/Footer";
import { Toast } from "@/components/Toast";

export function PreRegisterShell() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const roleParam = searchParams.get("role");
  const planParam = searchParams.get("plan");

  const initialRole: RegistrationRole = roleParam === "business" ? "business" : "customer";
  const initialPlan: BusinessAccountPlan = planParam === "premium" ? "premium" : "default";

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

  const handleSelectProvince = useCallback(
    (province: string) => {
      router.push(`/?province=${encodeURIComponent(province)}#directory-grid`);
    },
    [router]
  );

  return (
    <div className="min-h-dvh flex flex-col">
      <Navbar mode="subpage" />

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 flex-1 w-full">
        <div className="mb-5">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full bg-white/85 hover:bg-white backdrop-blur-md px-4 py-2 text-xs sm:text-sm font-bold text-[#022658] shadow-sm border border-white/70 transition"
          >
            <span aria-hidden="true">←</span>
            <span>Back to Bicol Directory</span>
          </Link>
        </div>

        <PreRegistrationForm
          initialRole={initialRole}
          initialPlan={initialPlan}
          onSuccessToast={showToast}
        />
      </main>

      <Footer onSelectProvince={handleSelectProvince} />

      <Toast message={toastMessage} visible={toastVisible} />
    </div>
  );
}

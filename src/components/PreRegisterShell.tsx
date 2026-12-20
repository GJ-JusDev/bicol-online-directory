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
    <div className="min-h-dvh flex flex-col bg-slate-50">
      <Navbar mode="subpage" />

      <main className="flex-1 w-full bg-slate-50 py-10 sm:py-14">
        <div className="max-w-2xl mx-auto px-4 sm:px-6">
          <div className="mb-5">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-[#0f2942] transition-colors"
            >
              <span aria-hidden="true">←</span>
              <span>Back to directory</span>
            </Link>
          </div>

          <PreRegistrationForm
            initialRole={initialRole}
            initialPlan={initialPlan}
            onSuccessToast={showToast}
          />
        </div>
      </main>

      <Footer onSelectProvince={handleSelectProvince} />

      <Toast message={toastMessage} visible={toastVisible} />
    </div>
  );
}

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
  const reasonParam = searchParams.get("reason");
  const redirectParam = searchParams.get("redirect");

  const initialRole: RegistrationRole =
    reasonParam === "order" ? "customer" : roleParam === "business" ? "business" : "customer";
  const initialPlan: BusinessAccountPlan = planParam === "premium" ? "premium" : "default";
  const safeRedirect =
    redirectParam && redirectParam.startsWith("/") && !redirectParam.startsWith("//")
      ? redirectParam
      : undefined;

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
    <div className="min-h-dvh flex flex-col bg-surface">
      <Navbar mode="subpage" />

      <main className="flex-1 w-full bg-surface pt-4 pb-12">
        <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-4">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-primary transition-colors"
            >
              <span aria-hidden="true">←</span>
              <span>Back to directory</span>
            </Link>
          </div>

          {reasonParam === "order" && (
            <div className="mb-4 rounded-md border border-border bg-surface px-4 py-3 text-sm text-slate-700">
              Pre-register as a customer first to place your order. Your cart items are saved.
            </div>
          )}

          <PreRegistrationForm
            initialRole={initialRole}
            initialPlan={initialPlan}
            onSuccessToast={showToast}
            onComplete={
              safeRedirect
                ? () => {
                    router.push(safeRedirect);
                  }
                : undefined
            }
          />
        </div>
      </main>

      <Footer onSelectProvince={handleSelectProvince} />

      <Toast message={toastMessage} visible={toastVisible} />
    </div>
  );
}

import type { Metadata } from "next";
import { Suspense } from "react";
import { PreRegisterShell } from "@/components/PreRegisterShell";

export const metadata: Metadata = {
  title: "Pre-Register — Bicol Online Directory & Marketplace",
  description:
    "Pre-register as a Customer or Verified Business Owner for the Bicol Online Directory & Marketplace across all six Region V provinces.",
};

export default function PreRegisterPage() {
  return (
    <Suspense fallback={null}>
      <PreRegisterShell />
    </Suspense>
  );
}

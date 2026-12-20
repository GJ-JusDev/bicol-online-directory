"use client";

import { useEffect, useState } from "react";

export default function Loading() {
  const [showFallback, setShowFallback] = useState(false);

  // Avoid flashing a loading overlay on fast transitions (< 180ms)
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowFallback(true);
    }, 180);
    return () => clearTimeout(timer);
  }, []);

  if (!showFallback) {
    return null;
  }

  return (
    <div
      role="status"
      aria-live="polite"
      className="min-h-dvh bg-slate-50 flex flex-col"
    >
      {/* Top Progress Bar */}
      <div className="fixed top-0 inset-x-0 z-50 h-0.5 bg-amber-500" aria-hidden="true" />

      <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-14 flex-1">
        <div className="flex items-center gap-3 text-sm font-medium text-slate-600 mb-8">
          <span
            className="h-4 w-4 rounded-full border-2 border-slate-300 border-t-[#0f2942] animate-spin"
            aria-hidden="true"
          />
          <span>Loading...</span>
        </div>

        {/* Subtle Editorial Skeleton Blocks */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[1, 2, 3, 4].map((slot) => (
            <div
              key={slot}
              className="rounded-md bg-white border border-slate-200 overflow-hidden"
            >
              <div className="aspect-[4/3] w-full bg-slate-100" />
              <div className="p-4 space-y-2.5">
                <div className="h-3 w-28 rounded bg-slate-100" />
                <div className="h-4 w-3/4 rounded bg-slate-200/70" />
                <div className="h-3 w-full rounded bg-slate-100" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

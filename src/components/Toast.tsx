"use client";

interface ToastProps {
  message: string;
  visible: boolean;
}

export function Toast({ message, visible }: ToastProps) {
  return (
    <div
      role="status"
      aria-live="polite"
      className={`fixed bottom-5 right-5 z-50 flex items-center gap-2.5 rounded-xl bg-[#022658] px-4 py-3 text-sm font-medium text-white shadow-xl border border-[#F5A800]/50 transition-all duration-300 pointer-events-none ${
        visible ? "translate-y-0 opacity-100" : "translate-y-20 opacity-0"
      }`}
    >
      <span className="h-2.5 w-2.5 rounded-full bg-[#EE7600] shrink-0" aria-hidden="true" />
      <span>{message}</span>
    </div>
  );
}

"use client";

import { usePathname, useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";

const DELAY_THRESHOLD_MS = 180;

export function RouteProgressBar() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [visible, setVisible] = useState(false);
  const [progress, setProgress] = useState(0);

  const delayTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const stepTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const hideTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const isNavigatingRef = useRef(false);

  const clearTimers = () => {
    if (delayTimerRef.current) clearTimeout(delayTimerRef.current);
    if (stepTimerRef.current) clearTimeout(stepTimerRef.current);
    if (hideTimerRef.current) clearTimeout(hideTimerRef.current);
  };

  // Complete or cancel whenever the route finishes changing
  useEffect(() => {
    if (!isNavigatingRef.current) return;
    isNavigatingRef.current = false;

    if (delayTimerRef.current) {
      clearTimeout(delayTimerRef.current);
      delayTimerRef.current = null;
    }

    if (visible) {
      const rafId = requestAnimationFrame(() => {
        setProgress(100);
      });
      hideTimerRef.current = setTimeout(() => {
        setVisible(false);
        setProgress(0);
      }, 220);
      return () => cancelAnimationFrame(rafId);
    }
  }, [pathname, searchParams, visible]);

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) {
        return;
      }

      const anchor = (e.target as HTMLElement | null)?.closest("a");
      if (!anchor) return;
      if (anchor.target && anchor.target !== "_self") return;
      if (anchor.hasAttribute("download")) return;

      const href = anchor.getAttribute("href");
      if (!href || href.startsWith("#") || href.startsWith("mailto:") || href.startsWith("tel:")) {
        return;
      }

      try {
        const targetUrl = new URL(anchor.href, window.location.href);
        if (targetUrl.origin !== window.location.origin) return;
        // Same pathname & search (e.g. hash scroll on current page)
        if (
          targetUrl.pathname === window.location.pathname &&
          targetUrl.search === window.location.search
        ) {
          return;
        }
      } catch {
        return;
      }

      clearTimers();
      isNavigatingRef.current = true;

      // Only show the progress bar if navigation takes longer than ~180ms
      delayTimerRef.current = setTimeout(() => {
        if (!isNavigatingRef.current) return;
        setVisible(true);
        setProgress(35);
        stepTimerRef.current = setTimeout(() => {
          if (isNavigatingRef.current) {
            setProgress(75);
          }
        }, 350);
      }, DELAY_THRESHOLD_MS);
    };

    document.addEventListener("click", handleClick, true);
    return () => {
      document.removeEventListener("click", handleClick, true);
      clearTimers();
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      aria-hidden="true"
      className="fixed top-0 inset-x-0 z-50 h-0.5 bg-transparent pointer-events-none"
    >
      <div
        className="h-full bg-amber-500 transition-all duration-300 ease-out"
        style={{ width: `${progress}%` }}
      />
    </div>
  );
}

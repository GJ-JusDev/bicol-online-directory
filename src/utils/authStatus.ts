"use client";

import { useSyncExternalStore } from "react";

export const PREREGISTERED_KEY = "bicol_preregistered";
export const PREREGISTERED_USER_KEY = "bicol_preregistered_user";
const AUTH_CHANGE_EVENT = "bicol-auth-change";

export interface PreRegisteredUser {
  name: string;
  email: string;
  province: string;
  role: string;
}

export function isPreRegistered(): boolean {
  if (typeof window === "undefined") return false;
  try {
    return window.localStorage.getItem(PREREGISTERED_KEY) === "true";
  } catch {
    return false;
  }
}

export function getPreRegisteredUser(): PreRegisteredUser | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(PREREGISTERED_USER_KEY);
    return raw ? (JSON.parse(raw) as PreRegisteredUser) : null;
  } catch {
    return null;
  }
}

export function setPreRegisteredStatus(user?: PreRegisteredUser): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(PREREGISTERED_KEY, "true");
    if (user) {
      window.localStorage.setItem(PREREGISTERED_USER_KEY, JSON.stringify(user));
    }
    window.dispatchEvent(new Event(AUTH_CHANGE_EVENT));
  } catch {
    // Ignore storage quota/private mode errors
  }
}

function subscribe(callback: () => void): () => void {
  if (typeof window === "undefined") return () => {};
  const handler = () => callback();
  window.addEventListener("storage", handler);
  window.addEventListener(AUTH_CHANGE_EVENT, handler);
  return () => {
    window.removeEventListener("storage", handler);
    window.removeEventListener(AUTH_CHANGE_EVENT, handler);
  };
}

function getSnapshot(): boolean {
  return isPreRegistered();
}

function getServerSnapshot(): boolean {
  return false;
}

export function useAuthStatus(): { isPreRegistered: boolean } {
  const registered = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  return { isPreRegistered: registered };
}

import type { CraftIconKey } from "@/data/products";

interface CraftIconProps {
  icon: CraftIconKey;
  className?: string;
}

export function CraftIcon({ icon, className = "w-full h-full" }: CraftIconProps) {
  switch (icon) {
    case "pili":
      return (
        <svg viewBox="0 0 48 48" className={className} fill="none" aria-hidden="true">
          <rect width="48" height="48" rx="12" fill="#FBE6BF" />
          <path
            d="M24 10C17 15 14 23 16 32C18 36 22 38 24 38C26 38 30 36 32 32C34 23 31 15 24 10Z"
            fill="#022658"
          />
          <path
            d="M24 13C20 18 19 24 21 31C22 34 24 35 24 35C24 35 26 34 27 31C29 24 28 18 24 13Z"
            fill="#EE7600"
          />
          <circle cx="24" cy="23" r="3" fill="#F5A800" />
        </svg>
      );
    case "abaca":
      return (
        <svg viewBox="0 0 48 48" className={className} fill="none" aria-hidden="true">
          <rect width="48" height="48" rx="12" fill="#FBE6BF" />
          <path
            d="M18 18V15C18 11.7 20.7 9 24 9C27.3 9 30 11.7 30 15V18"
            stroke="#022658"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <rect x="11" y="18" width="26" height="20" rx="5" fill="#EE7600" />
          <path
            d="M11 25H37M11 31H37M19 18V38M29 18V38"
            stroke="#F5A800"
            strokeWidth="2"
          />
        </svg>
      );
    case "jar":
      return (
        <svg viewBox="0 0 48 48" className={className} fill="none" aria-hidden="true">
          <rect width="48" height="48" rx="12" fill="#FBE6BF" />
          <rect x="16" y="10" width="16" height="5" rx="2" fill="#022658" />
          <rect x="13" y="16" width="22" height="22" rx="6" fill="#EE7600" />
          <rect x="16" y="22" width="16" height="10" rx="2" fill="#FBE6BF" />
          <circle cx="24" cy="27" r="3" fill="#022658" />
        </svg>
      );
    case "chili":
      return (
        <svg viewBox="0 0 48 48" className={className} fill="none" aria-hidden="true">
          <rect width="48" height="48" rx="12" fill="#FBE6BF" />
          <path
            d="M29 12C30 9 33 8 35 9"
            stroke="#022658"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <path
            d="M30 13C33 17 32 28 23 35C18 38 13 38 12 36C11 34 15 31 19 27C23 23 25 16 30 13Z"
            fill="#EE7600"
          />
          <circle cx="26" cy="19" r="2.5" fill="#F5A800" />
        </svg>
      );
    case "brew":
      return (
        <svg viewBox="0 0 48 48" className={className} fill="none" aria-hidden="true">
          <rect width="48" height="48" rx="12" fill="#FBE6BF" />
          <path
            d="M19 9H29L27 16L31 21V37C31 38.7 29.7 40 28 40H20C18.3 40 17 38.7 17 37V21L21 16L19 9Z"
            fill="#022658"
          />
          <rect x="19" y="24" width="10" height="9" rx="2" fill="#F5A800" />
          <circle cx="24" cy="28.5" r="2" fill="#EE7600" />
        </svg>
      );
    case "cacao":
      return (
        <svg viewBox="0 0 48 48" className={className} fill="none" aria-hidden="true">
          <rect width="48" height="48" rx="12" fill="#FBE6BF" />
          <ellipse cx="24" cy="24" rx="11" ry="15" fill="#022658" />
          <path
            d="M24 9V39M17 14C20 18 20 30 17 34M31 14C28 18 28 30 31 34"
            stroke="#F5A800"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      );
    case "oil":
      return (
        <svg viewBox="0 0 48 48" className={className} fill="none" aria-hidden="true">
          <rect width="48" height="48" rx="12" fill="#FBE6BF" />
          <path
            d="M24 10C24 10 14 21 14 29C14 34.5 18.5 39 24 39C29.5 39 34 34.5 34 29C34 21 24 10 24 10Z"
            fill="#F5A800"
          />
          <path
            d="M24 16C24 16 18 23 18 28.5C18 31.8 20.7 34.5 24 34.5"
            stroke="#EE7600"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
        </svg>
      );
    case "pottery":
      return (
        <svg viewBox="0 0 48 48" className={className} fill="none" aria-hidden="true">
          <rect width="48" height="48" rx="12" fill="#FBE6BF" />
          <path
            d="M18 11H30L28 16C33 19 35 25 33 32C31.5 36.5 28 38 24 38C20 38 16.5 36.5 15 32C13 25 15 19 20 16L18 11Z"
            fill="#EE7600"
          />
          <path d="M15 26H33" stroke="#022658" strokeWidth="3" />
          <circle cx="24" cy="26" r="2.5" fill="#F5A800" />
        </svg>
      );
    case "gold":
      return (
        <svg viewBox="0 0 48 48" className={className} fill="none" aria-hidden="true">
          <rect width="48" height="48" rx="12" fill="#FBE6BF" />
          <circle cx="24" cy="27" r="10" stroke="#F5A800" strokeWidth="4" />
          <path d="M19 15L24 10L29 15L24 19L19 15Z" fill="#EE7600" />
          <circle cx="24" cy="27" r="4" fill="#022658" />
        </svg>
      );
    case "plush":
      return (
        <svg viewBox="0 0 48 48" className={className} fill="none" aria-hidden="true">
          <rect width="48" height="48" rx="12" fill="#FBE6BF" />
          <circle cx="16" cy="16" r="4.5" fill="#022658" />
          <circle cx="32" cy="16" r="4.5" fill="#022658" />
          <circle cx="24" cy="26" r="12" fill="#EE7600" />
          <circle cx="20" cy="24" r="2" fill="#022658" />
          <circle cx="28" cy="24" r="2" fill="#022658" />
          <ellipse cx="24" cy="29" rx="4" ry="3" fill="#FBE6BF" />
        </svg>
      );
  }
}

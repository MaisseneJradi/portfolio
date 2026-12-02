"use client";

import { useCallback, useSyncExternalStore } from "react";
import { defaultLocale, locales, type Locale, type Localized } from "@/data/profile";

/*
 * Tiny client-side locale store. The static HTML is rendered in the default
 * locale; a persisted choice is applied after hydration.
 */

const STORAGE_KEY = "locale";
const listeners = new Set<() => void>();

function isLocale(value: unknown): value is Locale {
  return locales.includes(value as Locale);
}

function getSnapshot(): Locale {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    return isLocale(stored) ? stored : defaultLocale;
  } catch {
    return defaultLocale;
  }
}

function subscribe(onChange: () => void) {
  listeners.add(onChange);
  window.addEventListener("storage", onChange);
  return () => {
    listeners.delete(onChange);
    window.removeEventListener("storage", onChange);
  };
}

export function setLocale(locale: Locale) {
  try {
    window.localStorage.setItem(STORAGE_KEY, locale);
  } catch {
    // Storage unavailable (private mode): the change still applies in memory below.
  }
  document.documentElement.lang = locale;
  listeners.forEach((listener) => listener());
}

export function useLocale(): Locale {
  return useSyncExternalStore(subscribe, getSnapshot, () => defaultLocale);
}

/** Returns a translator: `t(localizedValue)` → value in the active locale. */
export function useT() {
  const locale = useLocale();
  return useCallback(<T,>(value: Localized<T>): T => value[locale], [locale]);
}

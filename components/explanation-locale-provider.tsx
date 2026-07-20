"use client";

import { createContext, useCallback, useContext, useSyncExternalStore, type ReactNode } from "react";
import { useTranslation } from "react-i18next";
import { productConfig } from "@/config/product";
import type { LocaleId } from "@/domain/types";

const explanationLocaleChangeEvent = "michi:explanation-locale-change";
const ExplanationLocaleContext = createContext<{
  explanationLocale: LocaleId;
  setExplanationLocale: (locale: LocaleId) => void;
} | null>(null);

export function ExplanationLocaleProvider({ children, initialLocale = productConfig.defaultLocale }: { children: ReactNode; initialLocale?: LocaleId }) {
  const explanationLocale = useSyncExternalStore(
    subscribe,
    () => getSnapshot(initialLocale),
    () => initialLocale,
  );
  const setExplanationLocale = useCallback((locale: LocaleId) => {
    window.localStorage.setItem(productConfig.privacy.explanationLocaleStorageKey, locale);
    window.dispatchEvent(new Event(explanationLocaleChangeEvent));
  }, []);
  return (
    <ExplanationLocaleContext.Provider value={{ explanationLocale, setExplanationLocale }}>
      {children}
    </ExplanationLocaleContext.Provider>
  );
}

export function useExplanationLocale() {
  const context = useContext(ExplanationLocaleContext);
  if (!context) throw new Error("useExplanationLocale must be used inside ExplanationLocaleProvider");
  return context;
}

export function useExplanationTranslation() {
  const { i18n } = useTranslation();
  const { explanationLocale } = useExplanationLocale();
  return i18n.getFixedT(explanationLocale);
}

function subscribe(onStoreChange: () => void) {
  window.addEventListener("storage", onStoreChange);
  window.addEventListener(explanationLocaleChangeEvent, onStoreChange);
  return () => {
    window.removeEventListener("storage", onStoreChange);
    window.removeEventListener(explanationLocaleChangeEvent, onStoreChange);
  };
}

function getSnapshot(fallbackLocale: LocaleId): LocaleId {
  const stored = window.localStorage.getItem(productConfig.privacy.explanationLocaleStorageKey) as LocaleId | null;
  return productConfig.locales.some((locale) => locale.id === stored) ? stored as LocaleId : fallbackLocale;
}

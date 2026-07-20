"use client";

import { createInstance } from "i18next";
import { createContext, useCallback, useContext, useEffect, useState, useSyncExternalStore, type ReactNode } from "react";
import { I18nextProvider, initReactI18next, useTranslation } from "react-i18next";
import { productConfig } from "@/config/product";
import { messages } from "@/content/messages";
import type { LocaleId } from "@/domain/types";

const preferenceKey = "michi.ui-locale";
const localeChangeEvent = "michi:locale-change";

function createI18n(locale: LocaleId) {
  const instance = createInstance();
  void instance.use(initReactI18next).init({
    resources: Object.fromEntries(
      Object.entries(messages).map(([id, translation]) => [id, { translation }]),
    ),
    lng: locale,
    fallbackLng: productConfig.defaultLocale,
    interpolation: { escapeValue: false },
    initAsync: false,
    returnNull: false,
  });
  return instance;
}

export function LocaleProvider({ children, initialLocale = productConfig.defaultLocale }: { children: ReactNode; initialLocale?: LocaleId }) {
  const [i18n] = useState(() => createI18n(initialLocale));
  const locale = useSyncExternalStore(
    subscribeToLocale,
    () => getLocaleSnapshot(initialLocale),
    () => initialLocale,
  );
  const setLocale = useCallback((nextLocale: LocaleId) => {
    window.localStorage.setItem(preferenceKey, nextLocale);
    window.dispatchEvent(new Event(localeChangeEvent));
  }, []);

  useEffect(() => {
    const definition = productConfig.locales.find((candidate) => candidate.id === locale);
    if (!definition) return;
    void i18n.changeLanguage(locale);
    document.documentElement.lang = locale;
    document.documentElement.dir = definition.direction;
  }, [i18n, locale]);

  return (
    <I18nextProvider i18n={i18n}>
      <LocaleContext.Provider value={{ locale, setLocale }}>
        {children}
      </LocaleContext.Provider>
    </I18nextProvider>
  );
}

function subscribeToLocale(onStoreChange: () => void) {
  window.addEventListener("storage", onStoreChange);
  window.addEventListener(localeChangeEvent, onStoreChange);
  return () => {
    window.removeEventListener("storage", onStoreChange);
    window.removeEventListener(localeChangeEvent, onStoreChange);
  };
}

function getLocaleSnapshot(fallbackLocale: LocaleId): LocaleId {
  const stored = window.localStorage.getItem(preferenceKey) as LocaleId | null;
  return productConfig.locales.some((candidate) => candidate.id === stored)
    ? (stored as LocaleId)
    : fallbackLocale;
}

const LocaleContext = createContext<{
  locale: LocaleId;
  setLocale: (locale: LocaleId) => void;
} | null>(null);

export function useLocale() {
  const context = useContext(LocaleContext);
  if (!context) throw new Error("useLocale must be used inside LocaleProvider");
  return context;
}

export function useMichiTranslation() {
  return useTranslation().t;
}

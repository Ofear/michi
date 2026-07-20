"use client";

import { createContext, useCallback, useContext, useSyncExternalStore, type ReactNode } from "react";
import { productConfig } from "@/config/product";
import type { JapaneseDisplayMode } from "@/domain/types";

export const japaneseDisplayModes = ["kana", "furigana", "kanji", "romaji"] as const;

const displayChangeEvent = "michi:japanese-display-change";
const JapaneseDisplayContext = createContext<{ mode: JapaneseDisplayMode; setMode: (mode: JapaneseDisplayMode) => void } | null>(null);

export function JapaneseDisplayProvider({ children, initialMode = productConfig.onboarding.defaultDisplayMode }: { children: ReactNode; initialMode?: JapaneseDisplayMode }) {
  const mode = useSyncExternalStore(
    subscribe,
    () => getSnapshot(initialMode),
    () => initialMode,
  );
  const setMode = useCallback((nextMode: JapaneseDisplayMode) => {
    window.localStorage.setItem(productConfig.privacy.displayStorageKey, nextMode);
    window.dispatchEvent(new Event(displayChangeEvent));
  }, []);
  return <JapaneseDisplayContext.Provider value={{ mode, setMode }}>{children}</JapaneseDisplayContext.Provider>;
}

export function useJapaneseDisplay() {
  const context = useContext(JapaneseDisplayContext);
  if (!context) throw new Error("useJapaneseDisplay must be used inside JapaneseDisplayProvider");
  return context;
}

export function JapaneseText({ kanji, kana, romaji, furigana, className }: {
  kanji: string;
  kana: string;
  romaji: string;
  furigana?: Array<{ base: string; reading?: string }>;
  className?: string;
}) {
  const { mode } = useJapaneseDisplay();
  if (mode === "romaji") return <span className={className} lang="ja-Latn">{romaji}</span>;
  if (mode === "kana") return <span className={className} lang="ja">{kana}</span>;
  if (mode === "kanji") return <span className={className} lang="ja">{kanji}</span>;
  if (!furigana?.length && kanji === kana) return <span className={className} lang="ja">{kanji}</span>;
  return <span className={className} lang="ja">{furigana?.length ? furigana.map((segment, index) => segment.reading ? <ruby key={`${segment.base}-${index}`}>{segment.base}<rt>{segment.reading}</rt></ruby> : <span key={`${segment.base}-${index}`}>{segment.base}</span>) : <ruby>{kanji}<rt>{kana}</rt></ruby>}</span>;
}

function subscribe(onStoreChange: () => void) {
  window.addEventListener("storage", onStoreChange);
  window.addEventListener(displayChangeEvent, onStoreChange);
  return () => {
    window.removeEventListener("storage", onStoreChange);
    window.removeEventListener(displayChangeEvent, onStoreChange);
  };
}

function getSnapshot(fallbackMode: JapaneseDisplayMode): JapaneseDisplayMode {
  const stored = window.localStorage.getItem(productConfig.privacy.displayStorageKey);
  return japaneseDisplayModes.includes(stored as JapaneseDisplayMode) ? stored as JapaneseDisplayMode : fallbackMode;
}

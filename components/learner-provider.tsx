"use client";

import { createContext, useCallback, useContext, useMemo, useSyncExternalStore, type ReactNode } from "react";
import { productConfig } from "@/config/product";
import { getStarterLessonId } from "@/content/curriculum";
import { canonicalCurriculum } from "@/content/curriculum-graph";
import { demoLearner } from "@/content/learner";
import type { LearnerSnapshot, LearningPlan } from "@/domain/types";

const planChangeEvent = "michi:learning-plan-change";

const LearnerContext = createContext<{
  learner: LearnerSnapshot;
  plan: LearningPlan | null;
  savePlan: (plan: LearningPlan) => void;
} | null>(null);

export function LearnerProvider({ children }: { children: ReactNode }) {
  const serializedPlan = useSyncExternalStore(subscribe, readPlan, () => "");
  const plan = useMemo(() => parsePlan(serializedPlan), [serializedPlan]);
  const learner = useMemo<LearnerSnapshot>(() => plan ? {
    ...demoLearner,
    activeStageId: plan.placementStageId,
    currentLessonId: getStarterLessonId(plan.placementStageId),
    weeklyTargetMinutes: plan.dailyMinutes * 5,
  } : demoLearner, [plan]);
  const savePlan = useCallback((nextPlan: LearningPlan) => {
    window.localStorage.setItem(productConfig.privacy.onboardingStorageKey, JSON.stringify({ ...nextPlan, completedAt: new Date().toISOString() }));
    window.dispatchEvent(new Event(planChangeEvent));
  }, []);
  return <LearnerContext.Provider value={{ learner, plan, savePlan }}>{children}</LearnerContext.Provider>;
}

export function useLearner() {
  const context = useContext(LearnerContext);
  if (!context) throw new Error("useLearner must be used inside LearnerProvider");
  return context;
}

function subscribe(onStoreChange: () => void) {
  window.addEventListener("storage", onStoreChange);
  window.addEventListener(planChangeEvent, onStoreChange);
  return () => {
    window.removeEventListener("storage", onStoreChange);
    window.removeEventListener(planChangeEvent, onStoreChange);
  };
}

function readPlan(): string {
  return window.localStorage.getItem(productConfig.privacy.onboardingStorageKey) ?? "";
}

function parsePlan(serialized: string): LearningPlan | null {
  if (!serialized) return null;
  try {
    const value = JSON.parse(serialized) as Partial<LearningPlan>;
    const localeValid = productConfig.locales.some((locale) => locale.id === value.interfaceLocale);
    const pathValid = canonicalCurriculum.paths.some((path) => path.id === value.activePathId);
    const stageValid = ["a0", "a1", "a2", "b1", "b2", "c1", "c2"].includes(value.placementStageId ?? "");
    const paceValid = typeof value.dailyMinutes === "number" && productConfig.learningPolicy.dailyPaceOptions.includes(value.dailyMinutes);
    return localeValid && pathValid && stageValid && paceValid ? value as LearningPlan : null;
  } catch {
    return null;
  }
}

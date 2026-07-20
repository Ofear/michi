"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { useExplanationLocale } from "@/components/explanation-locale-provider";
import { useJapaneseDisplay } from "@/components/japanese-display";
import { useLocale } from "@/components/locale-provider";
import { productConfig } from "@/config/product";
import { canonicalCurriculum } from "@/content/curriculum-graph";
import { canonicalCurriculumPackage } from "@/content/curriculum-package";
import { starterLessonIds } from "@/content/lesson-manifest";
import { skillIds } from "@/domain/curriculum";
import type { CurriculumVersion } from "@/domain/curriculum";
import type { AssessmentDefinition } from "@/domain/assessment";
import type { VersionedConversationScenario } from "@/domain/authored-content";
import type { LearnerSnapshot, LearnerStateResponse, LearningPlan, LessonDefinition, ReviewQueueItem } from "@/domain/types";
import { readApiErrorKey } from "@/lib/http/client-error";
import { learnerPersistenceWarningEvent, learnerStateInvalidatedEvent } from "@/lib/learner/client-state";
import { learnerStateResponseSchema, learningPlanSchema } from "@/lib/learner/plan";

const planChangeEvent = "michi:learning-plan-change";

const LearnerContext = createContext<{
  learner: LearnerSnapshot;
  curriculumVersionId: string;
  curriculum: CurriculumVersion;
  scenarios: VersionedConversationScenario[];
  assessments: AssessmentDefinition[];
  currentLesson: LessonDefinition | null;
  plan: LearningPlan | null;
  reviewQueue: ReviewQueueItem[];
  isReadyForOnboarding: boolean;
  persistenceNoticeKey: string | null;
  dismissPersistenceNotice: () => void;
  savePlan: (plan: LearningPlan) => Promise<void>;
  refreshLearner: () => Promise<void>;
} | null>(null);

export function LearnerProvider({ children, initialState }: { children: ReactNode; initialState: LearnerStateResponse }) {
  const { setLocale } = useLocale();
  const { setExplanationLocale } = useExplanationLocale();
  const { setMode } = useJapaneseDisplay();
  const serializedPlan = useSyncExternalStore(subscribe, readPlan, () => "");
  const hydrationReady = useSyncExternalStore(subscribeToHydration, () => true, () => false);
  const cachedPlan = useMemo(() => parsePlan(serializedPlan), [serializedPlan]);
  const [serverState, setServerState] = useState<Extract<LearnerStateResponse, { state: "ready" }> | null>(
    initialState.state === "ready" ? initialState : null,
  );
  const [persistenceNoticeKey, setPersistenceNoticeKey] = useState<string | null>(null);
  const [offlineLesson, setOfflineLesson] = useState<LessonDefinition | null>(null);

  const applyServerState = useCallback((value: unknown) => {
    const parsed = learnerStateResponseSchema.safeParse(value);
    if (!parsed.success || parsed.data.state !== "ready") return false;
    setServerState(parsed.data);
    cachePlan(parsed.data.plan);
    setLocale(parsed.data.plan.interfaceLocale);
    setExplanationLocale(parsed.data.plan.explanationLocale);
    setMode(parsed.data.plan.japaneseDisplayMode);
    return true;
  }, [setExplanationLocale, setLocale, setMode]);

  const refreshLearner = useCallback(async () => {
    try {
      const response = await fetch("/api/learner", { headers: { accept: "application/json" } });
      if (!response.ok) {
        setPersistenceNoticeKey(await readApiErrorKey(response, "errors.server"));
        return;
      }
      if (applyServerState(await response.json())) setPersistenceNoticeKey(null);
      else setPersistenceNoticeKey("errors.server");
    } catch {
      setPersistenceNoticeKey("errors.network");
    }
  }, [applyServerState]);

  useEffect(() => {
    const refresh = () => void refreshLearner();
    const initialRefresh = window.setTimeout(refresh, 0);
    window.addEventListener("online", refresh);
    window.addEventListener(learnerStateInvalidatedEvent, refresh);
    const showPersistenceWarning = () => setPersistenceNoticeKey("errors.progressNotSaved");
    window.addEventListener(learnerPersistenceWarningEvent, showPersistenceWarning);
    return () => {
      window.clearTimeout(initialRefresh);
      window.removeEventListener("online", refresh);
      window.removeEventListener(learnerStateInvalidatedEvent, refresh);
      window.removeEventListener(learnerPersistenceWarningEvent, showPersistenceWarning);
    };
  }, [refreshLearner]);

  const plan = serverState?.plan ?? cachedPlan;
  const curriculumVersionId = serverState?.curriculumVersionId ?? canonicalCurriculum.id;
  const curriculum = serverState?.curriculum ?? canonicalCurriculum;
  const scenarios = serverState?.scenarios ?? canonicalCurriculumPackage.scenarios;
  const assessments = serverState?.assessments ?? canonicalCurriculumPackage.assessments;
  const learner = serverState?.learner ?? createOfflineLearner(plan);
  useEffect(() => {
    if (serverState?.currentLesson || !plan) return;
    let active = true;
    const lessonId = starterLessonIds[plan.placementStageId];
    void import("@/content/curriculum")
      .then(({ getLessonById }) => {
        if (active) setOfflineLesson(getLessonById(lessonId));
      })
      .catch(() => {
        if (active) setPersistenceNoticeKey("errors.network");
      });
    return () => { active = false; };
  }, [plan, serverState?.currentLesson]);
  const currentLesson = serverState?.currentLesson
    ?? (plan && offlineLesson?.id === learner.currentLessonId ? offlineLesson : null);
  const reviewQueue = serverState?.reviewQueue ?? [];
  const isReadyForOnboarding = initialState.state === "ready" || hydrationReady;
  const savePlan = useCallback(async (nextPlan: LearningPlan) => {
    const parsed = learningPlanSchema.parse(nextPlan);
    cachePlan(parsed);
    setLocale(parsed.interfaceLocale);
    setExplanationLocale(parsed.explanationLocale);
    setMode(parsed.japaneseDisplayMode);
    try {
      const response = await fetch("/api/learner", {
        method: "PATCH",
        headers: { "content-type": "application/json", accept: "application/json" },
        body: JSON.stringify(parsed),
      });
      if (!response.ok) {
        setPersistenceNoticeKey(await readApiErrorKey(response, "errors.server"));
        return;
      }
      if (applyServerState(await response.json())) setPersistenceNoticeKey(null);
      else setPersistenceNoticeKey("errors.server");
    } catch {
      setPersistenceNoticeKey("errors.network");
    }
  }, [applyServerState, setExplanationLocale, setLocale, setMode]);

  const dismissPersistenceNotice = useCallback(() => setPersistenceNoticeKey(null), []);

  return <LearnerContext.Provider value={{ learner, curriculumVersionId, curriculum, scenarios, assessments, currentLesson, plan, reviewQueue, isReadyForOnboarding, persistenceNoticeKey, dismissPersistenceNotice, savePlan, refreshLearner }}>{children}</LearnerContext.Provider>;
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
  try {
    return window.localStorage.getItem(productConfig.privacy.onboardingStorageKey) ?? "";
  } catch {
    return "";
  }
}

function subscribeToHydration() {
  return () => undefined;
}

function cachePlan(plan: LearningPlan) {
  try {
    window.localStorage.setItem(
      productConfig.privacy.onboardingStorageKey,
      JSON.stringify({ ...plan, cachedAt: new Date().toISOString() }),
    );
    window.dispatchEvent(new Event(planChangeEvent));
  } catch {
    window.dispatchEvent(new Event(learnerPersistenceWarningEvent));
  }
}

function parsePlan(serialized: string): LearningPlan | null {
  if (!serialized) return null;
  try {
    const value: unknown = JSON.parse(serialized);
    if (!value || typeof value !== "object") return null;
    const cached = value as Record<string, unknown>;
    const parsed = learningPlanSchema.safeParse({
      ...cached,
      explanationLocale: cached.explanationLocale ?? productConfig.defaultLocale,
      japaneseDisplayMode: cached.japaneseDisplayMode ?? productConfig.onboarding.defaultDisplayMode,
    });
    return parsed.success ? parsed.data : null;
  } catch {
    return null;
  }
}

function createOfflineLearner(plan: LearningPlan | null): LearnerSnapshot {
  const stageId = plan?.placementStageId ?? "a0";
  const skillScores: Record<string, number> = {};
  for (const skillId of skillIds) skillScores[skillId] = 0;
  return {
    displayName: "Learner",
    activeStageId: stageId,
    currentLessonId: starterLessonIds[stageId],
    weeklyMinutes: 0,
    weeklyTargetMinutes: (plan?.dailyMinutes ?? productConfig.learningPolicy.defaultDailyMinutes)
      * productConfig.learningPolicy.weeklyStudyDays,
    dueReviews: 0,
    completedCanDos: 0,
    completedCanDoNodeIds: [],
    skillScores,
    nextActivityNodeId: `${stageId}-foundation`,
    nextActivityReason: "path-progression",
    nextActivityKind: "lesson",
  };
}

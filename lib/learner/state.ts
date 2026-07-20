import { asc, eq } from "drizzle-orm";
import { productConfig } from "@/config/product";
import { getDb } from "@/db";
import { learnerEvents, reviewCards } from "@/db/schema";
import type { LearnerStateResponse, LearningPlan } from "@/domain/types";
import { CurriculumPackageUnavailableError, getCurriculumPackage } from "@/lib/curriculum/package";
import { getLearnerProfile } from "@/lib/learner/profile";
import { learningPlanSchema } from "@/lib/learner/plan";
import { deriveLearnerSnapshot } from "@/lib/learner/snapshot";
import { serializedReviewCardSchema } from "@/lib/learning/review-card";

export async function getLearnerState(
  identityKey: string,
  displayName: string,
): Promise<LearnerStateResponse> {
  const profile = await getLearnerProfile(identityKey);
  if (!profile) return { state: "uninitialized" };
  const db = getDb();
  const [events, cards, curriculumPackage] = await Promise.all([
    db.select().from(learnerEvents).where(eq(learnerEvents.learnerId, profile.id)).orderBy(asc(learnerEvents.occurredAt)),
    db.select().from(reviewCards).where(eq(reviewCards.learnerId, profile.id)).orderBy(asc(reviewCards.dueAt)),
    getCurriculumPackage(profile.curriculumVersionId),
  ]);
  const candidatePlan = learningPlanSchema.safeParse({
    interfaceLocale: profile.interfaceLocale,
    explanationLocale: profile.explanationLocale,
    japaneseDisplayMode: profile.preferencesJson.japaneseDisplayMode,
    activePathId: profile.activePathId,
    placementStageId: profile.placementStageId,
    dailyMinutes: profile.dailyMinutes,
  });
  const plan: LearningPlan = candidatePlan.success ? candidatePlan.data : learningPlanSchema.parse({
    interfaceLocale: productConfig.defaultLocale,
    explanationLocale: productConfig.defaultLocale,
    japaneseDisplayMode: productConfig.onboarding.defaultDisplayMode,
    activePathId: curriculumPackage.curriculum.paths[0].id,
    placementStageId: "a0",
    dailyMinutes: productConfig.learningPolicy.defaultDailyMinutes,
  });
  const reviewQueue = cards.flatMap((card) => {
    const parsedCard = serializedReviewCardSchema.safeParse(card.cardJson);
    const nodeId = card.cardJson.nodeId;
    if (!parsedCard.success || typeof nodeId !== "string") return [];
    return [{ contentId: card.contentId, nodeId, dueAt: card.dueAt, card: parsedCard.data }];
  });
  const learner = deriveLearnerSnapshot({
    displayName,
    plan,
    events,
    reviewCards: cards,
    content: {
      curriculum: curriculumPackage.curriculum,
      lessons: curriculumPackage.lessons,
      scenarios: curriculumPackage.scenarios,
      assessments: curriculumPackage.assessments,
    },
  });
  const currentLesson = curriculumPackage.lessons.find((lesson) => lesson.id === learner.currentLessonId);
  if (!currentLesson) throw new CurriculumPackageUnavailableError(profile.curriculumVersionId);
  return {
    state: "ready",
    curriculumVersionId: profile.curriculumVersionId,
    curriculum: curriculumPackage.curriculum,
    scenarios: curriculumPackage.scenarios,
    assessments: curriculumPackage.assessments,
    plan,
    learner,
    currentLesson,
    reviewQueue,
  };
}

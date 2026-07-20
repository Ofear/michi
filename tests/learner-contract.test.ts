import { describe, expect, it } from "vitest";
import { productConfig } from "@/config/product";
import { getLessonById, getStarterLessonId } from "@/content/curriculum";
import { canonicalCurriculum } from "@/content/curriculum-graph";
import { canonicalCurriculumPackage } from "@/content/curriculum-package";
import { starterLessonIds } from "@/content/lesson-manifest";
import { stageIds } from "@/domain/curriculum";
import { learnerStateResponseSchema } from "@/lib/learner/plan";

describe("learner response lesson boundary", () => {
  it("keeps the lightweight starter manifest aligned with the canonical lesson registry", () => {
    for (const stageId of stageIds) expect(starterLessonIds[stageId]).toBe(getStarterLessonId(stageId));
  });

  it("rejects current lesson content that does not match the learner snapshot", () => {
    const lesson = getLessonById(starterLessonIds.a0);
    const state = {
      state: "ready" as const,
      curriculumVersionId: canonicalCurriculum.id,
      curriculum: canonicalCurriculum,
      scenarios: canonicalCurriculumPackage.scenarios,
      assessments: canonicalCurriculumPackage.assessments,
      plan: {
        interfaceLocale: "en" as const,
        explanationLocale: "en" as const,
        japaneseDisplayMode: "furigana" as const,
        activePathId: canonicalCurriculum.paths[0].id,
        placementStageId: "a0" as const,
        dailyMinutes: productConfig.learningPolicy.defaultDailyMinutes,
      },
      learner: {
        displayName: "Learner",
        activeStageId: "a0" as const,
        currentLessonId: lesson.id,
        weeklyMinutes: 0,
        weeklyTargetMinutes: 100,
        dueReviews: 0,
        completedCanDos: 0,
        completedCanDoNodeIds: [],
        skillScores: {},
        nextActivityNodeId: "a0-foundation",
        nextActivityReason: "path-progression" as const,
        nextActivityKind: "lesson" as const,
      },
      currentLesson: { ...lesson, id: "different-lesson" },
      reviewQueue: [],
    };

    expect(learnerStateResponseSchema.safeParse(state).success).toBe(false);
    expect(learnerStateResponseSchema.safeParse({ ...state, currentLesson: lesson }).success).toBe(true);
    expect(learnerStateResponseSchema.safeParse({ ...state, currentLesson: lesson, curriculumVersionId: "different-version" }).success).toBe(false);
    expect(learnerStateResponseSchema.safeParse({ ...state, currentLesson: lesson, plan: { ...state.plan, activePathId: "missing-path" } }).success).toBe(false);
  });
});

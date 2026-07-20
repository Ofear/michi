import { describe, expect, it } from "vitest";
import { assessments, getAssessmentLocalization } from "@/content/assessments";
import { canonicalCurriculum } from "@/content/curriculum-graph";
import type { LearnerSnapshot } from "@/domain/types";
import { isAssessmentEvidenceComplete } from "@/lib/assessment/client-contract";
import { selectStageAssessment } from "@/lib/assessment/selection";

const baseLearner: LearnerSnapshot = {
  displayName: "Learner",
  activeStageId: "a0",
  currentLessonId: "a0-japanese-rhythm",
  weeklyMinutes: 0,
  weeklyTargetMinutes: 100,
  dueReviews: 0,
  completedCanDos: 0,
  completedCanDoNodeIds: [],
  skillScores: {},
  nextActivityNodeId: "a0-foundation",
  nextActivityReason: "path-progression",
  nextActivityKind: "lesson",
};

describe("assessment learner contract", () => {
  it("selects the active stage assessment without substituting the B1 destination", () => {
    const a0Selection = selectStageAssessment(baseLearner);
    expect(a0Selection.node?.id).toBe("a0-assessment");
    expect(a0Selection.assessment?.id).toBe("a0-first-interaction-v1");
    expect(a0Selection.unlocked).toBe(false);

    const a1Selection = selectStageAssessment({
      ...baseLearner,
      activeStageId: "a1",
      currentLessonId: "a1-first-request",
      nextActivityNodeId: "a1-foundation",
    });
    expect(a1Selection.node?.id).toBe("a1-assessment");
    expect(a1Selection.assessment?.id).toBe("assessment-a1");
  });

  it("unlocks evidence only when the authoritative next activity is that assessment", () => {
    const selection = selectStageAssessment({
      ...baseLearner,
      nextActivityNodeId: "a0-assessment",
      nextActivityKind: "assessment",
    });
    expect(selection.unlocked).toBe(true);
  });

  it("requires every authored transcript and audio asset before human review", () => {
    const assessment = assessments[0];
    const completeEvidence = Object.fromEntries(assessment.tasks.map((task, index) => [
      task.id,
      { transcript: `response-${index}`, audioAssetId: `00000000-0000-4000-8000-00000000000${index}` },
    ]));
    expect(isAssessmentEvidenceComplete(assessment, completeEvidence)).toBe(true);
    expect(isAssessmentEvidenceComplete(assessment, {
      ...completeEvidence,
      [assessment.tasks[0].id]: { transcript: "response without audio" },
    })).toBe(false);
  });

  it("localizes every task for every required release locale", () => {
    for (const assessment of assessments) {
      for (const locale of canonicalCurriculum.requiredLocales) {
        const localization = getAssessmentLocalization(assessment, locale as "en" | "ja" | "he" | "ar");
        expect(localization.title, assessment.id + ":" + locale).toBeTruthy();
        for (const task of assessment.tasks) {
          expect(localization.tasks[task.id]?.categoryLabel, task.id + ":" + locale).toBeTruthy();
          expect(localization.tasks[task.id]?.scenario, task.id + ":" + locale).toBeTruthy();
        }
      }
    }
  });
});

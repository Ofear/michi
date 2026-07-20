import type { AssessmentDecision, AssessmentDefinition } from "@/domain/assessment";

export type HumanAssessmentEvidence = {
  reviewerIdentity?: string;
  taskScores: Record<string, Partial<Record<AssessmentDefinition["rubricDimensions"][number], number>>>;
  reviewedAt?: string;
};

export function decideAssessment(
  assessment: AssessmentDefinition,
  evidence: HumanAssessmentEvidence,
): AssessmentDecision {
  const missingTaskIds = assessment.tasks
    .filter((task) => !evidence.taskScores[task.id])
    .map((task) => task.id);
  if (
    missingTaskIds.length > 0
    || (assessment.requiresHumanReview && (!evidence.reviewerIdentity || !evidence.reviewedAt))
  ) {
    return { status: "awaiting-human-review", overallScore: 0, failedDimensions: [], missingTaskIds };
  }

  const dimensionScores = assessment.rubricDimensions.map((dimension) => {
    const scores = assessment.tasks
      .map((task) => evidence.taskScores[task.id]?.[dimension])
      .filter((score): score is number => typeof score === "number")
      .map(clamp);
    return { dimension, score: scores.length === assessment.tasks.length ? average(scores) : 0 };
  });
  const overallScore = average(dimensionScores.map((item) => item.score));
  const failedDimensions = dimensionScores
    .filter((item) => item.score < assessment.minimumDimensionScore)
    .map((item) => item.dimension);
  return {
    status: overallScore >= assessment.threshold && failedDimensions.length === 0 ? "pass" : "not-yet",
    overallScore,
    failedDimensions,
    missingTaskIds,
  };
}

function average(values: number[]): number {
  return values.length === 0 ? 0 : values.reduce((sum, value) => sum + value, 0) / values.length;
}

function clamp(value: number): number {
  return Math.min(1, Math.max(0, value));
}

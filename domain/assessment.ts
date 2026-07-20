import type { SkillId } from "@/domain/curriculum";
import type { StageId } from "@/domain/types";

export type AssessmentTask = {
  id: string;
  category: string;
  requiredEvidence: Array<"transcript" | "audio" | "human-rubric">;
};

export type AssessmentTaskLocalization = {
  categoryLabel: string;
  scenario: string;
};

export type AssessmentLocalization = {
  title: string;
  description: string;
  tasks: Record<string, AssessmentTaskLocalization>;
};

export type AssessmentDefinition = {
  id: string;
  stageId: StageId;
  certification: string;
  reviewStatus: "draft" | "reviewed";
  threshold: number;
  minimumDimensionScore: number;
  requiresHumanReview: boolean;
  skillIds: SkillId[];
  rubricDimensions: Array<"comprehensibility" | "interaction" | "repair" | "appropriateness" | "task-completion">;
  tasks: AssessmentTask[];
  localizations: Record<string, AssessmentLocalization>;
};

export type AssessmentDecision = {
  status: "awaiting-human-review" | "pass" | "not-yet";
  overallScore: number;
  failedDimensions: string[];
  missingTaskIds: string[];
};

export type AssessmentTask = {
  id: string;
  category: "food" | "transport" | "social" | "problem-resolution";
  scenario: string;
  requiredEvidence: Array<"transcript" | "audio" | "human-rubric">;
};

export type AssessmentDefinition = {
  id: string;
  stageId: "b1";
  title: string;
  certification: string;
  threshold: number;
  minimumDimensionScore: number;
  requiresHumanReview: true;
  rubricDimensions: Array<"comprehensibility" | "interaction" | "repair" | "appropriateness" | "task-completion">;
  tasks: AssessmentTask[];
};

export type AssessmentDecision = {
  status: "awaiting-human-review" | "pass" | "not-yet";
  overallScore: number;
  failedDimensions: string[];
  missingTaskIds: string[];
};


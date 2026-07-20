import { assessments, getAssessmentById } from "@/content/assessments";
import { canonicalCurriculum } from "@/content/curriculum-graph";
import type { AssessmentDefinition } from "@/domain/assessment";
import type { CurriculumNode, CurriculumVersion } from "@/domain/curriculum";
import type { LearnerSnapshot } from "@/domain/types";

export type StageAssessmentSelection = {
  assessment: AssessmentDefinition | undefined;
  node: CurriculumNode | undefined;
  unlocked: boolean;
};

export function selectStageAssessment(
  learner: LearnerSnapshot,
  curriculum: CurriculumVersion = canonicalCurriculum,
  definitions: readonly AssessmentDefinition[] = assessments,
): StageAssessmentSelection {
  const nextNode = curriculum.nodes.find((node) => node.id === learner.nextActivityNodeId);
  const stageAssessmentNode = nextNode?.assessmentId
    ? nextNode
    : curriculum.nodes.find((node) => node.stageId === learner.activeStageId && Boolean(node.assessmentId));
  const assessment = stageAssessmentNode?.assessmentId
    ? getAssessmentById(stageAssessmentNode.assessmentId, definitions)
    : undefined;
  return {
    assessment,
    node: stageAssessmentNode,
    unlocked: learner.nextActivityKind === "assessment" && nextNode?.id === stageAssessmentNode?.id,
  };
}

import { stageIds, type CurriculumNode, type CurriculumVersion, type SkillId } from "@/domain/curriculum";

export type LearningEvidence = {
  completedNodeIds: Set<string>;
  skillMastery: Partial<Record<SkillId, number>>;
  dueReviewNodeIds: string[];
  activePathId: string;
  placementStageId?: CurriculumNode["stageId"];
};

export type ActivitySelection = {
  node: CurriculumNode;
  reason: "due-review" | "remediation" | "path-progression";
};

export function selectNextActivity(
  curriculum: CurriculumVersion,
  evidence: LearningEvidence,
  masteryThreshold: number,
): ActivitySelection | null {
  const nodesById = new Map(curriculum.nodes.map((node) => [node.id, node]));
  const path = curriculum.paths.find((candidate) => candidate.id === evidence.activePathId) ?? curriculum.paths[0];
  const completedAssessmentStages = new Set(
    curriculum.nodes
      .filter((node) => ["assessment", "human-evaluation", "certification"].includes(node.type) && evidence.completedNodeIds.has(node.id))
      .map((node) => node.stageId),
  );

  for (const nodeId of evidence.dueReviewNodeIds) {
    const node = nodesById.get(nodeId);
    if (node) return { node, reason: "due-review" };
  }

  const weakSkill = Object.entries(evidence.skillMastery)
    .filter(([, score]) => (score ?? 0) < masteryThreshold)
    .sort((left, right) => (left[1] ?? 0) - (right[1] ?? 0))[0]?.[0] as SkillId | undefined;

  if (weakSkill) {
    const remediation = curriculum.nodes.find(
      (node) => node.type === "remediation"
        && !completedAssessmentStages.has(node.stageId)
        && node.skillIds.includes(weakSkill)
        && isUnlocked(node.id, curriculum, evidence),
    );
    if (remediation) return { node: remediation, reason: "remediation" };
  }

  for (const nodeId of path.nodeIds) {
    const node = nodesById.get(nodeId);
    if (node && !evidence.completedNodeIds.has(node.id) && isUnlocked(node.id, curriculum, evidence)) {
      return { node, reason: "path-progression" };
    }
  }

  return null;
}

function isUnlocked(nodeId: string, curriculum: CurriculumVersion, evidence: LearningEvidence): boolean {
  const candidate = curriculum.nodes.find((node) => node.id === nodeId);
  if (candidate && evidence.placementStageId) {
    const candidateIndex = stageIds.indexOf(candidate.stageId);
    const placementIndex = stageIds.indexOf(evidence.placementStageId);
    if (candidateIndex < placementIndex) return false;
    if (candidateIndex === placementIndex && nodeId.endsWith("-foundation")) return true;
  }
  if (curriculum.entryNodeIds.includes(nodeId)) return true;
  const prerequisites = curriculum.edges
    .filter((edge) => edge.targetId === nodeId && ["requires", "unlocks", "remediates"].includes(edge.type))
    .map((edge) => edge.sourceId);
  return prerequisites.length === 0 || prerequisites.every((prerequisite) => evidence.completedNodeIds.has(prerequisite));
}

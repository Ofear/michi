import { productConfig } from "@/config/product";
import { assessments } from "@/content/assessments";
import { lessons } from "@/content/curriculum";
import { canonicalCurriculum } from "@/content/curriculum-graph";
import { conversationScenarios, type ConversationScenario } from "@/content/practice";
import type { AssessmentDefinition } from "@/domain/assessment";
import { stageIds, type CurriculumVersion, type SkillId } from "@/domain/curriculum";
import type { LearnerSnapshot, LearningPlan, LessonDefinition } from "@/domain/types";
import { deriveMasterySummary, type MasteryEvidence } from "@/lib/learning/mastery";
import { selectNextActivity } from "@/lib/learning/selector";

export type StoredLearnerEvent = {
  id: string;
  eventType: string;
  nodeId: string | null;
  occurredAt: string;
  payloadJson: Record<string, unknown>;
};

export type StoredReviewCard = {
  contentId: string;
  dueAt: string;
  cardJson: Record<string, unknown>;
};

export type LearnerContent = {
  curriculum: CurriculumVersion;
  lessons: readonly LessonDefinition[];
  scenarios: readonly ConversationScenario[];
  assessments: readonly AssessmentDefinition[];
};

const canonicalLearnerContent: LearnerContent = {
  curriculum: canonicalCurriculum,
  lessons,
  scenarios: conversationScenarios,
  assessments,
};

export function deriveLearnerSnapshot(input: {
  displayName: string;
  plan: LearningPlan;
  events: StoredLearnerEvent[];
  reviewCards: StoredReviewCard[];
  at?: Date;
  content?: LearnerContent;
}): LearnerSnapshot {
  const at = input.at ?? new Date();
  const content = input.content ?? canonicalLearnerContent;
  const nodesById = new Map(content.curriculum.nodes.map((node) => [node.id, node]));
  const completedLessonIds = deriveCompletedLessonIds(input.events, content);
  const completedNodeIds = deriveCompletedNodeIds(input.events, completedLessonIds, content);
  const masteryEvidence: MasteryEvidence[] = [];

  for (const event of input.events) {
    if (event.eventType === "answer-recorded" && event.nodeId && typeof event.payloadJson.correct === "boolean") {
      const node = nodesById.get(event.nodeId);
      if (!node) continue;
      for (const skillId of node.skillIds) {
        masteryEvidence.push({
          id: `${event.id}:${skillId}`,
          skillId,
          score: event.payloadJson.correct ? 1 : 0,
          weight: 1,
          observedAt: event.occurredAt,
          source: "lesson",
        });
      }
    }
    if (event.eventType === "assessment-completed" && typeof event.payloadJson.score === "number") {
      const assessmentId = event.payloadJson.assessmentId;
      const assessment = typeof assessmentId === "string" ? content.assessments.find((candidate) => candidate.id === assessmentId) : undefined;
      if (!assessment) continue;
      for (const skillId of assessment.skillIds) {
        masteryEvidence.push({
          id: `${event.id}:${skillId}`,
          skillId,
          score: event.payloadJson.score,
          weight: 2,
          observedAt: event.occurredAt,
          source: "human-evaluation",
        });
      }
    }
  }

  const mastery = deriveMasterySummary(
    masteryEvidence,
    at,
    productConfig.learningPolicy.evidenceHalfLifeDays,
  );
  const skillMastery: Partial<Record<SkillId, number>> = {};
  const skillScores: Record<string, number> = {};
  for (const item of mastery) {
    skillMastery[item.skillId] = item.score;
    skillScores[item.skillId] = item.score;
  }

  const dueReviewNodeIds = input.reviewCards
    .filter((card) => new Date(card.dueAt).getTime() <= at.getTime())
    .map((card) => card.cardJson.nodeId)
    .filter((nodeId): nodeId is string => typeof nodeId === "string");
  const selection = selectNextActivity(
    content.curriculum,
    {
      completedNodeIds,
      skillMastery,
      dueReviewNodeIds,
      activePathId: input.plan.activePathId,
      placementStageId: input.plan.placementStageId,
    },
    productConfig.learningPolicy.masteryThreshold,
  );
  const terminalStageId = stageIds.at(-1);
  const terminalNode = content.curriculum.nodes.find((node) =>
    node.stageId === terminalStageId && ["assessment", "human-evaluation", "certification"].includes(node.type));
  const selectedNode = selection?.node
    ?? terminalNode
    ?? nodesById.get(content.curriculum.entryNodeIds[0])
    ?? content.curriculum.nodes[0];
  const selectedNodeLessons = getLessonsByNodeId(content, selectedNode.id);
  const selectedLesson = selectedNodeLessons.find((lesson) => !completedLessonIds.has(lesson.id))
    ?? selectedNodeLessons[0];
  const nextActivityKind: LearnerSnapshot["nextActivityKind"] = !selection
    ? "unavailable"
    : selection.reason === "due-review"
    ? "review"
    : selectedLesson
      ? "lesson"
      : selectedNode.type === "scenario" && content.scenarios.some((scenario) => scenario.curriculumNodeId === selectedNode.id)
        ? "scenario"
        : ["assessment", "human-evaluation", "certification"].includes(selectedNode.type)
          && content.assessments.some((assessment) => assessment.id === selectedNode.assessmentId)
          ? "assessment"
          : "unavailable";
  const completedCanDoIds = new Set(
    [...completedNodeIds].flatMap((nodeId) => nodesById.get(nodeId)?.canDoIds ?? []),
  );
  const completedCanDoNodeIds = content.curriculum.nodes
    .filter((node) => completedNodeIds.has(node.id) && node.canDoIds.length > 0)
    .map((node) => node.id);
  const weekStartedAt = at.getTime() - 7 * 86_400_000;
  const weeklyMinutes = input.events.reduce((total, event) => {
    if (new Date(event.occurredAt).getTime() < weekStartedAt) return total;
    return total + getCompletedActivityMinutes(event, content);
  }, 0);

  return {
    displayName: input.displayName,
    activeStageId: selectedNode.stageId,
    currentLessonId: selectedLesson?.id ?? getStarterLessonId(content, selectedNode.stageId),
    weeklyMinutes,
    weeklyTargetMinutes: input.plan.dailyMinutes * productConfig.learningPolicy.weeklyStudyDays,
    dueReviews: dueReviewNodeIds.length,
    completedCanDos: completedCanDoIds.size,
    completedCanDoNodeIds,
    skillScores,
    nextActivityNodeId: selectedNode.id,
    nextActivityReason: selection?.reason ?? "path-progression",
    nextActivityKind,
  };
}

function deriveCompletedLessonIds(events: StoredLearnerEvent[], content: LearnerContent): Set<string> {
  const lessonById = new Map(content.lessons.map((lesson) => [lesson.id, lesson]));
  const completedLessonIds = new Set<string>();

  for (const event of events) {
    if (event.eventType !== "lesson-completed" || !event.nodeId) continue;
    const lessonId = event.payloadJson.lessonId;
    if (typeof lessonId === "string") {
      const lesson = lessonById.get(lessonId);
      if (lesson?.curriculumNodeId === event.nodeId) completedLessonIds.add(lessonId);
      continue;
    }
    const nodeLessons = getLessonsByNodeId(content, event.nodeId);
    if (nodeLessons.length === 1) completedLessonIds.add(nodeLessons[0].id);
  }
  return completedLessonIds;
}

function deriveCompletedNodeIds(events: StoredLearnerEvent[], completedLessonIds: Set<string>, content: LearnerContent): Set<string> {
  const completedNodeIds = new Set<string>();
  const lessonNodeIds = new Set(content.lessons.map((lesson) => lesson.curriculumNodeId));
  for (const nodeId of lessonNodeIds) {
    const nodeLessons = getLessonsByNodeId(content, nodeId);
    if (nodeLessons.length > 0 && nodeLessons.every((lesson) => completedLessonIds.has(lesson.id))) {
      completedNodeIds.add(nodeId);
    }
  }

  for (const event of events) {
    if (event.eventType !== "scenario-completed" || !event.nodeId) continue;
    const scenarioId = event.payloadJson.scenarioId;
    const nodeScenarios = content.scenarios.filter((scenario) => scenario.curriculumNodeId === event.nodeId);
    if (
      (typeof scenarioId === "string" && nodeScenarios.some((scenario) => scenario.id === scenarioId))
      || (scenarioId === undefined && nodeScenarios.length === 1)
    ) {
      completedNodeIds.add(event.nodeId);
    }
  }
  for (const event of events) {
    if (event.eventType !== "assessment-completed" || !event.nodeId) continue;
    const node = content.curriculum.nodes.find((candidate) => candidate.id === event.nodeId);
    if (node?.assessmentId && event.payloadJson.assessmentId === node.assessmentId) {
      completedNodeIds.add(event.nodeId);
    }
  }
  return completedNodeIds;
}

function getCompletedActivityMinutes(event: StoredLearnerEvent, content: LearnerContent): number {
  if (!event.nodeId) return 0;
  if (event.eventType === "lesson-completed") {
    const lessonId = event.payloadJson.lessonId;
    if (typeof lessonId === "string") {
      const lesson = content.lessons.find((candidate) => candidate.id === lessonId && candidate.curriculumNodeId === event.nodeId);
      return lesson?.durationMinutes ?? 0;
    }
    const nodeLessons = getLessonsByNodeId(content, event.nodeId);
    return nodeLessons.length === 1 ? nodeLessons[0].durationMinutes : 0;
  }
  if (event.eventType === "scenario-completed") {
    const scenarioId = event.payloadJson.scenarioId;
    if (typeof scenarioId === "string") {
      const scenario = content.scenarios.find((candidate) => candidate.id === scenarioId && candidate.curriculumNodeId === event.nodeId);
      return scenario?.durationMinutes ?? 0;
    }
    const nodeScenarios = content.scenarios.filter((scenario) => scenario.curriculumNodeId === event.nodeId);
    return nodeScenarios.length === 1 ? nodeScenarios[0].durationMinutes : 0;
  }
  if (event.eventType === "assessment-completed") {
    const node = content.curriculum.nodes.find((candidate) => candidate.id === event.nodeId);
    if (node && node.assessmentId === event.payloadJson.assessmentId) return node.durationMinutes;
  }
  return 0;
}

function getLessonsByNodeId(content: LearnerContent, curriculumNodeId: string): readonly LessonDefinition[] {
  return content.lessons.filter((lesson) => lesson.curriculumNodeId === curriculumNodeId);
}

function getStarterLessonId(content: LearnerContent, stageId: LearnerSnapshot["activeStageId"]): string {
  return content.lessons.find((lesson) => lesson.curriculumNodeId === `${stageId}-foundation`)?.id
    ?? content.lessons.find((lesson) => lesson.stageId === stageId)?.id
    ?? content.lessons[0].id;
}

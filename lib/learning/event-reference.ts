import { lessons } from "@/content/curriculum";
import { conversationScenarios, reviewItems } from "@/content/practice";
import type { LearningEventInput } from "@/lib/learning/event-schema";
import type { LessonDefinition } from "@/domain/types";
import type { ConversationScenario } from "@/content/practice";

type NormalizedLearningEventPayload =
  | { success: true; payload: Record<string, unknown> }
  | { success: false; code: string };

export function normalizeLearningEventPayload(
  event: LearningEventInput,
  lessonDefinitions: readonly LessonDefinition[] = lessons,
  scenarioDefinitions: readonly ConversationScenario[] = conversationScenarios,
): NormalizedLearningEventPayload {
  if (!event.nodeId) return { success: false, code: "LEARNING_NODE_REQUIRED" };

  if (["lesson-started", "lesson-completed", "answer-recorded"].includes(event.eventType)) {
    const lessonId = event.payload.lessonId;
    const lesson = typeof lessonId === "string" ? lessonDefinitions.find((candidate) => candidate.id === lessonId) : undefined;
    if (!lesson || lesson.curriculumNodeId !== event.nodeId) {
      return { success: false, code: "INVALID_LESSON_REFERENCE" };
    }
    if (event.eventType === "lesson-started") return { success: true, payload: { lessonId: lesson.id } };
    if (event.eventType === "lesson-completed") {
      return { success: true, payload: { lessonId: lesson.id, skillIds: lesson.skillIds } };
    }

    const stepId = event.payload.stepId;
    const response = event.payload.response;
    const kind = event.payload.kind;
    const step = typeof stepId === "string" ? lesson.steps.find((candidate) => candidate.id === stepId) : undefined;
    if (!step || typeof response !== "string" || response.trim().length === 0) {
      return { success: false, code: "INVALID_LESSON_ANSWER" };
    }
    if (step.type === "choice" && kind === "retrieval" && step.options?.some((option) => option.id === response)) {
      return {
        success: true,
        payload: { lessonId: lesson.id, stepId: step.id, kind, response, correct: response === step.correctOptionId },
      };
    }
    if (step.type === "production" && kind === "production") {
      return { success: true, payload: { lessonId: lesson.id, stepId: step.id, kind, response: response.trim() } };
    }
    return { success: false, code: "INVALID_LESSON_ANSWER" };
  }

  if (event.eventType === "scenario-completed") {
    const scenarioId = event.payload.scenarioId;
    const scenario = typeof scenarioId === "string"
      ? scenarioDefinitions.find((candidate) => candidate.id === scenarioId)
      : undefined;
    if (!scenario || scenario.curriculumNodeId !== event.nodeId) {
      return { success: false, code: "INVALID_SCENARIO_REFERENCE" };
    }
    return { success: true, payload: { scenarioId: scenario.id, turnCount: scenario.turns.length } };
  }

  const reviewItemId = event.payload.reviewItemId;
  const reviewItem = typeof reviewItemId === "string" ? reviewItems.find((candidate) => candidate.id === reviewItemId) : undefined;
  if (!reviewItem || reviewItem.curriculumNodeId !== event.nodeId) {
    return { success: false, code: "INVALID_REVIEW_REFERENCE" };
  }
  return { success: true, payload: event.payload };
}

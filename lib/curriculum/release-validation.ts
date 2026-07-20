import { assessments } from "@/content/assessments";
import { lessons } from "@/content/curriculum";
import { conversationScenarios, type ConversationScenario } from "@/content/practice";
import type { AssessmentDefinition } from "@/domain/assessment";
import { lessonBearingNodeTypes, type CurriculumValidationIssue, type CurriculumVersion } from "@/domain/curriculum";
import type { LessonDefinition } from "@/domain/types";
import { validateCurriculum } from "@/lib/curriculum/validate";

export type CurriculumContentInventory = {
  lessonDefinitions: readonly LessonDefinition[];
  scenarioDefinitions: readonly ConversationScenario[];
  assessmentDefinitions: readonly AssessmentDefinition[];
};

export const implementedContentInventory: CurriculumContentInventory = {
  lessonDefinitions: lessons,
  scenarioDefinitions: conversationScenarios,
  assessmentDefinitions: assessments,
};

export function validateCurriculumRelease(
  curriculum: CurriculumVersion,
  inventory: CurriculumContentInventory = implementedContentInventory,
): CurriculumValidationIssue[] {
  const issues = [...validateCurriculum(curriculum)];
  const nodesById = new Map(curriculum.nodes.map((node) => [node.id, node]));
  const lessonIds = new Set<string>();
  for (const lesson of inventory.lessonDefinitions) {
    if (lessonIds.has(lesson.id)) {
      issues.push({ code: "duplicate-lesson", entityId: lesson.id, message: `Lesson identifier ${lesson.id} is duplicated.` });
    }
    lessonIds.add(lesson.id);
    const node = nodesById.get(lesson.curriculumNodeId);
    if (!node) {
      issues.push({ code: "invalid-lesson-node", entityId: lesson.id, message: `Lesson ${lesson.id} references missing node ${lesson.curriculumNodeId}.` });
    } else if (node.stageId !== lesson.stageId) {
      issues.push({ code: "lesson-stage-mismatch", entityId: lesson.id, message: `Lesson ${lesson.id} is assigned to ${lesson.stageId.toUpperCase()} but its node is ${node.stageId.toUpperCase()}.` });
    }
    const stepIds = new Set<string>();
    for (const step of lesson.steps) {
      if (stepIds.has(step.id)) {
        issues.push({ code: "duplicate-lesson-step", entityId: lesson.id, message: `Lesson ${lesson.id} contains duplicate step identifier ${step.id}.` });
      }
      stepIds.add(step.id);
    }
  }
  for (const node of curriculum.nodes) {
    if ((lessonBearingNodeTypes as readonly string[]).includes(node.type)) {
      const nodeLessons = inventory.lessonDefinitions.filter((lesson) => lesson.curriculumNodeId === node.id);
      const implementedMinutes = nodeLessons.reduce((total, lesson) => total + lesson.durationMinutes, 0);
      if (implementedMinutes === 0) {
        issues.push({
          code: "missing-lesson-content",
          entityId: node.id,
          message: `Learning node ${node.id} has no runnable lesson content.`,
        });
      } else if (implementedMinutes < node.durationMinutes) {
        issues.push({
          code: "insufficient-lesson-content",
          entityId: node.id,
          message: `Learning node ${node.id} has ${implementedMinutes} of ${node.durationMinutes} required runnable minutes.`,
        });
      }
      for (const lesson of nodeLessons) {
        if (lesson.reviewStatus !== "reviewed") {
          issues.push({
            code: "unreviewed-lesson-content",
            entityId: lesson.id,
            message: `Lesson ${lesson.id} has not received Japanese-language review approval.`,
          });
        }
        for (const locale of curriculum.requiredLocales) {
          const localization = lesson.localizations[locale as keyof typeof lesson.localizations];
          if (!localization) {
            issues.push({
              code: "missing-lesson-localization",
              entityId: lesson.id,
              message: `Lesson ${lesson.id} is missing required ${locale} content.`,
            });
            continue;
          }
          const localizedStepIds = new Set(Object.keys(localization.steps));
          if (lesson.steps.some((step) => !localizedStepIds.has(step.id))) {
            issues.push({
              code: "incomplete-lesson-localization",
              entityId: lesson.id,
              message: `Lesson ${lesson.id} has one or more steps without ${locale} content.`,
            });
          }
        }
      }
    }
    if (node.type === "scenario") {
      const scenario = inventory.scenarioDefinitions.find((candidate) => candidate.curriculumNodeId === node.id);
      if (!scenario) {
        issues.push({
          code: "missing-scenario-content",
          entityId: node.id,
          message: `Scenario node ${node.id} has no runnable scenario content.`,
        });
      } else {
        if (scenario.durationMinutes < node.durationMinutes) {
          issues.push({
            code: "insufficient-scenario-content",
            entityId: scenario.id,
            message: `Scenario ${scenario.id} has ${scenario.durationMinutes} of ${node.durationMinutes} required runnable minutes.`,
          });
        }
        if (scenario.reviewStatus !== "reviewed") {
          issues.push({
            code: "unreviewed-scenario-content",
            entityId: scenario.id,
            message: `Scenario ${scenario.id} has not received Japanese-language review approval.`,
          });
        }
      }
    }
    if (["assessment", "human-evaluation", "certification"].includes(node.type)) {
      const assessment = node.assessmentId
        ? inventory.assessmentDefinitions.find((candidate) => candidate.id === node.assessmentId)
        : undefined;
      if (!assessment) {
        issues.push({
          code: "missing-assessment-content",
          entityId: node.id,
          message: `Assessment node ${node.id} has no executable assessment for ${node.stageId.toUpperCase()}.`,
        });
      } else if (assessment.reviewStatus !== "reviewed") {
        issues.push({
          code: "unreviewed-assessment-content",
          entityId: assessment.id,
          message: `Assessment ${assessment.id} has not received Japanese-language review approval.`,
        });
      }
      if (assessment) {
        for (const locale of curriculum.requiredLocales) {
          const localization = assessment.localizations[locale as keyof typeof assessment.localizations];
          if (!localization) {
            issues.push({
              code: "missing-assessment-localization",
              entityId: assessment.id,
              message: `Assessment ${assessment.id} is missing required ${locale} content.`,
            });
            continue;
          }
          const localizedTaskIds = new Set(Object.keys(localization.tasks));
          if (assessment.tasks.some((task) => !localizedTaskIds.has(task.id))) {
            issues.push({
              code: "incomplete-assessment-localization",
              entityId: assessment.id,
              message: `Assessment ${assessment.id} has one or more tasks without ${locale} content.`,
            });
          }
        }
      }
    }
  }
  return issues;
}

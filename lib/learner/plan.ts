import { z } from "zod";
import { productConfig } from "@/config/product";
import { curriculumVersionSchema, stageIds } from "@/domain/curriculum";
import { lessonDefinitionSchema } from "@/domain/lesson";
import { assessmentDefinitionSchema, versionedConversationScenarioSchema } from "@/domain/authored-content";
import type { LearnerStateResponse, LearningPlan } from "@/domain/types";

export const learningPlanSchema: z.ZodType<LearningPlan> = z.object({
  interfaceLocale: z.enum(["en", "ja", "he", "ar"]),
  explanationLocale: z.enum(["en", "ja", "he", "ar"]),
  japaneseDisplayMode: z.enum(["kana", "furigana", "kanji", "romaji"]),
  activePathId: z.string().min(1),
  placementStageId: z.enum(stageIds),
  dailyMinutes: z.number().int().refine(
    (minutes) => productConfig.learningPolicy.dailyPaceOptions.includes(minutes),
    { message: "The selected daily pace is unavailable." },
  ),
});

const learnerSnapshotSchema = z.object({
  displayName: z.string().min(1),
  activeStageId: z.enum(stageIds),
  currentLessonId: z.string().min(1),
  weeklyMinutes: z.number().nonnegative(),
  weeklyTargetMinutes: z.number().positive(),
  dueReviews: z.number().int().nonnegative(),
  completedCanDos: z.number().int().nonnegative(),
  completedCanDoNodeIds: z.array(z.string().min(1)),
  skillScores: z.record(z.string(), z.number().min(0).max(1)),
  nextActivityNodeId: z.string().min(1),
  nextActivityReason: z.enum(["due-review", "remediation", "path-progression"]),
  nextActivityKind: z.enum(["lesson", "review", "scenario", "assessment", "unavailable"]),
});

const reviewQueueItemSchema = z.object({
  contentId: z.string().min(1),
  nodeId: z.string().min(1),
  dueAt: z.iso.datetime(),
  card: z.object({
    due: z.iso.datetime(),
    stability: z.number().nonnegative(),
    difficulty: z.number().nonnegative(),
    elapsed_days: z.number().nonnegative(),
    scheduled_days: z.number().nonnegative(),
    learning_steps: z.number().int().nonnegative(),
    reps: z.number().int().nonnegative(),
    lapses: z.number().int().nonnegative(),
    state: z.number().int(),
    last_review: z.iso.datetime().nullable().optional(),
  }),
});

export const learnerStateResponseSchema: z.ZodType<LearnerStateResponse> = z.discriminatedUnion("state", [
  z.object({ state: z.literal("uninitialized") }),
  z.object({ state: z.literal("ready"), curriculumVersionId: z.string().min(1), curriculum: curriculumVersionSchema, scenarios: z.array(versionedConversationScenarioSchema).min(1), assessments: z.array(assessmentDefinitionSchema).min(1), learner: learnerSnapshotSchema, currentLesson: lessonDefinitionSchema, plan: learningPlanSchema, reviewQueue: z.array(reviewQueueItemSchema) }).superRefine((state, context) => {
    if (state.curriculum.id !== state.curriculumVersionId) {
      context.addIssue({ code: "custom", path: ["curriculum", "id"], message: "Curriculum content must match the pinned version identifier." });
    }
    if (!state.curriculum.paths.some((path) => path.id === state.plan.activePathId)) {
      context.addIssue({ code: "custom", path: ["plan", "activePathId"], message: "The active path must exist in the pinned curriculum." });
    }
    if (!state.curriculum.nodes.some((node) => node.id === state.learner.nextActivityNodeId)) {
      context.addIssue({ code: "custom", path: ["learner", "nextActivityNodeId"], message: "The next activity must exist in the pinned curriculum." });
    }
    for (const scenario of state.scenarios) {
      const node = state.curriculum.nodes.find((candidate) => candidate.id === scenario.curriculumNodeId);
      if (!node || node.stageId !== scenario.stageId) context.addIssue({ code: "custom", path: ["scenarios"], message: "Scenario content must belong to a matching pinned curriculum node." });
    }
    if (state.currentLesson.id !== state.learner.currentLessonId) {
      context.addIssue({ code: "custom", path: ["currentLesson", "id"], message: "Current lesson content must match the learner snapshot." });
    }
    const lessonNode = state.curriculum.nodes.find((node) => node.id === state.currentLesson.curriculumNodeId);
    if (!lessonNode || lessonNode.stageId !== state.currentLesson.stageId) {
      context.addIssue({ code: "custom", path: ["currentLesson", "curriculumNodeId"], message: "Current lesson content must belong to a matching pinned curriculum node." });
    }
  }),
]);

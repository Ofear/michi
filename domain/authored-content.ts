import { z } from "zod";
import { skillIds, stageIds } from "@/domain/curriculum";
import type { AssessmentDefinition } from "@/domain/assessment";
import type { ConversationScenario } from "@/content/practice";

const rubricDimensions = ["comprehensibility", "interaction", "repair", "appropriateness", "task-completion"] as const;
const evidenceTypes = ["transcript", "audio", "human-rubric"] as const;

export const assessmentDefinitionSchema: z.ZodType<AssessmentDefinition> = z.object({
  id: z.string().min(1),
  stageId: z.enum(stageIds),
  certification: z.string().min(1),
  reviewStatus: z.enum(["draft", "reviewed"]),
  threshold: z.number().min(0).max(1),
  minimumDimensionScore: z.number().min(0).max(1),
  requiresHumanReview: z.boolean(),
  skillIds: z.array(z.enum(skillIds)).min(1),
  rubricDimensions: z.array(z.enum(rubricDimensions)).min(1),
  tasks: z.array(z.object({
    id: z.string().min(1),
    category: z.string().min(1),
    requiredEvidence: z.array(z.enum(evidenceTypes)).min(1),
  })).min(1),
  localizations: z.record(z.string().min(2), z.object({
    title: z.string().min(1),
    description: z.string().min(1),
    tasks: z.record(z.string().min(1), z.object({ categoryLabel: z.string().min(1), scenario: z.string().min(1) })),
  })),
});

export type VersionedConversationScenario = Omit<ConversationScenario, "titleKey" | "descriptionKey"> & {
  localizations: Record<string, { title: string; description: string; turnHelp: Record<string, string> }>;
};

export const versionedConversationScenarioSchema: z.ZodType<VersionedConversationScenario> = z.object({
  id: z.string().min(1),
  curriculumNodeId: z.string().min(1),
  stageId: z.enum(stageIds),
  durationMinutes: z.number().int().positive(),
  mode: z.literal("deterministic-fallback"),
  reviewStatus: z.enum(["draft", "reviewed"]),
  turns: z.array(z.object({
    id: z.string().min(1),
    speaker: z.enum(["coach", "learner"]),
    japanese: z.string().min(1),
    kana: z.string().min(1).optional(),
    reading: z.string().min(1),
    helpKey: z.string().min(1),
    furigana: z.array(z.object({ base: z.string().min(1), reading: z.string().min(1).optional() })).optional(),
  })).min(1),
  localizations: z.record(z.string().min(2), z.object({
    title: z.string().min(1),
    description: z.string().min(1),
    turnHelp: z.record(z.string().min(1), z.string().min(1)),
  })),
});


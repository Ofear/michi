import { z } from "zod";
import { skillIds, stageIds } from "@/domain/curriculum";
import type { LessonDefinition } from "@/domain/types";

export const lessonStepTypes = ["explanation", "choice", "production", "reflection"] as const;

export const lessonStepSchema = z.object({
  id: z.string().min(1),
  type: z.enum(lessonStepTypes),
  japanese: z.string().optional(),
  reading: z.string().optional(),
  options: z.array(z.object({ id: z.string().min(1), label: z.string().min(1) })).optional(),
  correctOptionId: z.string().min(1).optional(),
  modelAnswer: z.string().min(1).optional(),
}).superRefine((step, context) => {
  if (step.type === "choice") {
    if (!step.options || step.options.length < 2) {
      context.addIssue({ code: "custom", message: "Choice steps require at least two options.", path: ["options"] });
    } else if (!step.correctOptionId || !step.options.some((option) => option.id === step.correctOptionId)) {
      context.addIssue({ code: "custom", message: "Choice steps require a correct option from the option list.", path: ["correctOptionId"] });
    }
  }
  if (step.type === "production" && !step.modelAnswer) {
    context.addIssue({ code: "custom", message: "Production steps require a model answer.", path: ["modelAnswer"] });
  }
});

export const localizedLessonStepContentSchema = z.object({
  eyebrow: z.string().min(1),
  title: z.string().min(1),
  body: z.string().min(1),
  correctFeedback: z.string().min(1).optional(),
  incorrectFeedback: z.string().min(1).optional(),
});

export const localizedLessonContentSchema = z.object({
  title: z.string().min(1),
  description: z.string().min(1),
  completedBody: z.string().min(1),
  steps: z.record(z.string().min(1), localizedLessonStepContentSchema),
});

export const lessonDefinitionSchema: z.ZodType<LessonDefinition> = z.object({
  id: z.string().min(1),
  curriculumNodeId: z.string().min(1),
  stageId: z.enum(stageIds),
  reviewStatus: z.enum(["draft", "reviewed"]),
  localizations: z.record(z.string().min(2), localizedLessonContentSchema),
  durationMinutes: z.number().int().positive(),
  skillIds: z.array(z.enum(skillIds)).min(1),
  steps: z.array(lessonStepSchema).min(1),
});

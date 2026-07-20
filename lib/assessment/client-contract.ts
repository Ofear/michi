import { z } from "zod";
import type { AssessmentDefinition } from "@/domain/assessment";

export const assessmentEvidenceSchema = z.record(
  z.string(),
  z.object({
    audioAssetId: z.string().uuid().optional(),
    transcript: z.string().optional(),
  }),
);

export type AssessmentEvidence = z.infer<typeof assessmentEvidenceSchema>;

export const assessmentSubmissionsResponseSchema = z.object({
  submissions: z.array(z.object({
    id: z.string().uuid(),
    assessmentId: z.string().min(1),
    status: z.enum(["draft", "awaiting-human-review", "pass", "not-yet"]),
    evidenceJson: assessmentEvidenceSchema,
  })),
});

export const assessmentEvidenceResponseSchema = z.object({
  id: z.string().uuid(),
  evidenceTaskCount: z.number().int().nonnegative(),
});

export const assessmentReviewResponseSchema = z.object({
  id: z.string().uuid(),
  status: z.literal("awaiting-human-review"),
});

export const assessmentQueueItemSchema = z.object({
  id: z.string().uuid(),
  learnerId: z.string().uuid(),
  assessmentId: z.string().min(1),
  curriculumVersionId: z.string().min(1),
  status: z.literal("awaiting-human-review"),
  evidenceJson: assessmentEvidenceSchema,
  submittedAt: z.string().nullable(),
  updatedAt: z.string(),
});

export type AssessmentQueueItem = z.infer<typeof assessmentQueueItemSchema>;

export const assessmentQueueResponseSchema = z.object({
  submissions: z.array(assessmentQueueItemSchema),
});

export const assessmentDecisionResponseSchema = z.object({
  decision: z.object({
    status: z.enum(["awaiting-human-review", "pass", "not-yet"]),
    overallScore: z.number().min(0).max(1),
    failedDimensions: z.array(z.string()),
    missingTaskIds: z.array(z.string()),
  }),
});

export const audioUploadResponseSchema = z.object({
  id: z.string().uuid(),
  retentionUntil: z.string().datetime(),
});

export function isAssessmentEvidenceComplete(
  assessment: AssessmentDefinition,
  evidence: AssessmentEvidence,
): boolean {
  return assessment.tasks.every((task) => {
    const taskEvidence = evidence[task.id];
    return (!task.requiredEvidence.includes("audio") || Boolean(taskEvidence?.audioAssetId))
      && (!task.requiredEvidence.includes("transcript") || Boolean(taskEvidence?.transcript?.trim()));
  });
}

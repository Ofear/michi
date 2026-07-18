import { z } from "zod";

export const learningEventSchema = z.object({
  id: z.string().uuid(),
  idempotencyKey: z.string().uuid(),
  eventType: z.enum(["lesson-started", "answer-recorded", "lesson-completed", "review-rated", "scenario-completed"]),
  curriculumVersionId: z.string().min(1),
  nodeId: z.string().min(1).optional(),
  occurredAt: z.iso.datetime(),
  payload: z.record(z.string(), z.unknown()).default({}),
});

export type LearningEventInput = z.infer<typeof learningEventSchema>;


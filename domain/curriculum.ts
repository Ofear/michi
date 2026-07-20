import { z } from "zod";

export const skillIds = [
  "listening",
  "speaking",
  "interaction",
  "reading",
  "writing",
  "vocabulary",
  "grammar",
  "kanji",
  "pronunciation",
  "register",
  "pragmatics",
] as const;

export const curriculumNodeTypes = [
  "concept",
  "lesson",
  "exercise",
  "review",
  "scenario",
  "checkpoint",
  "assessment",
  "human-evaluation",
  "remediation",
  "branch",
  "certification",
] as const;

export const curriculumEdgeTypes = [
  "requires",
  "unlocks",
  "recommended-after",
  "remediates",
  "alternative",
  "skips-if-mastered",
] as const;

export const lessonBearingNodeTypes = ["lesson", "exercise", "checkpoint", "remediation"] as const;

export const stageIds = ["a0", "a1", "a2", "b1", "b2", "c1", "c2"] as const;

export const curriculumNodeSchema = z.object({
  id: z.string().min(1),
  type: z.enum(curriculumNodeTypes),
  stageId: z.enum(stageIds),
  required: z.boolean(),
  durationMinutes: z.number().int().positive(),
  skillIds: z.array(z.enum(skillIds)).min(1),
  canDoIds: z.array(z.string().min(1)),
  localizations: z.record(
    z.string(),
    z.object({ title: z.string().min(1), outcome: z.string().min(1) }),
  ),
  scenarioId: z.string().min(1).optional(),
  assessmentId: z.string().min(1).optional(),
});

export const curriculumEdgeSchema = z.object({
  id: z.string().min(1),
  sourceId: z.string().min(1),
  targetId: z.string().min(1),
  type: z.enum(curriculumEdgeTypes),
});

export const curriculumVersionSchema = z.object({
  id: z.string().min(1),
  version: z.string().regex(/^\d+\.\d+\.\d+$/),
  status: z.enum(["draft", "published", "retired"]),
  requiredLocales: z.array(z.string().min(2)).min(1),
  entryNodeIds: z.array(z.string().min(1)).min(1),
  nodes: z.array(curriculumNodeSchema).min(1),
  edges: z.array(curriculumEdgeSchema),
  paths: z.array(
    z.object({
      id: z.string().min(1),
      label: z.string().min(1),
      nodeIds: z.array(z.string().min(1)).min(1),
    }),
  ),
  migrationTargets: z.record(z.string(), z.string()).default({}),
});

export type SkillId = (typeof skillIds)[number];
export type CurriculumNodeType = (typeof curriculumNodeTypes)[number];
export type CurriculumEdgeType = (typeof curriculumEdgeTypes)[number];
export type CurriculumNode = z.infer<typeof curriculumNodeSchema>;
export type CurriculumEdge = z.infer<typeof curriculumEdgeSchema>;
export type CurriculumVersion = z.infer<typeof curriculumVersionSchema>;

export type CurriculumValidationIssue = {
  code:
    | "duplicate-node"
    | "duplicate-edge"
    | "missing-node"
    | "unreachable-required-node"
    | "prerequisite-cycle"
    | "missing-localization"
    | "missing-stage-scenario"
    | "missing-stage-assessment"
    | "invalid-path-node"
    | "invalid-migration-target"
    | "duplicate-lesson"
    | "invalid-lesson-node"
    | "lesson-stage-mismatch"
    | "duplicate-lesson-step"
    | "missing-lesson-content"
    | "insufficient-lesson-content"
    | "missing-lesson-localization"
    | "incomplete-lesson-localization"
    | "missing-assessment-localization"
    | "incomplete-assessment-localization"
    | "unreviewed-lesson-content"
    | "missing-scenario-content"
    | "insufficient-scenario-content"
    | "unreviewed-scenario-content"
    | "missing-assessment-content"
    | "unreviewed-assessment-content";
  message: string;
  entityId?: string;
};

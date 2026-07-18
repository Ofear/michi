import { eq, inArray } from "drizzle-orm";
import { NextResponse } from "next/server";
import { z } from "zod";
import { getChatGPTUser } from "@/app/chatgpt-auth";
import { productConfig } from "@/config/product";
import { getDb } from "@/db";
import { auditEvents, curriculumVersions, learnerProfiles } from "@/db/schema";
import { curriculumVersionSchema } from "@/domain/curriculum";
import { hasProductRole } from "@/lib/auth/authorization";
import { createCurriculumMigrationPlan } from "@/lib/curriculum/migration";
import { apiError } from "@/lib/http/api-error";
import { validateCurriculum } from "@/lib/curriculum/validate";

const mutationSchema = z.object({
  action: z.enum(["validate", "publish", "clone", "retire", "simulate-migration", "migrate"]),
  curriculum: curriculumVersionSchema,
  nextVersion: z.string().regex(/^\d+\.\d+\.\d+$/).optional(),
  sourceVersionId: z.string().min(1).optional(),
  batchSize: z.number().int().min(1).max(productConfig.curriculumPolicy.maxMigrationBatchSize).optional(),
});

export async function POST(request: Request) {
  const user = await getChatGPTUser();
  if (!user) return apiError(request, "AUTHENTICATION_REQUIRED", "auth", 401);

  const identityKey = user.email.toLowerCase();
  const parsed = mutationSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return apiError(request, "INVALID_CURRICULUM_REQUEST", "invalid", 400, { fields: parsed.error.flatten().fieldErrors });

  const requiredRoles = ["publish", "retire", "simulate-migration", "migrate"].includes(parsed.data.action)
    ? ["curriculum-publisher"] as const
    : ["curriculum-author", "curriculum-publisher"] as const;
  if (!(await hasProductRole(identityKey, [...requiredRoles]))) {
    return apiError(request, "CURRICULUM_ROLE_REQUIRED", "forbidden", 403);
  }

  const issues = validateCurriculum(parsed.data.curriculum);
  if (parsed.data.action === "validate") return NextResponse.json({ valid: issues.length === 0, issues });
  if (parsed.data.action === "publish" && issues.length > 0) {
    return apiError(request, "CURRICULUM_PUBLICATION_INVALID", "validation", 422, { issues });
  }

  const db = getDb();
  const correlationId = request.headers.get("x-correlation-id") ?? crypto.randomUUID();
  const now = new Date().toISOString();
  let entityId = parsed.data.curriculum.id;

  if (parsed.data.action === "simulate-migration" || parsed.data.action === "migrate") {
    if (issues.length > 0) return apiError(request, "CURRICULUM_MIGRATION_INVALID", "validation", 422, { issues });
    if (!parsed.data.sourceVersionId) return apiError(request, "MIGRATION_SOURCE_REQUIRED", "invalid", 400);
    const [sourceRecord] = await db.select({ contentJson: curriculumVersions.contentJson }).from(curriculumVersions).where(eq(curriculumVersions.id, parsed.data.sourceVersionId)).limit(1);
    const [targetRecord] = await db.select({ contentJson: curriculumVersions.contentJson, status: curriculumVersions.status }).from(curriculumVersions).where(eq(curriculumVersions.id, entityId)).limit(1);
    const sourceCurriculum = curriculumVersionSchema.safeParse(sourceRecord?.contentJson);
    const targetCurriculum = curriculumVersionSchema.safeParse(targetRecord?.contentJson);
    if (!sourceCurriculum.success) return apiError(request, "MIGRATION_SOURCE_INVALID", "conflict", 409);
    if (!targetCurriculum.success || targetRecord.status !== "published") return apiError(request, "MIGRATION_TARGET_UNPUBLISHED", "conflict", 409);
    const sourceNodeIds = new Set(sourceCurriculum.data.nodes.map((node) => node.id));
    const missingSourceNodeIds = Object.keys(targetCurriculum.data.migrationTargets).filter((nodeId) => !sourceNodeIds.has(nodeId));
    if (missingSourceNodeIds.length > 0) {
      return apiError(request, "MIGRATION_SOURCE_NODE_MISSING", "validation", 422, { nodeIds: missingSourceNodeIds });
    }
    const batchSize = parsed.data.batchSize ?? productConfig.curriculumPolicy.defaultMigrationBatchSize;
    const eligible = await db.select({ id: learnerProfiles.id }).from(learnerProfiles).where(eq(learnerProfiles.curriculumVersionId, parsed.data.sourceVersionId)).limit(batchSize + 1);
    let plan;
    try {
      plan = createCurriculumMigrationPlan({
        sourceVersionId: parsed.data.sourceVersionId,
        targetVersionId: entityId,
        nodeMap: targetCurriculum.data.migrationTargets,
        eligibleLearnerIds: eligible.map((learner) => learner.id),
        batchSize,
      });
    } catch (error) {
      return apiError(request, "MIGRATION_PLAN_UNSAFE", "validation", 422, { reasonCode: error instanceof Error ? error.name : "unknown" });
    }
    if (parsed.data.action === "migrate" && plan.learnerIds.length > 0) {
      await db.update(learnerProfiles).set({ curriculumVersionId: entityId, updatedAt: now }).where(inArray(learnerProfiles.id, plan.learnerIds));
    }
    await db.insert(auditEvents).values({
      id: crypto.randomUUID(),
      actorIdentityKey: identityKey,
      action: parsed.data.action === "migrate" ? "curriculum.migration.executed" : "curriculum.migration.simulated",
      entityType: "curriculum-migration",
      entityId: `${plan.sourceVersionId}:${plan.targetVersionId}`,
      correlationId,
      detailJson: {
        sourceVersionId: plan.sourceVersionId,
        targetVersionId: plan.targetVersionId,
        learnerCount: plan.learnerIds.length,
        batchSize: plan.batchSize,
        hasMore: plan.hasMore,
        forwardNodeMap: plan.forwardNodeMap,
        reverseNodeMap: plan.reverseNodeMap,
      },
    });
    return NextResponse.json({
      ok: true,
      dryRun: parsed.data.action === "simulate-migration",
      learnerCount: plan.learnerIds.length,
      hasMore: plan.hasMore,
      sourceVersionId: plan.sourceVersionId,
      targetVersionId: plan.targetVersionId,
      reverseNodeMap: plan.reverseNodeMap,
    });
  }

  if (parsed.data.action === "retire") {
    await db.update(curriculumVersions).set({ status: "retired", retiredAt: now, updatedAt: now }).where(eq(curriculumVersions.id, entityId));
  } else {
    const clone = parsed.data.action === "clone";
    entityId = clone ? crypto.randomUUID() : entityId;
    const version = clone ? (parsed.data.nextVersion ?? parsed.data.curriculum.version) : parsed.data.curriculum.version;
    const status = clone ? "draft" : "published";
    const content = { ...parsed.data.curriculum, id: entityId, version, status };
    const contentHash = await hashContent(content);
    await db.insert(curriculumVersions).values({
      id: entityId,
      semanticVersion: version,
      status,
      contentJson: content,
      contentHash,
      publishedAt: status === "published" ? now : null,
    }).onConflictDoUpdate({
      target: curriculumVersions.id,
      set: { semanticVersion: version, status, contentJson: content, contentHash, publishedAt: status === "published" ? now : null, updatedAt: now },
    });
  }

  await db.insert(auditEvents).values({
    id: crypto.randomUUID(),
    actorIdentityKey: identityKey,
    action: `curriculum.${parsed.data.action}`,
    entityType: "curriculum-version",
    entityId,
    correlationId,
    detailJson: { sourceVersionId: parsed.data.curriculum.id, issueCount: issues.length },
  });

  return NextResponse.json({ ok: true, id: entityId, issues });
}

async function hashContent(content: unknown): Promise<string> {
  const bytes = new TextEncoder().encode(JSON.stringify(content));
  const digest = await crypto.subtle.digest("SHA-256", bytes);
  return [...new Uint8Array(digest)].map((byte) => byte.toString(16).padStart(2, "0")).join("");
}

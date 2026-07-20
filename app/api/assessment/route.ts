import { and, eq } from "drizzle-orm";
import { NextResponse } from "next/server";
import { z } from "zod";
import { getChatGPTUser } from "@/app/chatgpt-auth";
import { getAssessmentById } from "@/content/assessments";
import { canonicalCurriculum } from "@/content/curriculum-graph";
import { getDb } from "@/db";
import { assessmentSubmissions, auditEvents, audioAssets, learnerEvents } from "@/db/schema";
import { decideAssessment } from "@/lib/assessment/decision";
import { getAssessmentQueue } from "@/lib/assessment/queue";
import { hasProductRole } from "@/lib/auth/authorization";
import { ensureLearnerProfile } from "@/lib/learner/profile";
import { apiError } from "@/lib/http/api-error";
import { CurriculumPackageUnavailableError, getCurriculumPackage } from "@/lib/curriculum/package";

const requestSchema = z.discriminatedUnion("action", [
  z.object({
    action: z.literal("submit-evidence"),
    assessmentId: z.string().min(1),
    taskId: z.string().min(1),
    audioAssetId: z.string().uuid().optional(),
    transcript: z.string().max(10_000).optional(),
  }).refine((value) => value.audioAssetId || value.transcript, { message: "Audio or transcript evidence is required." }),
  z.object({ action: z.literal("request-review"), submissionId: z.string().uuid() }),
  z.object({
    action: z.literal("decide"),
    submissionId: z.string().uuid(),
    taskScores: z.record(z.string(), z.record(z.string(), z.number().min(0).max(1))),
  }),
]);

export async function GET(request: Request) {
  const user = await getChatGPTUser();
  if (!user) return apiError(request, "AUTHENTICATION_REQUIRED", "auth", 401);
  const scope = new URL(request.url).searchParams.get("scope");
  if (scope === "queue") {
    if (!(await hasProductRole(user.email, ["assessor"]))) {
      return apiError(request, "ASSESSOR_ROLE_REQUIRED", "forbidden", 403);
    }
    return NextResponse.json({ submissions: await getAssessmentQueue() });
  }
  if (scope) return apiError(request, "INVALID_ASSESSMENT_SCOPE", "invalid", 400);
  const profile = await ensureLearnerProfile(user.email, canonicalCurriculum.id);
  if (!profile) return NextResponse.json({ submissions: [] });
  const submissions = await getDb().select().from(assessmentSubmissions).where(eq(assessmentSubmissions.learnerId, profile.id));
  return NextResponse.json({ submissions });
}

export async function POST(request: Request) {
  const user = await getChatGPTUser();
  if (!user) return apiError(request, "AUTHENTICATION_REQUIRED", "auth", 401);
  const parsed = requestSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return apiError(request, "INVALID_ASSESSMENT_REQUEST", "invalid", 400, { fields: parsed.error.flatten().fieldErrors });

  const db = getDb();
  const correlationId = request.headers.get("x-correlation-id") ?? crypto.randomUUID();
  const now = new Date().toISOString();

  if (parsed.data.action === "decide") {
    const submission = (await db.select().from(assessmentSubmissions).where(eq(assessmentSubmissions.id, parsed.data.submissionId)).limit(1))[0];
    if (!submission || submission.status !== "awaiting-human-review") return apiError(request, "REVIEWABLE_SUBMISSION_NOT_FOUND", "notFound", 404);
    const assessment = getAssessmentById(submission.assessmentId);
    if (!assessment) return apiError(request, "ASSESSMENT_NOT_FOUND", "notFound", 404);
    if (!(await hasProductRole(user.email, ["assessor"]))) {
      return apiError(request, "ASSESSOR_ROLE_REQUIRED", "forbidden", 403);
    }
    const decision = decideAssessment(assessment, {
      reviewerIdentity: user.email.toLowerCase(),
      reviewedAt: now,
      taskScores: parsed.data.taskScores,
    });
    let assessmentNode;
    if (decision.status === "pass") {
      try {
        const curriculumPackage = await getCurriculumPackage(submission.curriculumVersionId);
        assessmentNode = curriculumPackage.curriculum.nodes.find((node) => node.assessmentId === assessment.id);
      } catch (error) {
        if (error instanceof CurriculumPackageUnavailableError) return apiError(request, "CURRICULUM_VERSION_UNAVAILABLE", "conflict", 409);
        throw error;
      }
      if (!assessmentNode) return apiError(request, "ASSESSMENT_NODE_UNAVAILABLE", "conflict", 409);
    }
    await db.update(assessmentSubmissions).set({
      status: decision.status,
      decisionJson: { ...decision },
      reviewerIdentityKey: user.email.toLowerCase(),
      decidedAt: now,
      updatedAt: now,
    }).where(eq(assessmentSubmissions.id, submission.id));
    if (decision.status === "pass" && assessmentNode) {
        await db.insert(learnerEvents).values({
          id: crypto.randomUUID(),
          learnerId: submission.learnerId,
          idempotencyKey: `assessment-pass:${submission.id}`,
          eventType: "assessment-completed",
          curriculumVersionId: submission.curriculumVersionId,
          nodeId: assessmentNode.id,
          occurredAt: now,
          payloadJson: { assessmentId: assessment.id, submissionId: submission.id, score: decision.overallScore },
        }).onConflictDoNothing();
    }
    await audit(db, user.email, "assessment.decide", submission.id, correlationId, { status: decision.status });
    return NextResponse.json({ decision });
  }

  const profile = await ensureLearnerProfile(user.email, canonicalCurriculum.id);
  if (!profile) return apiError(request, "LEARNER_PROFILE_UNAVAILABLE", "server", 500);

  if (parsed.data.action === "submit-evidence") {
    const data = parsed.data;
    const assessment = getAssessmentById(data.assessmentId);
    if (!assessment) return apiError(request, "ASSESSMENT_NOT_FOUND", "notFound", 404);
    if (!assessment.tasks.some((task) => task.id === data.taskId)) return apiError(request, "ASSESSMENT_TASK_NOT_FOUND", "notFound", 404);
    if (data.audioAssetId) {
      const ownedAudio = await db.select({ id: audioAssets.id }).from(audioAssets).where(and(eq(audioAssets.id, data.audioAssetId), eq(audioAssets.learnerId, profile.id), eq(audioAssets.status, "active"))).limit(1);
      if (ownedAudio.length === 0) return apiError(request, "AUDIO_EVIDENCE_NOT_FOUND", "notFound", 404);
    }
    const existing = (await db.select().from(assessmentSubmissions).where(and(
      eq(assessmentSubmissions.learnerId, profile.id),
      eq(assessmentSubmissions.assessmentId, data.assessmentId),
      eq(assessmentSubmissions.curriculumVersionId, profile.curriculumVersionId),
    )).limit(1))[0];
    const submissionId = existing?.id ?? crypto.randomUUID();
    const evidence = {
      ...(existing?.evidenceJson ?? {}),
      [data.taskId]: { audioAssetId: data.audioAssetId, transcript: data.transcript },
    };
    if (existing) {
      await db.update(assessmentSubmissions).set({ evidenceJson: evidence, updatedAt: now }).where(eq(assessmentSubmissions.id, submissionId));
    } else {
      await db.insert(assessmentSubmissions).values({ id: submissionId, learnerId: profile.id, assessmentId: data.assessmentId, curriculumVersionId: profile.curriculumVersionId, evidenceJson: evidence });
    }
    await audit(db, user.email, "assessment.evidence", submissionId, correlationId, { taskId: data.taskId, hasAudio: Boolean(data.audioAssetId) });
    return NextResponse.json({ id: submissionId, evidenceTaskCount: Object.keys(evidence).length }, { status: existing ? 200 : 201 });
  }

  const submission = (await db.select().from(assessmentSubmissions).where(and(eq(assessmentSubmissions.id, parsed.data.submissionId), eq(assessmentSubmissions.learnerId, profile.id))).limit(1))[0];
  if (!submission) return apiError(request, "ASSESSMENT_SUBMISSION_NOT_FOUND", "notFound", 404);
  const assessment = getAssessmentById(submission.assessmentId);
  if (!assessment) return apiError(request, "ASSESSMENT_NOT_FOUND", "notFound", 404);
  const missingTasks = assessment.tasks.filter((task) => {
    const evidence = submission.evidenceJson[task.id];
    return (task.requiredEvidence.includes("audio") && !evidence?.audioAssetId)
      || (task.requiredEvidence.includes("transcript") && !evidence?.transcript);
  }).map((task) => task.id);
  if (missingTasks.length > 0) return apiError(request, "ASSESSMENT_EVIDENCE_INCOMPLETE", "validation", 422, { missingTasks });
  await db.update(assessmentSubmissions).set({ status: "awaiting-human-review", submittedAt: now, updatedAt: now }).where(eq(assessmentSubmissions.id, submission.id));
  await audit(db, user.email, "assessment.request-review", submission.id, correlationId, { taskCount: assessment.tasks.length });
  return NextResponse.json({ id: submission.id, status: "awaiting-human-review" });
}

async function audit(db: ReturnType<typeof getDb>, identityKey: string, action: string, entityId: string, correlationId: string, detailJson: Record<string, unknown>) {
  await db.insert(auditEvents).values({
    id: crypto.randomUUID(),
    actorIdentityKey: identityKey.toLowerCase(),
    action,
    entityType: "assessment-submission",
    entityId,
    correlationId,
    detailJson,
  });
}

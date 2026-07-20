import { NextResponse } from "next/server";
import { getChatGPTUser } from "@/app/chatgpt-auth";
import { canonicalCurriculum } from "@/content/curriculum-graph";
import { getDb } from "@/db";
import { learnerEvents, reviewCards } from "@/db/schema";
import { learningEventSchema } from "@/lib/learning/event-schema";
import { normalizeLearningEventPayload } from "@/lib/learning/event-reference";
import { ensureLearnerProfile } from "@/lib/learner/profile";
import { CurriculumPackageUnavailableError, getCurriculumPackage } from "@/lib/curriculum/package";
import { apiError } from "@/lib/http/api-error";
import { traceOperation } from "@/lib/observability/telemetry";
import { reviewProjectionSchema } from "@/lib/learning/review-card";

export async function POST(request: Request) {
  const user = await getChatGPTUser();
  if (!user) return apiError(request, "AUTHENTICATION_REQUIRED", "auth", 401);

  const parsed = learningEventSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) {
    return apiError(request, "INVALID_LEARNING_EVENT", "invalid", 400, { fields: parsed.error.flatten().fieldErrors });
  }
  const profile = await ensureLearnerProfile(user.email, canonicalCurriculum.id);
  if (!profile) return apiError(request, "LEARNER_PROFILE_UNAVAILABLE", "server", 500);
  if (parsed.data.curriculumVersionId !== profile.curriculumVersionId) {
    return apiError(request, "CURRICULUM_VERSION_CONFLICT", "conflict", 409);
  }
  let curriculumPackage;
  try {
    curriculumPackage = await getCurriculumPackage(profile.curriculumVersionId);
  } catch (error) {
    if (error instanceof CurriculumPackageUnavailableError) return apiError(request, "CURRICULUM_VERSION_UNAVAILABLE", "conflict", 409);
    throw error;
  }
  const normalizedPayload = normalizeLearningEventPayload(parsed.data, curriculumPackage.lessons, curriculumPackage.scenarios);
  if (!normalizedPayload.success) {
    return apiError(request, normalizedPayload.code, "invalid", 400);
  }
  const reviewProjection = parsed.data.eventType === "review-rated"
    ? reviewProjectionSchema.safeParse(normalizedPayload.payload)
    : null;
  if (reviewProjection && !reviewProjection.success) {
    return apiError(request, "INVALID_REVIEW_RESULT", "invalid", 400, { fields: reviewProjection.error.flatten().fieldErrors });
  }
  if (reviewProjection?.success && !parsed.data.nodeId) {
    return apiError(request, "REVIEW_NODE_REQUIRED", "invalid", 400);
  }

  const db = getDb();
  const result = await traceOperation("learning.event.write", {
    "correlation.id": request.headers.get("x-correlation-id") ?? "unassigned",
    "curriculum.version": parsed.data.curriculumVersionId,
    "node.id": parsed.data.nodeId ?? "none",
    "event.type": parsed.data.eventType,
  }, () => db.insert(learnerEvents).values({
      id: parsed.data.id,
      learnerId: profile.id,
      idempotencyKey: parsed.data.idempotencyKey,
      eventType: parsed.data.eventType,
      curriculumVersionId: parsed.data.curriculumVersionId,
      nodeId: parsed.data.nodeId,
      occurredAt: parsed.data.occurredAt,
      payloadJson: normalizedPayload.payload,
    }).onConflictDoNothing().returning({ id: learnerEvents.id }));

  if (result.length > 0 && reviewProjection?.success && parsed.data.nodeId) {
    const projection = reviewProjection.data;
    await db.insert(reviewCards).values({
      id: crypto.randomUUID(),
      learnerId: profile.id,
      contentId: projection.reviewItemId,
      cardJson: { ...projection.card, nodeId: parsed.data.nodeId },
      dueAt: projection.dueAt,
      updatedAt: new Date().toISOString(),
    }).onConflictDoUpdate({
      target: [reviewCards.learnerId, reviewCards.contentId],
      set: {
        cardJson: { ...projection.card, nodeId: parsed.data.nodeId },
        dueAt: projection.dueAt,
        updatedAt: new Date().toISOString(),
      },
    });
  }

  return NextResponse.json({ accepted: true, duplicate: result.length === 0 }, { status: result.length === 0 ? 200 : 201 });
}

import { NextResponse } from "next/server";
import { getChatGPTUser } from "@/app/chatgpt-auth";
import { canonicalCurriculum } from "@/content/curriculum-graph";
import { getDb } from "@/db";
import { learnerEvents } from "@/db/schema";
import { learningEventSchema } from "@/lib/learning/event-schema";
import { ensureLearnerProfile } from "@/lib/learner/profile";
import { apiError } from "@/lib/http/api-error";
import { traceOperation } from "@/lib/observability/telemetry";

export async function POST(request: Request) {
  const user = await getChatGPTUser();
  if (!user) return apiError(request, "AUTHENTICATION_REQUIRED", "auth", 401);

  const parsed = learningEventSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) {
    return apiError(request, "INVALID_LEARNING_EVENT", "invalid", 400, { fields: parsed.error.flatten().fieldErrors });
  }
  if (parsed.data.curriculumVersionId !== canonicalCurriculum.id) {
    return apiError(request, "CURRICULUM_VERSION_CONFLICT", "conflict", 409);
  }

  const db = getDb();
  const profile = await ensureLearnerProfile(user.email, parsed.data.curriculumVersionId);
  if (!profile) return apiError(request, "LEARNER_PROFILE_UNAVAILABLE", "server", 500);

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
      payloadJson: parsed.data.payload,
    }).onConflictDoNothing().returning({ id: learnerEvents.id }));

  return NextResponse.json({ accepted: true, duplicate: result.length === 0 }, { status: result.length === 0 ? 200 : 201 });
}

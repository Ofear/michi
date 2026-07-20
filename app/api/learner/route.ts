import { eq } from "drizzle-orm";
import { NextResponse } from "next/server";
import { getChatGPTUser } from "@/app/chatgpt-auth";
import { canonicalCurriculum } from "@/content/curriculum-graph";
import { getDb } from "@/db";
import { learnerProfiles } from "@/db/schema";
import { CurriculumPackageUnavailableError, getCurriculumPackage } from "@/lib/curriculum/package";
import { apiError } from "@/lib/http/api-error";
import { ensureLearnerProfile, getLearnerProfile } from "@/lib/learner/profile";
import { learningPlanSchema } from "@/lib/learner/plan";
import { getLearnerState } from "@/lib/learner/state";

export async function GET(request: Request) {
  const user = await getChatGPTUser();
  if (!user) return apiError(request, "AUTHENTICATION_REQUIRED", "auth", 401);
  try {
    return NextResponse.json(await getLearnerState(user.email, user.displayName));
  } catch (error) {
    if (error instanceof CurriculumPackageUnavailableError) return apiError(request, "CURRICULUM_VERSION_UNAVAILABLE", "conflict", 409);
    throw error;
  }
}

export async function PATCH(request: Request) {
  const user = await getChatGPTUser();
  if (!user) return apiError(request, "AUTHENTICATION_REQUIRED", "auth", 401);
  const parsed = learningPlanSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) {
    return apiError(request, "INVALID_LEARNING_PLAN", "invalid", 400, { fields: parsed.error.flatten().fieldErrors });
  }

  const profile = await ensureLearnerProfile(user.email, canonicalCurriculum.id);
  if (!profile) return apiError(request, "LEARNER_PROFILE_UNAVAILABLE", "server", 500);
  let curriculumPackage;
  try {
    curriculumPackage = await getCurriculumPackage(profile.curriculumVersionId);
  } catch (error) {
    if (error instanceof CurriculumPackageUnavailableError) return apiError(request, "CURRICULUM_VERSION_UNAVAILABLE", "conflict", 409);
    throw error;
  }
  if (!curriculumPackage.curriculum.paths.some((path) => path.id === parsed.data.activePathId)) {
    return apiError(request, "LEARNING_PATH_UNAVAILABLE", "validation", 422, { pathId: parsed.data.activePathId });
  }
  const now = new Date().toISOString();
  await getDb().update(learnerProfiles).set({
    interfaceLocale: parsed.data.interfaceLocale,
    explanationLocale: parsed.data.explanationLocale,
    activePathId: parsed.data.activePathId,
    placementStageId: parsed.data.placementStageId,
    dailyMinutes: parsed.data.dailyMinutes,
    preferencesJson: { ...profile.preferencesJson, japaneseDisplayMode: parsed.data.japaneseDisplayMode },
    updatedAt: now,
  }).where(eq(learnerProfiles.id, profile.id));
  const updated = await getLearnerProfile(user.email);
  if (!updated) return apiError(request, "LEARNER_PROFILE_UNAVAILABLE", "server", 500);
  try {
    return NextResponse.json(await getLearnerState(user.email, user.displayName));
  } catch (error) {
    if (error instanceof CurriculumPackageUnavailableError) return apiError(request, "CURRICULUM_VERSION_UNAVAILABLE", "conflict", 409);
    throw error;
  }
}

import { and, eq } from "drizzle-orm";
import { NextResponse } from "next/server";
import { getChatGPTUser } from "@/app/chatgpt-auth";
import { productConfig } from "@/config/product";
import { canonicalCurriculum } from "@/content/curriculum-graph";
import { getDb } from "@/db";
import { audioAssets, auditEvents } from "@/db/schema";
import { ensureLearnerProfile } from "@/lib/learner/profile";
import { hasProductRole } from "@/lib/auth/authorization";
import { apiError } from "@/lib/http/api-error";
import { getMediaBucket } from "@/lib/storage/media";

export async function GET(request: Request) {
  const user = await getChatGPTUser();
  if (!user) return apiError(request, "AUTHENTICATION_REQUIRED", "auth", 401);
  const assetId = new URL(request.url).searchParams.get("id");
  if (!assetId) return apiError(request, "AUDIO_ASSET_ID_REQUIRED", "invalid", 400);

  const db = getDb();
  const asset = (await db.select().from(audioAssets).where(and(eq(audioAssets.id, assetId), eq(audioAssets.status, "active"))).limit(1))[0];
  if (!asset) return apiError(request, "AUDIO_ASSET_NOT_FOUND", "notFound", 404);
  const isAssessor = await hasProductRole(user.email, ["assessor"]);
  if (!isAssessor) {
    const profile = await ensureLearnerProfile(user.email, canonicalCurriculum.id);
    if (!profile || profile.id !== asset.learnerId) return apiError(request, "AUDIO_ASSET_NOT_FOUND", "notFound", 404);
  }

  const object = await getMediaBucket().get(asset.objectKey);
  if (!object?.body) return apiError(request, "AUDIO_OBJECT_NOT_FOUND", "notFound", 404);
  const correlationId = request.headers.get("x-correlation-id") ?? crypto.randomUUID();
  await db.insert(auditEvents).values({
    id: crypto.randomUUID(),
    actorIdentityKey: user.email.toLowerCase(),
    action: isAssessor ? "audio.assessor-read" : "audio.owner-read",
    entityType: "audio-asset",
    entityId: asset.id,
    correlationId,
    detailJson: { purpose: isAssessor ? "assessment-review" : "learner-playback" },
  });
  return new Response(object.body, {
    headers: {
      "cache-control": "private, no-store",
      "content-type": object.httpMetadata?.contentType ?? "application/octet-stream",
      "x-content-type-options": "nosniff",
    },
  });
}

export async function POST(request: Request) {
  const user = await getChatGPTUser();
  if (!user) return apiError(request, "AUTHENTICATION_REQUIRED", "auth", 401);
  const consentVersion = request.headers.get("x-voice-consent-version");
  const contentType = request.headers.get("content-type")?.split(";")[0];
  if (consentVersion !== productConfig.privacy.voiceConsentVersion) return apiError(request, "VOICE_CONSENT_REQUIRED", "consent", 412);
  if (!contentType || !productConfig.privacy.allowedAudioTypes.includes(contentType)) return apiError(request, "AUDIO_FORMAT_UNSUPPORTED", "unsupported", 415, { allowedTypes: productConfig.privacy.allowedAudioTypes });
  const declaredLength = Number(request.headers.get("content-length") ?? 0);
  if (declaredLength > productConfig.privacy.maxAudioBytes) return apiError(request, "AUDIO_TOO_LARGE", "tooLarge", 413, { maxBytes: productConfig.privacy.maxAudioBytes });

  const audio = await request.arrayBuffer();
  if (audio.byteLength === 0 || audio.byteLength > productConfig.privacy.maxAudioBytes) return apiError(request, "AUDIO_EMPTY_OR_TOO_LARGE", "tooLarge", 413, { maxBytes: productConfig.privacy.maxAudioBytes });
  const profile = await ensureLearnerProfile(user.email, canonicalCurriculum.id);
  if (!profile) return apiError(request, "LEARNER_PROFILE_UNAVAILABLE", "server", 500);
  const assetId = crypto.randomUUID();
  const extension = contentType.split("/")[1].replace("mpeg", "mp3");
  const objectKey = `audio/${new Date().toISOString().slice(0, 7)}/${assetId}.${extension}`;
  const checksum = await sha256(audio);
  const retentionUntil = new Date(Date.now() + productConfig.privacy.audioRetentionDays * 86_400_000).toISOString();
  await getMediaBucket().put(objectKey, audio, { httpMetadata: { contentType }, customMetadata: { consentVersion, checksum } });
  await getDb().insert(audioAssets).values({
    id: assetId,
    learnerId: profile.id,
    objectKey,
    consentVersion,
    retentionUntil,
    checksum,
  });
  return NextResponse.json({ id: assetId, retentionUntil }, { status: 201 });
}

export async function DELETE(request: Request) {
  const user = await getChatGPTUser();
  if (!user) return apiError(request, "AUTHENTICATION_REQUIRED", "auth", 401);
  const assetId = new URL(request.url).searchParams.get("id");
  if (!assetId) return apiError(request, "AUDIO_ASSET_ID_REQUIRED", "invalid", 400);
  const profile = await ensureLearnerProfile(user.email, canonicalCurriculum.id);
  if (!profile) return apiError(request, "LEARNER_PROFILE_NOT_FOUND", "notFound", 404);
  const db = getDb();
  const asset = (await db.select().from(audioAssets).where(and(eq(audioAssets.id, assetId), eq(audioAssets.learnerId, profile.id))).limit(1))[0];
  if (!asset) return apiError(request, "AUDIO_ASSET_NOT_FOUND", "notFound", 404);

  const bucket = getMediaBucket();
  await bucket.delete([asset.objectKey, ...asset.derivedObjectKeysJson]);
  const now = new Date().toISOString();
  await db.update(audioAssets).set({ status: "deleted", deletedAt: now, updatedAt: now }).where(eq(audioAssets.id, asset.id));
  await db.insert(auditEvents).values({
    id: crypto.randomUUID(),
    actorIdentityKey: user.email.toLowerCase(),
    action: "audio.delete",
    entityType: "audio-asset",
    entityId: asset.id,
    correlationId: request.headers.get("x-correlation-id") ?? crypto.randomUUID(),
    detailJson: { derivedAssetCount: asset.derivedObjectKeysJson.length },
  });
  return new Response(null, { status: 204 });
}

async function sha256(value: ArrayBuffer): Promise<string> {
  const digest = await crypto.subtle.digest("SHA-256", value);
  return [...new Uint8Array(digest)].map((byte) => byte.toString(16).padStart(2, "0")).join("");
}

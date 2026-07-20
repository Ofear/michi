import { eq } from "drizzle-orm";
import { getDb } from "@/db";
import { learnerProfiles } from "@/db/schema";

export async function ensureLearnerProfile(identityKey: string, curriculumVersionId: string) {
  const db = getDb();
  const normalizedIdentity = identityKey.toLowerCase();
  const existing = await db.select().from(learnerProfiles).where(eq(learnerProfiles.identityKey, normalizedIdentity)).limit(1);
  if (existing[0]) return existing[0];
  const profile = { id: crypto.randomUUID(), identityKey: normalizedIdentity, curriculumVersionId };
  await db.insert(learnerProfiles).values(profile).onConflictDoNothing();
  return (await db.select().from(learnerProfiles).where(eq(learnerProfiles.identityKey, normalizedIdentity)).limit(1))[0];
}

export async function getLearnerProfile(identityKey: string) {
  const normalizedIdentity = identityKey.toLowerCase();
  return (await getDb().select().from(learnerProfiles).where(eq(learnerProfiles.identityKey, normalizedIdentity)).limit(1))[0] ?? null;
}


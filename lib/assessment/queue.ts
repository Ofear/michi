import { asc, eq } from "drizzle-orm";
import { productConfig } from "@/config/product";
import { getDb } from "@/db";
import { assessmentSubmissions } from "@/db/schema";
import type { AssessmentQueueItem } from "@/lib/assessment/client-contract";

export async function getAssessmentQueue(): Promise<AssessmentQueueItem[]> {
  return getDb()
    .select({
      id: assessmentSubmissions.id,
      learnerId: assessmentSubmissions.learnerId,
      assessmentId: assessmentSubmissions.assessmentId,
      curriculumVersionId: assessmentSubmissions.curriculumVersionId,
      status: assessmentSubmissions.status,
      evidenceJson: assessmentSubmissions.evidenceJson,
      submittedAt: assessmentSubmissions.submittedAt,
      updatedAt: assessmentSubmissions.updatedAt,
    })
    .from(assessmentSubmissions)
    .where(eq(assessmentSubmissions.status, "awaiting-human-review"))
    .orderBy(asc(assessmentSubmissions.submittedAt), asc(assessmentSubmissions.id))
    .limit(productConfig.assessmentPolicy.assessorQueuePageSize)
    .then((rows) => rows.map((row) => ({ ...row, status: "awaiting-human-review" as const })));
}

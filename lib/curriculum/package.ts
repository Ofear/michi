import { eq } from "drizzle-orm";
import { canonicalCurriculumPackage } from "@/content/curriculum-package";
import { lessons } from "@/content/curriculum";
import { getDb } from "@/db";
import { curriculumVersions } from "@/db/schema";
import { curriculumVersionSchema } from "@/domain/curriculum";
import { curriculumPackageSchema, type CurriculumPackage } from "@/domain/curriculum-package";

export class CurriculumPackageUnavailableError extends Error {
  constructor(curriculumVersionId: string) {
    super(`Curriculum package ${curriculumVersionId} is unavailable or invalid.`);
    this.name = "CurriculumPackageUnavailableError";
  }
}

export async function getCurriculumPackage(curriculumVersionId: string): Promise<CurriculumPackage> {
  if (curriculumVersionId === canonicalCurriculumPackage.curriculum.id) return canonicalCurriculumPackage;
  const [record] = await getDb().select({ contentJson: curriculumVersions.contentJson })
    .from(curriculumVersions)
    .where(eq(curriculumVersions.id, curriculumVersionId))
    .limit(1);
  const packaged = curriculumPackageSchema.safeParse(record?.contentJson);
  if (packaged.success && packaged.data.curriculum.id === curriculumVersionId) return packaged.data;

  const legacy = curriculumVersionSchema.safeParse(record?.contentJson);
  if (legacy.success && legacy.data.id === curriculumVersionId) {
    return curriculumPackageSchema.parse({
      curriculum: legacy.data,
      lessons,
      scenarios: canonicalCurriculumPackage.scenarios,
      assessments: canonicalCurriculumPackage.assessments,
    });
  }
  throw new CurriculumPackageUnavailableError(curriculumVersionId);
}

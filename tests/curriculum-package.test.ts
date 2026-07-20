import { describe, expect, it } from "vitest";
import { lessons } from "@/content/curriculum";
import { canonicalCurriculum } from "@/content/curriculum-graph";
import { canonicalCurriculumPackage } from "@/content/curriculum-package";
import { curriculumPackageSchema } from "@/domain/curriculum-package";
import { implementedContentInventory, validateCurriculumRelease } from "@/lib/curriculum/release-validation";

describe("versioned curriculum packages", () => {
  it("validates the canonical graph and every structured lesson record together", () => {
    const result = curriculumPackageSchema.safeParse(canonicalCurriculumPackage);
    expect(result.success).toBe(true);
    if (result.success) expect(result.data.lessons).toHaveLength(365);
  });

  it("rejects a choice step whose correct answer is not one of its options", () => {
    const lesson = lessons[0];
    const invalidLesson = {
      ...lesson,
      steps: lesson.steps.map((step) => step.type === "choice" ? { ...step, correctOptionId: "missing-option" } : step),
    };
    const result = curriculumPackageSchema.safeParse({ ...canonicalCurriculumPackage, lessons: [invalidLesson] });
    expect(result.success).toBe(false);
  });

  it("blocks duplicate, orphaned, and stage-mismatched lesson records at publication", () => {
    const duplicate = lessons[0];
    const orphaned = { ...lessons[1], id: "orphaned-lesson", curriculumNodeId: "missing-node" };
    const mismatched = { ...lessons[2], id: "mismatched-lesson", stageId: "c2" as const };
    const issues = validateCurriculumRelease(canonicalCurriculum, {
      ...implementedContentInventory,
      lessonDefinitions: [...lessons, duplicate, orphaned, mismatched],
    });
    expect(issues.some((issue) => issue.code === "duplicate-lesson" && issue.entityId === duplicate.id)).toBe(true);
    expect(issues.some((issue) => issue.code === "invalid-lesson-node" && issue.entityId === orphaned.id)).toBe(true);
    expect(issues.some((issue) => issue.code === "lesson-stage-mismatch" && issue.entityId === mismatched.id)).toBe(true);
  });
});

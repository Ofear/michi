import { describe, expect, it } from "vitest";
import { createCurriculumMigrationPlan } from "@/lib/curriculum/migration";

describe("curriculum migration plans", () => {
  it("creates a bounded plan with a reverse map", () => {
    const plan = createCurriculumMigrationPlan({
      sourceVersionId: "curriculum-v1",
      targetVersionId: "curriculum-v2",
      nodeMap: { greeting: "greeting-v2", ordering: "ordering-v2" },
      eligibleLearnerIds: ["learner-1", "learner-2", "learner-3"],
      batchSize: 2,
    });
    expect(plan.learnerIds).toEqual(["learner-1", "learner-2"]);
    expect(plan.hasMore).toBe(true);
    expect(plan.reverseNodeMap).toEqual({ "greeting-v2": "greeting", "ordering-v2": "ordering" });
  });

  it("rejects unsafe many-to-one and same-version plans", () => {
    expect(() => createCurriculumMigrationPlan({
      sourceVersionId: "v1",
      targetVersionId: "v2",
      nodeMap: { one: "shared", two: "shared" },
      eligibleLearnerIds: [],
      batchSize: 10,
    })).toThrow(/cannot be reversed safely/);
    expect(() => createCurriculumMigrationPlan({
      sourceVersionId: "v1",
      targetVersionId: "v1",
      nodeMap: {},
      eligibleLearnerIds: [],
      batchSize: 10,
    })).toThrow(/must differ/);
  });
});

import { describe, expect, it } from "vitest";
import { japanInteractionReadyAssessment } from "@/content/assessments";
import { decideAssessment } from "@/lib/assessment/decision";
import { deriveMasterySummary } from "@/lib/learning/mastery";

describe("mastery evidence", () => {
  it("keeps skills independent and weights recent evidence", () => {
    const at = new Date("2026-07-19T00:00:00.000Z");
    const summary = deriveMasterySummary([
      { id: "old", skillId: "listening", score: 0.2, weight: 1, observedAt: "2026-05-20T00:00:00.000Z", source: "lesson" },
      { id: "new", skillId: "listening", score: 0.9, weight: 1, observedAt: "2026-07-19T00:00:00.000Z", source: "assessment" },
      { id: "reading", skillId: "reading", score: 0.4, weight: 1, observedAt: "2026-07-19T00:00:00.000Z", source: "review" },
    ], at, 30);
    expect(summary.find((item) => item.skillId === "listening")?.score).toBeGreaterThan(0.7);
    expect(summary.find((item) => item.skillId === "reading")?.score).toBe(0.4);
    expect(summary.find((item) => item.skillId === "speaking")?.score).toBe(0);
  });
});

describe("Japan Interaction Ready decision", () => {
  it("never certifies without human review", () => {
    expect(decideAssessment(japanInteractionReadyAssessment, { taskScores: {} }).status).toBe("awaiting-human-review");
  });

  it("requires every task and rubric floor after human review", () => {
    const dimensions = japanInteractionReadyAssessment.rubricDimensions;
    const taskScores = Object.fromEntries(japanInteractionReadyAssessment.tasks.map((task) => [task.id, Object.fromEntries(dimensions.map((dimension) => [dimension, 0.82]))]));
    expect(decideAssessment(japanInteractionReadyAssessment, { reviewerIdentity: "reviewer@example.test", reviewedAt: "2026-07-19T00:00:00.000Z", taskScores }).status).toBe("pass");
  });
});


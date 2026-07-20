import { describe, expect, it } from "vitest";
import { canonicalCurriculum } from "@/content/curriculum-graph";
import { createReviewCard, getDueCards, scheduleReview } from "@/lib/learning/fsrs";
import { selectNextActivity } from "@/lib/learning/selector";

describe("next activity selection", () => {
  it("starts a new learner at the configured entry node", () => {
    const selection = selectNextActivity(
      canonicalCurriculum,
      { completedNodeIds: new Set(), skillMastery: {}, dueReviewNodeIds: [], activePathId: "daily-life" },
      0.8,
    );
    expect(selection?.node.id).toBe("a0-foundation");
    expect(selection?.reason).toBe("path-progression");
  });

  it("prioritizes a due review deterministically", () => {
    const selection = selectNextActivity(
      canonicalCurriculum,
      {
        completedNodeIds: new Set(["a0-foundation"]),
        skillMastery: { listening: 0.9 },
        dueReviewNodeIds: ["a0-guided-interaction"],
        activePathId: "daily-life",
      },
      0.8,
    );
    expect(selection).toMatchObject({ reason: "due-review", node: { id: "a0-guided-interaction" } });
  });

  it("starts placement learners at their configured stage foundation", () => {
    const selection = selectNextActivity(
      canonicalCurriculum,
      { completedNodeIds: new Set(), skillMastery: {}, dueReviewNodeIds: [], activePathId: "daily-life", placementStageId: "a1" },
      0.8,
    );
    expect(selection?.node.id).toBe("a1-foundation");
  });

  it("does not reopen remediation after the stage assessment is complete", () => {
    const dailyLifePath = canonicalCurriculum.paths.find((path) => path.id === "daily-life");
    const completedA0 = new Set(
      dailyLifePath?.nodeIds.filter((nodeId) => canonicalCurriculum.nodes.find((node) => node.id === nodeId)?.stageId === "a0"),
    );
    const selection = selectNextActivity(
      canonicalCurriculum,
      { completedNodeIds: completedA0, skillMastery: { listening: 0.2 }, dueReviewNodeIds: [], activePathId: "daily-life" },
      0.8,
    );
    expect(selection).toMatchObject({ reason: "path-progression", node: { id: "a1-foundation" } });
  });
});

describe("FSRS scheduling", () => {
  it("produces a stable next card and due queue", () => {
    const reviewedAt = new Date("2026-07-19T08:00:00.000Z");
    const scheduled = scheduleReview(createReviewCard(reviewedAt), "good", reviewedAt, 0.9);
    expect(new Date(scheduled.card.due).getTime()).toBeGreaterThan(reviewedAt.getTime());
    expect(getDueCards([{ id: "card-1", card: scheduled.card }], reviewedAt)).toEqual([]);
    expect(getDueCards([{ id: "card-1", card: scheduled.card }], new Date("2030-01-01T00:00:00.000Z"))).toHaveLength(1);
  });
});

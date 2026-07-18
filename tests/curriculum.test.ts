import { describe, expect, it } from "vitest";
import { canonicalCurriculum } from "@/content/curriculum-graph";
import { validateCurriculum } from "@/lib/curriculum/validate";

describe("canonical curriculum", () => {
  it("publishes as an A0-C2 graph with no validation issues", () => {
    expect(validateCurriculum(canonicalCurriculum)).toEqual([]);
    expect(new Set(canonicalCurriculum.nodes.map((node) => node.stageId))).toEqual(
      new Set(["a0", "a1", "a2", "b1", "b2", "c1", "c2"]),
    );
    expect(canonicalCurriculum.paths.map((path) => path.id)).toEqual(
      expect.arrayContaining(["travel", "daily-life", "jlpt", "business", "academic", "media"]),
    );
    expect(canonicalCurriculum.nodes.length).toBeGreaterThan(100);
    expect(new Set(canonicalCurriculum.paths.map((path) => path.nodeIds.at(-1))).size).toBe(6);
  });

  it("blocks publication when a required localization is absent", () => {
    const invalid = { ...canonicalCurriculum, requiredLocales: ["en", "ja"] };
    expect(validateCurriculum(invalid)).toContainEqual(
      expect.objectContaining({ code: "missing-localization" }),
    );
  });

  it("detects progression cycles", () => {
    const invalid = {
      ...canonicalCurriculum,
      edges: [
        ...canonicalCurriculum.edges,
        { id: "cycle", sourceId: "c2-assessment", targetId: "a0-foundation", type: "unlocks" as const },
      ],
    };
    expect(validateCurriculum(invalid)).toContainEqual(
      expect.objectContaining({ code: "prerequisite-cycle" }),
    );
  });
});

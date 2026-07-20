import { describe, expect, it } from "vitest";
import { canonicalCurriculum } from "@/content/curriculum-graph";
import { validateCurriculum } from "@/lib/curriculum/validate";
import { validateCurriculumRelease } from "@/lib/curriculum/release-validation";

describe("canonical curriculum", () => {
  it("defines a structurally valid A0-C2 draft graph", () => {
    expect(validateCurriculum(canonicalCurriculum)).toEqual([]);
    expect(canonicalCurriculum.status).toBe("draft");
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

  it("does not confuse a structurally valid graph with complete teachable content", () => {
    const issues = validateCurriculumRelease(canonicalCurriculum);
    expect(issues).not.toContainEqual(expect.objectContaining({ code: "missing-lesson-content", entityId: "a0-module-hiragana" }));
    expect(issues).not.toContainEqual(expect.objectContaining({ code: "missing-lesson-content", entityId: "a0-module-katakana" }));
    expect(issues).not.toContainEqual(expect.objectContaining({ code: "missing-lesson-content", entityId: "a0-module-greetings" }));
    expect(issues).not.toContainEqual(expect.objectContaining({ code: "missing-lesson-content", entityId: "a0-module-identity" }));
    expect(issues).not.toContainEqual(expect.objectContaining({ code: "missing-lesson-content", entityId: "a0-module-numbers-time" }));
    expect(issues).not.toContainEqual(expect.objectContaining({ code: "missing-lesson-content", entityId: "a0-module-particles-politeness" }));
    expect(issues).not.toContainEqual(expect.objectContaining({ code: "missing-lesson-content", entityId: "a0-module-repair" }));
    expect(issues).not.toContainEqual(expect.objectContaining({ code: "missing-lesson-content", entityId: "a0-guided-interaction" }));
    expect(issues).not.toContainEqual(expect.objectContaining({ code: "missing-lesson-content", entityId: "a0-checkpoint" }));
    expect(issues).not.toContainEqual(expect.objectContaining({ code: "missing-lesson-content", entityId: "a0-remediation" }));
    expect(issues).not.toContainEqual(expect.objectContaining({ code: "missing-lesson-content", entityId: "a1-guided-interaction" }));
    expect(issues).not.toContainEqual(expect.objectContaining({ code: "insufficient-lesson-content", entityId: "a0-foundation" }));
    expect(issues).not.toContainEqual(expect.objectContaining({ code: "insufficient-lesson-content", entityId: "a1-foundation" }));
    expect(issues).not.toContainEqual(expect.objectContaining({ code: "missing-scenario-content", entityId: "a2-real-world-scenario" }));
    expect(issues).not.toContainEqual(expect.objectContaining({ code: "missing-assessment-content", entityId: "c2-assessment" }));
    expect(issues).not.toContainEqual(expect.objectContaining({ code: "missing-assessment-content", entityId: "a0-assessment" }));
    expect(issues).not.toContainEqual(expect.objectContaining({ code: "missing-assessment-content", entityId: "a1-assessment" }));
    expect(issues).not.toContainEqual(expect.objectContaining({ code: "missing-assessment-content", entityId: "a2-assessment" }));
    expect(issues).not.toContainEqual(expect.objectContaining({ code: "missing-lesson-content", entityId: "a2-module-health" }));
    expect(issues).not.toContainEqual(expect.objectContaining({ code: "missing-lesson-content", entityId: "a2-module-elective-regional-travel" }));
    expect(issues).not.toContainEqual(expect.objectContaining({ code: "missing-lesson-content", entityId: "b1-module-connected-listening" }));
    expect(issues).not.toContainEqual(expect.objectContaining({ code: "missing-lesson-content", entityId: "b1-module-elective-team-operations" }));
    expect(issues).not.toContainEqual(expect.objectContaining({ code: "missing-scenario-content", entityId: "b1-real-world-scenario" }));
    expect(issues).not.toContainEqual(expect.objectContaining({ code: "missing-lesson-content", entityId: "b2-module-modality-nuance" }));
    expect(issues).not.toContainEqual(expect.objectContaining({ code: "missing-lesson-content", entityId: "b2-module-elective-critical-media" }));
    expect(issues).not.toContainEqual(expect.objectContaining({ code: "missing-scenario-content", entityId: "b2-real-world-scenario" }));
    expect(issues).not.toContainEqual(expect.objectContaining({ code: "missing-assessment-content", entityId: "b2-assessment" }));
    expect(issues).not.toContainEqual(expect.objectContaining({ code: "missing-lesson-content", entityId: "c1-module-implicit-meaning" }));
    expect(issues).not.toContainEqual(expect.objectContaining({ code: "missing-lesson-content", entityId: "c1-module-elective-research-production" }));
    expect(issues).not.toContainEqual(expect.objectContaining({ code: "missing-scenario-content", entityId: "c1-real-world-scenario" }));
    expect(issues).not.toContainEqual(expect.objectContaining({ code: "missing-assessment-content", entityId: "c1-assessment" }));
    expect(issues).not.toContainEqual(expect.objectContaining({ code: "missing-lesson-content", entityId: "c2-module-fine-semantics" }));
    expect(issues).not.toContainEqual(expect.objectContaining({ code: "missing-lesson-content", entityId: "c2-module-cultural-critique" }));
    expect(issues).not.toContainEqual(expect.objectContaining({ code: "missing-scenario-content", entityId: "c2-real-world-scenario" }));
    expect(issues).toContainEqual(expect.objectContaining({ code: "unreviewed-lesson-content", entityId: "a0-japanese-rhythm" }));
    expect(issues).toContainEqual(expect.objectContaining({ code: "unreviewed-scenario-content", entityId: "a0-first-meeting" }));
    expect(issues).toContainEqual(expect.objectContaining({ code: "unreviewed-assessment-content", entityId: "a0-first-interaction-v1" }));
  });

  it("requires the exact assessment referenced by a release node", () => {
    const curriculum = {
      ...canonicalCurriculum,
      nodes: canonicalCurriculum.nodes.map((node) => node.id === "a0-assessment"
        ? { ...node, assessmentId: "unregistered-a0-assessment" }
        : node),
    };
    expect(validateCurriculumRelease(curriculum)).toContainEqual(
      expect.objectContaining({ code: "missing-assessment-content", entityId: "a0-assessment" }),
    );
  });

  it("keeps the documented draft release inventory explicit", () => {
    const breakdown = validateCurriculumRelease(canonicalCurriculum).reduce<Record<string, number>>((counts, issue) => {
      counts[issue.code] = (counts[issue.code] ?? 0) + 1;
      return counts;
    }, {});

    expect(breakdown).toEqual({
      "unreviewed-assessment-content": 7,
      "unreviewed-lesson-content": 365,
      "unreviewed-scenario-content": 7,
    });
  });
});

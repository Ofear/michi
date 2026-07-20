import { describe, expect, it } from "vitest";
import { normalizeLearningEventPayload } from "@/lib/learning/event-reference";
import type { LearningEventInput } from "@/lib/learning/event-schema";
import { lessons } from "@/content/curriculum";

function event(overrides: Partial<LearningEventInput>): LearningEventInput {
  return {
    id: "00000000-0000-4000-8000-000000000001",
    idempotencyKey: "00000000-0000-4000-8000-000000000002",
    eventType: "answer-recorded",
    curriculumVersionId: "michi-japanese-canonical",
    nodeId: "a0-foundation",
    occurredAt: "2026-07-19T12:00:00.000Z",
    payload: {},
    ...overrides,
  };
}

describe("learning-event content references", () => {
  it("recomputes retrieval correctness from authored lesson content", () => {
    const result = normalizeLearningEventPayload(event({
      payload: {
        lessonId: "a0-japanese-rhythm",
        stepId: "small-tsu-check",
        kind: "retrieval",
        response: "kite",
        correct: true,
      },
    }));

    expect(result).toEqual({
      success: true,
      payload: {
        lessonId: "a0-japanese-rhythm",
        stepId: "small-tsu-check",
        kind: "retrieval",
        response: "kite",
        correct: false,
      },
    });
  });

  it("rejects a lesson that does not belong to the submitted node", () => {
    expect(normalizeLearningEventPayload(event({
      nodeId: "a1-foundation",
      payload: { lessonId: "a0-japanese-rhythm", stepId: "small-tsu-check", kind: "retrieval", response: "kitte" },
    }))).toEqual({ success: false, code: "INVALID_LESSON_REFERENCE" });
  });

  it("validates learner events against the pinned version's lesson records", () => {
    const versionedLessons = lessons.map((lesson, index) => index === 0 ? { ...lesson, id: "versioned-first-lesson" } : lesson);
    expect(normalizeLearningEventPayload(event({
      eventType: "lesson-completed",
      payload: { lessonId: "versioned-first-lesson" },
    }), versionedLessons)).toEqual({
      success: true,
      payload: { lessonId: "versioned-first-lesson", skillIds: versionedLessons[0].skillIds },
    });
  });

  it("normalizes scenario completion from the registered scenario", () => {
    expect(normalizeLearningEventPayload(event({
      eventType: "scenario-completed",
      nodeId: "a0-real-world-scenario",
      payload: { scenarioId: "a0-first-meeting", turnCount: 999 },
    }))).toEqual({ success: true, payload: { scenarioId: "a0-first-meeting", turnCount: 8 } });
  });
});

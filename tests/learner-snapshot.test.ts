import { describe, expect, it } from "vitest";
import { lessons } from "@/content/curriculum";
import { assessments } from "@/content/assessments";
import { canonicalCurriculum } from "@/content/curriculum-graph";
import { conversationScenarios } from "@/content/practice";
import { deriveLearnerSnapshot } from "@/lib/learner/snapshot";

const plan = {
  interfaceLocale: "en",
  explanationLocale: "en",
  japaneseDisplayMode: "furigana",
  activePathId: "daily-life",
  placementStageId: "a0",
  dailyMinutes: 20,
} as const;

describe("authoritative learner snapshot", () => {
  it("selects lesson content from the learner's pinned curriculum package", () => {
    const versionedLessons = lessons.map((lesson, index) => index === 0 ? { ...lesson, id: "versioned-first-lesson" } : lesson);
    const snapshot = deriveLearnerSnapshot({
      displayName: "Aki",
      plan,
      at: new Date("2026-07-19T12:00:00.000Z"),
      reviewCards: [],
      events: [],
      content: {
        curriculum: canonicalCurriculum,
        lessons: versionedLessons,
        scenarios: conversationScenarios,
        assessments,
      },
    });

    expect(snapshot.currentLessonId).toBe("versioned-first-lesson");
  });

  it("keeps a multi-lesson node active and selects its next uncompleted lesson", () => {
    const snapshot = deriveLearnerSnapshot({
      displayName: "Aki",
      plan,
      at: new Date("2026-07-19T12:00:00.000Z"),
      reviewCards: [],
      events: [
        {
          id: "answer-1",
          eventType: "answer-recorded",
          nodeId: "a0-foundation",
          occurredAt: "2026-07-19T10:00:00.000Z",
          payloadJson: { correct: true },
        },
        {
          id: "complete-1",
          eventType: "lesson-completed",
          nodeId: "a0-foundation",
          occurredAt: "2026-07-19T10:05:00.000Z",
          payloadJson: { lessonId: "a0-japanese-rhythm" },
        },
      ],
    });

    expect(snapshot.displayName).toBe("Aki");
    expect(snapshot.skillScores.listening).toBe(1);
    expect(snapshot.completedCanDos).toBe(0);
    expect(snapshot.completedCanDoNodeIds).toEqual([]);
    expect(snapshot.weeklyMinutes).toBe(12);
    expect(snapshot.nextActivityNodeId).toBe("a0-foundation");
    expect(snapshot.currentLessonId).toBe("a0-long-vowels-and-n");
    expect(snapshot.nextActivityKind).toBe("lesson");
  });

  it("completes a curriculum node only after all of its lessons are complete", () => {
    const snapshot = deriveLearnerSnapshot({
      displayName: "Aki",
      plan,
      at: new Date("2026-07-19T12:00:00.000Z"),
      reviewCards: [],
      events: [
        {
          id: "complete-1",
          eventType: "lesson-completed",
          nodeId: "a0-foundation",
          occurredAt: "2026-07-19T10:00:00.000Z",
          payloadJson: { lessonId: "a0-japanese-rhythm" },
        },
        {
          id: "complete-2",
          eventType: "lesson-completed",
          nodeId: "a0-foundation",
          occurredAt: "2026-07-19T10:12:00.000Z",
          payloadJson: { lessonId: "a0-long-vowels-and-n" },
        },
      ],
    });

    expect(snapshot.completedCanDos).toBe(1);
    expect(snapshot.completedCanDoNodeIds).toEqual(["a0-foundation"]);
    expect(snapshot.weeklyMinutes).toBe(24);
    expect(snapshot.nextActivityNodeId).toBe("a0-module-mora-and-pitch-awareness");
    expect(snapshot.currentLessonId).toBe("a0-mora-five-vowels");
    expect(snapshot.nextActivityKind).toBe("lesson");
  });

  it("advances after every lesson in a syllabus module has completion evidence", () => {
    const lessonIds = [
      "a0-japanese-rhythm",
      "a0-long-vowels-and-n",
      "a0-mora-five-vowels",
      "a0-mora-count-the-whole-word",
      "a0-pitch-listening-and-repair",
    ];
    const snapshot = deriveLearnerSnapshot({
      displayName: "Aki",
      plan,
      at: new Date("2026-07-19T12:00:00.000Z"),
      reviewCards: [],
      events: lessonIds.map((lessonId, index) => ({
        id: "complete-" + index,
        eventType: "lesson-completed",
        nodeId: index < 2 ? "a0-foundation" : "a0-module-mora-and-pitch-awareness",
        occurredAt: "2026-07-19T10:" + String(index).padStart(2, "0") + ":00.000Z",
        payloadJson: { lessonId },
      })),
    });

    expect(snapshot.completedCanDos).toBe(2);
    expect(snapshot.completedCanDoNodeIds).toEqual(["a0-foundation", "a0-module-mora-and-pitch-awareness"]);
    expect(snapshot.weeklyMinutes).toBe(59);
    expect(snapshot.nextActivityNodeId).toBe("a0-module-hiragana");
    expect(snapshot.currentLessonId).toBe("a0-hiragana-vowels-k-row");
    expect(snapshot.nextActivityKind).toBe("lesson");
  });

  it("prioritizes a persisted due review", () => {
    const snapshot = deriveLearnerSnapshot({
      displayName: "Aki",
      plan,
      at: new Date("2026-07-19T12:00:00.000Z"),
      events: [],
      reviewCards: [{
        contentId: "review-small-tsu-kit-te",
        dueAt: "2026-07-19T11:00:00.000Z",
        cardJson: { nodeId: "a0-foundation" },
      }],
    });

    expect(snapshot.dueReviews).toBe(1);
    expect(snapshot.nextActivityNodeId).toBe("a0-foundation");
    expect(snapshot.nextActivityReason).toBe("due-review");
    expect(snapshot.nextActivityKind).toBe("review");
  });

  it("unlocks A1 after validated A0 lesson, scenario, and assessment evidence", () => {
    const completedAt = "2026-07-19T10:00:00.000Z";
    const lessonEvents = lessons
      .filter((lesson) => lesson.stageId === "a0" && lesson.curriculumNodeId !== "a0-remediation")
      .map((lesson, index) => ({
        id: "a0-lesson-" + index,
        eventType: "lesson-completed",
        nodeId: lesson.curriculumNodeId,
        occurredAt: completedAt,
        payloadJson: { lessonId: lesson.id },
      }));
    const snapshot = deriveLearnerSnapshot({
      displayName: "Aki",
      plan,
      at: new Date("2026-07-19T12:00:00.000Z"),
      reviewCards: [],
      events: [
        ...lessonEvents,
        {
          id: "a0-scenario",
          eventType: "scenario-completed",
          nodeId: "a0-real-world-scenario",
          occurredAt: completedAt,
          payloadJson: { scenarioId: "a0-first-meeting" },
        },
        {
          id: "a0-assessment",
          eventType: "assessment-completed",
          nodeId: "a0-assessment",
          occurredAt: completedAt,
          payloadJson: { assessmentId: "a0-first-interaction-v1", score: 0.86 },
        },
      ],
    });

    expect(snapshot.activeStageId).toBe("a1");
    expect(snapshot.nextActivityNodeId).toBe("a1-foundation");
    expect(snapshot.currentLessonId).toBe("a1-foundation-polite-frames");
    expect(snapshot.nextActivityKind).toBe("lesson");
  });

  it("unlocks A2 after complete A0 and A1 paths plus both human-reviewed assessments", () => {
    const completedAt = "2026-07-19T10:00:00.000Z";
    const lessonEvents = lessons
      .filter((lesson) => ["a0", "a1"].includes(lesson.stageId) && !lesson.curriculumNodeId.endsWith("-remediation"))
      .map((lesson, index) => ({
        id: "pre-a2-lesson-" + index,
        eventType: "lesson-completed",
        nodeId: lesson.curriculumNodeId,
        occurredAt: completedAt,
        payloadJson: { lessonId: lesson.id },
      }));
    const snapshot = deriveLearnerSnapshot({
      displayName: "Aki",
      plan,
      at: new Date("2026-07-19T12:00:00.000Z"),
      reviewCards: [],
      events: [
        ...lessonEvents,
        { id: "a0-scenario", eventType: "scenario-completed", nodeId: "a0-real-world-scenario", occurredAt: completedAt, payloadJson: { scenarioId: "a0-first-meeting" } },
        { id: "a0-assessment", eventType: "assessment-completed", nodeId: "a0-assessment", occurredAt: completedAt, payloadJson: { assessmentId: "a0-first-interaction-v1", score: 0.86 } },
        { id: "a1-scenario", eventType: "scenario-completed", nodeId: "a1-real-world-scenario", occurredAt: completedAt, payloadJson: { scenarioId: "a1-one-item-request" } },
        { id: "a1-assessment", eventType: "assessment-completed", nodeId: "a1-assessment", occurredAt: completedAt, payloadJson: { assessmentId: "assessment-a1", score: 0.84 } },
      ],
    });

    expect(snapshot.activeStageId).toBe("a2");
    expect(snapshot.nextActivityNodeId).toBe("a2-foundation");
    expect(snapshot.currentLessonId).toBe("a2-foundation-connected-turns");
    expect(snapshot.nextActivityKind).toBe("lesson");
  });

  it("unlocks B1 after complete A0 through A2 paths and all three human-reviewed stage decisions", () => {
    const completedAt = "2026-07-19T10:00:00.000Z";
    const lessonEvents = lessons
      .filter((lesson) => ["a0", "a1", "a2"].includes(lesson.stageId) && !lesson.curriculumNodeId.endsWith("-remediation"))
      .map((lesson, index) => ({
        id: "pre-b1-lesson-" + index,
        eventType: "lesson-completed",
        nodeId: lesson.curriculumNodeId,
        occurredAt: completedAt,
        payloadJson: { lessonId: lesson.id },
      }));
    const snapshot = deriveLearnerSnapshot({
      displayName: "Aki",
      plan,
      at: new Date("2026-07-19T12:00:00.000Z"),
      reviewCards: [],
      events: [
        ...lessonEvents,
        { id: "a0-scenario", eventType: "scenario-completed", nodeId: "a0-real-world-scenario", occurredAt: completedAt, payloadJson: { scenarioId: "a0-first-meeting" } },
        { id: "a0-assessment", eventType: "assessment-completed", nodeId: "a0-assessment", occurredAt: completedAt, payloadJson: { assessmentId: "a0-first-interaction-v1", score: 0.86 } },
        { id: "a1-scenario", eventType: "scenario-completed", nodeId: "a1-real-world-scenario", occurredAt: completedAt, payloadJson: { scenarioId: "a1-one-item-request" } },
        { id: "a1-assessment", eventType: "assessment-completed", nodeId: "a1-assessment", occurredAt: completedAt, payloadJson: { assessmentId: "assessment-a1", score: 0.84 } },
        { id: "a2-scenario", eventType: "scenario-completed", nodeId: "a2-real-world-scenario", occurredAt: completedAt, payloadJson: { scenarioId: "a2-delayed-arrival" } },
        { id: "a2-assessment", eventType: "assessment-completed", nodeId: "a2-assessment", occurredAt: completedAt, payloadJson: { assessmentId: "assessment-a2", score: 0.82 } },
      ],
    });

    expect(snapshot.activeStageId).toBe("b1");
    expect(snapshot.nextActivityNodeId).toBe("b1-foundation");
    expect(snapshot.currentLessonId).toBe("b1-foundation-sustained-turn");
    expect(snapshot.nextActivityKind).toBe("lesson");
  });

  it("unlocks B2 after complete A0 through B1 paths and the Japan Interaction Ready decision", () => {
    const completedAt = "2026-07-19T10:00:00.000Z";
    const lessonEvents = lessons
      .filter((lesson) => ["a0", "a1", "a2", "b1"].includes(lesson.stageId) && !lesson.curriculumNodeId.endsWith("-remediation"))
      .map((lesson, index) => ({
        id: "pre-b2-lesson-" + index,
        eventType: "lesson-completed",
        nodeId: lesson.curriculumNodeId,
        occurredAt: completedAt,
        payloadJson: { lessonId: lesson.id },
      }));
    const snapshot = deriveLearnerSnapshot({
      displayName: "Aki",
      plan,
      at: new Date("2026-07-19T12:00:00.000Z"),
      reviewCards: [],
      events: [
        ...lessonEvents,
        { id: "a0-scenario", eventType: "scenario-completed", nodeId: "a0-real-world-scenario", occurredAt: completedAt, payloadJson: { scenarioId: "a0-first-meeting" } },
        { id: "a0-assessment", eventType: "assessment-completed", nodeId: "a0-assessment", occurredAt: completedAt, payloadJson: { assessmentId: "a0-first-interaction-v1", score: 0.86 } },
        { id: "a1-scenario", eventType: "scenario-completed", nodeId: "a1-real-world-scenario", occurredAt: completedAt, payloadJson: { scenarioId: "a1-one-item-request" } },
        { id: "a1-assessment", eventType: "assessment-completed", nodeId: "a1-assessment", occurredAt: completedAt, payloadJson: { assessmentId: "assessment-a1", score: 0.84 } },
        { id: "a2-scenario", eventType: "scenario-completed", nodeId: "a2-real-world-scenario", occurredAt: completedAt, payloadJson: { scenarioId: "a2-delayed-arrival" } },
        { id: "a2-assessment", eventType: "assessment-completed", nodeId: "a2-assessment", occurredAt: completedAt, payloadJson: { assessmentId: "assessment-a2", score: 0.82 } },
        { id: "b1-scenario", eventType: "scenario-completed", nodeId: "b1-real-world-scenario", occurredAt: completedAt, payloadJson: { scenarioId: "b1-disrupted-journey-resolution" } },
        { id: "b1-assessment", eventType: "assessment-completed", nodeId: "b1-assessment", occurredAt: completedAt, payloadJson: { assessmentId: "japan-interaction-ready-v1", score: 0.8 } },
      ],
    });

    expect(snapshot.activeStageId).toBe("b2");
    expect(snapshot.nextActivityNodeId).toBe("b2-foundation");
    expect(snapshot.currentLessonId).toBe("b2-foundation-calibrated-position");
    expect(snapshot.nextActivityKind).toBe("lesson");
  });

  it("unlocks C1 after complete A0 through B2 paths and every human-reviewed stage decision", () => {
    const completedAt = "2026-07-19T10:00:00.000Z";
    const lessonEvents = lessons
      .filter((lesson) => ["a0", "a1", "a2", "b1", "b2"].includes(lesson.stageId) && !lesson.curriculumNodeId.endsWith("-remediation"))
      .map((lesson, index) => ({
        id: "pre-c1-lesson-" + index,
        eventType: "lesson-completed",
        nodeId: lesson.curriculumNodeId,
        occurredAt: completedAt,
        payloadJson: { lessonId: lesson.id },
      }));
    const snapshot = deriveLearnerSnapshot({
      displayName: "Aki",
      plan,
      at: new Date("2026-07-19T12:00:00.000Z"),
      reviewCards: [],
      events: [
        ...lessonEvents,
        { id: "a0-scenario-c1", eventType: "scenario-completed", nodeId: "a0-real-world-scenario", occurredAt: completedAt, payloadJson: { scenarioId: "a0-first-meeting" } },
        { id: "a0-assessment-c1", eventType: "assessment-completed", nodeId: "a0-assessment", occurredAt: completedAt, payloadJson: { assessmentId: "a0-first-interaction-v1", score: 0.86 } },
        { id: "a1-scenario-c1", eventType: "scenario-completed", nodeId: "a1-real-world-scenario", occurredAt: completedAt, payloadJson: { scenarioId: "a1-one-item-request" } },
        { id: "a1-assessment-c1", eventType: "assessment-completed", nodeId: "a1-assessment", occurredAt: completedAt, payloadJson: { assessmentId: "assessment-a1", score: 0.84 } },
        { id: "a2-scenario-c1", eventType: "scenario-completed", nodeId: "a2-real-world-scenario", occurredAt: completedAt, payloadJson: { scenarioId: "a2-delayed-arrival" } },
        { id: "a2-assessment-c1", eventType: "assessment-completed", nodeId: "a2-assessment", occurredAt: completedAt, payloadJson: { assessmentId: "assessment-a2", score: 0.82 } },
        { id: "b1-scenario-c1", eventType: "scenario-completed", nodeId: "b1-real-world-scenario", occurredAt: completedAt, payloadJson: { scenarioId: "b1-disrupted-journey-resolution" } },
        { id: "b1-assessment-c1", eventType: "assessment-completed", nodeId: "b1-assessment", occurredAt: completedAt, payloadJson: { assessmentId: "japan-interaction-ready-v1", score: 0.8 } },
        { id: "b2-scenario-c1", eventType: "scenario-completed", nodeId: "b2-real-world-scenario", occurredAt: completedAt, payloadJson: { scenarioId: "b2-pilot-scope-decision" } },
        { id: "b2-assessment-c1", eventType: "assessment-completed", nodeId: "b2-assessment", occurredAt: completedAt, payloadJson: { assessmentId: "assessment-b2", score: 0.78 } },
      ],
    });

    expect(snapshot.activeStageId).toBe("c1");
    expect(snapshot.nextActivityNodeId).toBe("c1-foundation");
    expect(snapshot.currentLessonId).toBe("c1-foundation-inference-control");
    expect(snapshot.nextActivityKind).toBe("lesson");
  });

  it("unlocks C2 after complete A0 through C1 paths and every human-reviewed stage decision", () => {
    const completedAt = "2026-07-19T10:00:00.000Z";
    const lessonEvents = lessons
      .filter((lesson) => ["a0", "a1", "a2", "b1", "b2", "c1"].includes(lesson.stageId) && !lesson.curriculumNodeId.endsWith("-remediation"))
      .map((lesson, index) => ({
        id: "pre-c2-lesson-" + index,
        eventType: "lesson-completed",
        nodeId: lesson.curriculumNodeId,
        occurredAt: completedAt,
        payloadJson: { lessonId: lesson.id },
      }));
    const snapshot = deriveLearnerSnapshot({
      displayName: "Aki",
      plan,
      at: new Date("2026-07-19T12:00:00.000Z"),
      reviewCards: [],
      events: [
        ...lessonEvents,
        { id: "a0-scenario-c2", eventType: "scenario-completed", nodeId: "a0-real-world-scenario", occurredAt: completedAt, payloadJson: { scenarioId: "a0-first-meeting" } },
        { id: "a0-assessment-c2", eventType: "assessment-completed", nodeId: "a0-assessment", occurredAt: completedAt, payloadJson: { assessmentId: "a0-first-interaction-v1", score: 0.86 } },
        { id: "a1-scenario-c2", eventType: "scenario-completed", nodeId: "a1-real-world-scenario", occurredAt: completedAt, payloadJson: { scenarioId: "a1-one-item-request" } },
        { id: "a1-assessment-c2", eventType: "assessment-completed", nodeId: "a1-assessment", occurredAt: completedAt, payloadJson: { assessmentId: "assessment-a1", score: 0.84 } },
        { id: "a2-scenario-c2", eventType: "scenario-completed", nodeId: "a2-real-world-scenario", occurredAt: completedAt, payloadJson: { scenarioId: "a2-delayed-arrival" } },
        { id: "a2-assessment-c2", eventType: "assessment-completed", nodeId: "a2-assessment", occurredAt: completedAt, payloadJson: { assessmentId: "assessment-a2", score: 0.82 } },
        { id: "b1-scenario-c2", eventType: "scenario-completed", nodeId: "b1-real-world-scenario", occurredAt: completedAt, payloadJson: { scenarioId: "b1-disrupted-journey-resolution" } },
        { id: "b1-assessment-c2", eventType: "assessment-completed", nodeId: "b1-assessment", occurredAt: completedAt, payloadJson: { assessmentId: "japan-interaction-ready-v1", score: 0.8 } },
        { id: "b2-scenario-c2", eventType: "scenario-completed", nodeId: "b2-real-world-scenario", occurredAt: completedAt, payloadJson: { scenarioId: "b2-pilot-scope-decision" } },
        { id: "b2-assessment-c2", eventType: "assessment-completed", nodeId: "b2-assessment", occurredAt: completedAt, payloadJson: { assessmentId: "assessment-b2", score: 0.78 } },
        { id: "c1-scenario-c2", eventType: "scenario-completed", nodeId: "c1-real-world-scenario", occurredAt: completedAt, payloadJson: { scenarioId: "c1-contested-program-recommendation" } },
        { id: "c1-assessment-c2", eventType: "assessment-completed", nodeId: "c1-assessment", occurredAt: completedAt, payloadJson: { assessmentId: "assessment-c1", score: 0.8 } },
      ],
    });

    expect(snapshot.activeStageId).toBe("c2");
    expect(snapshot.nextActivityNodeId).toBe("c2-foundation");
    expect(snapshot.currentLessonId).toBe("c2-foundation-precision-accountability");
    expect(snapshot.nextActivityKind).toBe("lesson");
  });

  it("keeps a fully completed C2 learner at the terminal assessment instead of restarting A0", () => {
    const completedAt = "2026-07-19T10:00:00.000Z";
    const lessonEvents = lessons
      .filter((lesson) => lesson.stageId === "c2" && !lesson.curriculumNodeId.endsWith("-remediation"))
      .map((lesson, index) => ({
        id: "complete-c2-lesson-" + index,
        eventType: "lesson-completed",
        nodeId: lesson.curriculumNodeId,
        occurredAt: completedAt,
        payloadJson: { lessonId: lesson.id },
      }));
    const snapshot = deriveLearnerSnapshot({
      displayName: "Aki",
      plan: { ...plan, placementStageId: "c2" },
      at: new Date("2026-07-19T12:00:00.000Z"),
      reviewCards: [],
      events: [
        ...lessonEvents,
        { id: "c2-terminal-scenario", eventType: "scenario-completed", nodeId: "c2-real-world-scenario", occurredAt: completedAt, payloadJson: { scenarioId: "c2-public-risk-mediation" } },
        { id: "c2-terminal-assessment", eventType: "assessment-completed", nodeId: "c2-assessment", occurredAt: completedAt, payloadJson: { assessmentId: "assessment-c2", score: 0.84 } },
      ],
    });

    expect(snapshot.activeStageId).toBe("c2");
    expect(snapshot.nextActivityNodeId).toBe("c2-assessment");
    expect(snapshot.nextActivityKind).toBe("unavailable");
  });
});

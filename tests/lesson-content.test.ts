import { describe, expect, it } from "vitest";
import { getStarterLessonId, lessons } from "@/content/curriculum";
import { canonicalCurriculum } from "@/content/curriculum-graph";
import { conversationScenarios } from "@/content/practice";

describe("localized lesson content", () => {
  it("uses unique stable IDs and aligns every lesson to a curriculum node", () => {
    expect(new Set(lessons.map((lesson) => lesson.id)).size).toBe(lessons.length);
    for (const lesson of lessons) {
      const node = canonicalCurriculum.nodes.find((candidate) => candidate.id === lesson.curriculumNodeId);
      expect(node, lesson.id).toBeDefined();
      expect(lesson.stageId, lesson.id).toBe(node?.stageId);
      expect(lesson.durationMinutes, lesson.id).toBeGreaterThan(0);
    }
  });

  it("selects the stage foundation independently of content registration order", () => {
    expect(getStarterLessonId("a2")).toBe("a2-foundation-connected-turns");
    expect(getStarterLessonId("b1")).toBe("b1-foundation-sustained-turn");
    expect(getStarterLessonId("b2")).toBe("b2-foundation-calibrated-position");
    expect(getStarterLessonId("c1")).toBe("c1-foundation-inference-control");
    expect(getStarterLessonId("c2")).toBe("c2-foundation-precision-accountability");
  });

  it("provides complete required-locale copy and structurally valid practice", () => {
    for (const lesson of lessons) {
      for (const locale of canonicalCurriculum.requiredLocales) {
        const localized = lesson.localizations[locale as keyof typeof lesson.localizations];
        expect(localized, lesson.id + ":" + locale).toBeDefined();
        for (const step of lesson.steps) {
          const copy = localized?.steps[step.id];
          expect(copy?.eyebrow, lesson.id + ":" + step.id + ":eyebrow").toBeTruthy();
          expect(copy?.title, lesson.id + ":" + step.id + ":title").toBeTruthy();
          expect(copy?.body, lesson.id + ":" + step.id + ":body").toBeTruthy();
          if (step.type === "choice") {
            expect(step.options?.some((option) => option.id === step.correctOptionId), lesson.id + ":" + step.id + ":answer").toBe(true);
            expect(copy?.correctFeedback, lesson.id + ":" + step.id + ":correct-feedback").toBeTruthy();
            expect(copy?.incorrectFeedback, lesson.id + ":" + step.id + ":incorrect-feedback").toBeTruthy();
          }
          if (step.type === "production") expect(step.modelAnswer, lesson.id + ":" + step.id + ":model").toBeTruthy();
        }
      }
    }
  });

  it("meets the authored minute targets for completed A0 nodes", () => {
    const minutesFor = (nodeId: string) => lessons
      .filter((lesson) => lesson.curriculumNodeId === nodeId)
      .reduce((total, lesson) => total + lesson.durationMinutes, 0);

    expect(minutesFor("a0-foundation")).toBe(24);
    expect(minutesFor("a0-module-mora-and-pitch-awareness")).toBe(35);
    expect(minutesFor("a0-module-hiragana")).toBe(90);
    expect(minutesFor("a0-module-katakana")).toBe(70);
    expect(minutesFor("a0-module-greetings")).toBe(45);
    expect(minutesFor("a0-module-identity")).toBe(55);
    expect(minutesFor("a0-module-numbers-time")).toBe(65);
    expect(minutesFor("a0-module-particles-politeness")).toBe(60);
    expect(minutesFor("a0-module-repair")).toBe(40);
    expect(minutesFor("a0-guided-interaction")).toBe(20);
    expect(minutesFor("a0-checkpoint")).toBe(20);
    expect(minutesFor("a0-remediation")).toBe(12);
  });

  it("meets the authored minute targets for completed A1 nodes", () => {
    const minutesFor = (nodeId: string) => lessons
      .filter((lesson) => lesson.curriculumNodeId === nodeId)
      .reduce((total, lesson) => total + lesson.durationMinutes, 0);

    expect(minutesFor("a1-foundation")).toBe(24);
    expect(minutesFor("a1-module-routine-verbs")).toBe(90);
    expect(minutesFor("a1-module-adjectives-existence")).toBe(85);
    expect(minutesFor("a1-module-counters-shopping")).toBe(90);
    expect(minutesFor("a1-module-food-ordering")).toBe(80);
    expect(minutesFor("a1-module-transport-directions")).toBe(100);
    expect(minutesFor("a1-module-daily-life")).toBe(80);
    expect(minutesFor("a1-module-invitations")).toBe(75);
    expect(minutesFor("a1-module-kanji-messages")).toBe(100);
    expect(minutesFor("a1-guided-interaction")).toBe(20);
    expect(minutesFor("a1-checkpoint")).toBe(20);
    expect(minutesFor("a1-remediation")).toBe(12);
  });

  it("meets the authored minute targets for completed A2 nodes and electives", () => {
    const minutesFor = (nodeId: string) => lessons
      .filter((lesson) => lesson.curriculumNodeId === nodeId)
      .reduce((total, lesson) => total + lesson.durationMinutes, 0);

    expect(minutesFor("a2-foundation")).toBe(24);
    expect(minutesFor("a2-module-te-form-aspect")).toBe(120);
    expect(minutesFor("a2-module-past-narration")).toBe(110);
    expect(minutesFor("a2-module-reasons-comparisons")).toBe(100);
    expect(minutesFor("a2-module-lodging")).toBe(95);
    expect(minutesFor("a2-module-health")).toBe(110);
    expect(minutesFor("a2-module-public-information")).toBe(105);
    expect(minutesFor("a2-module-plans-phone")).toBe(105);
    expect(minutesFor("a2-module-social-obligations")).toBe(90);
    expect(minutesFor("a2-guided-interaction")).toBe(20);
    expect(minutesFor("a2-checkpoint")).toBe(20);
    expect(minutesFor("a2-remediation")).toBe(12);
    expect(minutesFor("a2-module-elective-regional-travel")).toBe(150);
    expect(minutesFor("a2-module-elective-neighborhood")).toBe(150);
    expect(minutesFor("a2-module-elective-n4-bridge")).toBe(150);
  });

  it("meets the authored minute targets for completed B1 nodes and electives", () => {
    const minutesFor = (nodeId: string) => lessons
      .filter((lesson) => lesson.curriculumNodeId === nodeId)
      .reduce((total, lesson) => total + lesson.durationMinutes, 0);

    expect(minutesFor("b1-foundation")).toBe(24);
    expect(minutesFor("b1-module-connected-listening")).toBe(140);
    expect(minutesFor("b1-module-opinions-reasons")).toBe(130);
    expect(minutesFor("b1-module-experience-narrative")).toBe(130);
    expect(minutesFor("b1-module-conditionals-decisions")).toBe(125);
    expect(minutesFor("b1-module-complex-requests")).toBe(120);
    expect(minutesFor("b1-module-problem-resolution")).toBe(140);
    expect(minutesFor("b1-module-workplace-basics")).toBe(140);
    expect(minutesFor("b1-module-news-media")).toBe(140);
    expect(minutesFor("b1-guided-interaction")).toBe(20);
    expect(minutesFor("b1-checkpoint")).toBe(20);
    expect(minutesFor("b1-remediation")).toBe(12);
    expect(minutesFor("b1-module-elective-extended-stay")).toBe(150);
    expect(minutesFor("b1-module-elective-administration")).toBe(150);
    expect(minutesFor("b1-module-elective-n3-bridge")).toBe(150);
    expect(minutesFor("b1-module-elective-team-operations")).toBe(150);
    expect(minutesFor("b1-module-elective-study-skills")).toBe(150);
    expect(minutesFor("b1-module-elective-genre-listening")).toBe(150);
  });

  it("meets the authored minute targets for completed B2 nodes and electives", () => {
    const minutesFor = (nodeId: string) => lessons
      .filter((lesson) => lesson.curriculumNodeId === nodeId)
      .reduce((total, lesson) => total + lesson.durationMinutes, 0);

    expect(minutesFor("b2-foundation")).toBe(24);
    expect(minutesFor("b2-module-modality-nuance")).toBe(155);
    expect(minutesFor("b2-module-register-shifts")).toBe(160);
    expect(minutesFor("b2-module-honorifics")).toBe(165);
    expect(minutesFor("b2-module-argument")).toBe(160);
    expect(minutesFor("b2-module-meetings")).toBe(170);
    expect(minutesFor("b2-module-abstract-reading")).toBe(180);
    expect(minutesFor("b2-module-formal-writing")).toBe(180);
    expect(minutesFor("b2-module-culture-regions")).toBe(140);
    expect(minutesFor("b2-guided-interaction")).toBe(20);
    expect(minutesFor("b2-checkpoint")).toBe(20);
    expect(minutesFor("b2-remediation")).toBe(12);
    expect(minutesFor("b2-module-elective-client-leadership")).toBe(150);
    expect(minutesFor("b2-module-elective-critical-media")).toBe(150);
  });

  it("meets the authored minute targets for completed C1 nodes and electives", () => {
    const minutesFor = (nodeId: string) => lessons
      .filter((lesson) => lesson.curriculumNodeId === nodeId)
      .reduce((total, lesson) => total + lesson.durationMinutes, 0);

    expect(minutesFor("c1-foundation")).toBe(24);
    expect(minutesFor("c1-module-implicit-meaning")).toBe(190);
    expect(minutesFor("c1-module-rhetoric")).toBe(200);
    expect(minutesFor("c1-module-negotiation")).toBe(210);
    expect(minutesFor("c1-module-presentations")).toBe(210);
    expect(minutesFor("c1-module-research")).toBe(220);
    expect(minutesFor("c1-module-professional-writing")).toBe(220);
    expect(minutesFor("c1-module-facilitation")).toBe(200);
    expect(minutesFor("c1-module-idiom-humor")).toBe(180);
    expect(minutesFor("c1-guided-interaction")).toBe(20);
    expect(minutesFor("c1-checkpoint")).toBe(20);
    expect(minutesFor("c1-remediation")).toBe(12);
    expect(minutesFor("c1-module-elective-research-production")).toBe(150);
  });

  it("meets the authored minute targets for completed C2 nodes", () => {
    const minutesFor = (nodeId: string) => lessons
      .filter((lesson) => lesson.curriculumNodeId === nodeId)
      .reduce((total, lesson) => total + lesson.durationMinutes, 0);

    expect(minutesFor("c2-foundation")).toBe(24);
    expect(minutesFor("c2-module-fine-semantics")).toBe(230);
    expect(minutesFor("c2-module-dialect-sociolect")).toBe(220);
    expect(minutesFor("c2-module-literature")).toBe(240);
    expect(minutesFor("c2-module-specialist-discourse")).toBe(240);
    expect(minutesFor("c2-module-mediation")).toBe(230);
    expect(minutesFor("c2-module-crisis-communication")).toBe(220);
    expect(minutesFor("c2-module-translation-awareness")).toBe(220);
    expect(minutesFor("c2-module-cultural-critique")).toBe(210);
    expect(minutesFor("c2-guided-interaction")).toBe(20);
    expect(minutesFor("c2-checkpoint")).toBe(20);
    expect(minutesFor("c2-remediation")).toBe(12);
  });

  it("keeps runnable scenarios aligned with their graph duration", () => {
    for (const scenario of conversationScenarios) {
      const node = canonicalCurriculum.nodes.find((candidate) => candidate.id === scenario.curriculumNodeId);
      expect(node, scenario.id).toBeDefined();
      expect(scenario.stageId, scenario.id).toBe(node?.stageId);
      expect(scenario.durationMinutes, scenario.id).toBeGreaterThanOrEqual(node?.durationMinutes ?? 1);
      expect(scenario.turns.length, scenario.id).toBeGreaterThanOrEqual(4);
    }
  });
});

// @vitest-environment jsdom

import axe from "axe-core";
import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import { MichiApp } from "@/components/michi-app";
import { CurriculumStudio } from "@/components/curriculum-studio";
import { productConfig } from "@/config/product";
import { getLessonById } from "@/content/curriculum";
import { canonicalCurriculum } from "@/content/curriculum-graph";
import { canonicalCurriculumPackage } from "@/content/curriculum-package";
import type { LessonDefinition } from "@/domain/types";

beforeAll(() => {
  Object.defineProperty(window, "matchMedia", {
    writable: true,
    value: (query: string) => ({
      matches: false,
      media: query,
      onchange: null,
      addListener() {},
      removeListener() {},
      addEventListener() {},
      removeEventListener() {},
      dispatchEvent: () => false,
    }),
  });
});

afterEach(() => {
  cleanup();
  window.localStorage.clear();
  vi.unstubAllGlobals();
});

describe("learner shell accessibility", () => {
  it("has named navigation, a skip link, one main region, and no detectable structural violations", async () => {
    const { container } = render(<MichiApp />);
    expect(screen.getByRole("link", { name: "Skip to content" }).getAttribute("href")).toBe("#main-content");
    expect(screen.getAllByRole("navigation")).toHaveLength(2);
    expect(screen.getByRole("main").getAttribute("id")).toBe("main-content");
    const result = await axe.run(container, { rules: { "color-contrast": { enabled: false } } });
    expect(result.violations).toEqual([]);
  });

  it("keeps onboarding, lesson production, and completion structurally accessible", async () => {
    const onboarding = render(<MichiApp />);
    expect(screen.getByRole("dialog", { name: "Japanese that fits your real life" })).toBeTruthy();
    expect((await axe.run(onboarding.container, { rules: { "color-contrast": { enabled: false } } })).violations).toEqual([]);
    onboarding.unmount();

    seedPlan();
    const lesson = render(<MichiApp />);
    fireEvent.click(await screen.findByRole("button", { name: "Continue" }));
    const dialog = screen.getByRole("dialog", { name: "Hear the rhythm before the words" });
    fireEvent.click(within(dialog).getByRole("button", { name: "Continue" }));
    await within(dialog).findByRole("heading", { name: "A small っ holds the next sound" });
    fireEvent.click(within(dialog).getByRole("button", { name: "Continue" }));
    fireEvent.click(await within(dialog).findByRole("radio", { name: "きって" }));
    fireEvent.click(within(dialog).getByRole("button", { name: "Check answer" }));
    fireEvent.click(within(dialog).getByRole("button", { name: "Continue" }));
    fireEvent.change(await within(dialog).findByRole("textbox", { name: "Your response" }), { target: { value: "ゆっくり、はっきり。" } });
    fireEvent.click(within(dialog).getByRole("button", { name: "Check answer" }));
    expect(within(dialog).getByText("ゆっくり、はっきり。", { selector: "strong" })).toBeTruthy();
    expect((await axe.run(lesson.container, { rules: { "color-contrast": { enabled: false } } })).violations).toEqual([]);
  });

  it("provides transcript, replay, and slow controls without structural violations", async () => {
    seedPlan();
    const { container } = render(<MichiApp />);
    fireEvent.click(await screen.findByRole("button", { name: "Enter conversation" }));
    expect(await screen.findByRole("button", { name: "Replay at normal speed" })).toBeTruthy();
    expect(screen.getByRole("button", { name: "Play at slower speed" })).toBeTruthy();
    expect(screen.getByText("Hajimemashite. Tanaka desu.")).toBeTruthy();
    expect((await axe.run(container, { rules: { "color-contrast": { enabled: false } } })).violations).toEqual([]);
  });

  it("lists authoritative demonstrated Can-do outcomes instead of only a completion count", async () => {
    const { container } = render(<MichiApp initialLearnerState={{
      state: "ready",
      curriculumVersionId: canonicalCurriculum.id,
      curriculum: canonicalCurriculum,
      scenarios: canonicalCurriculumPackage.scenarios,
      assessments: canonicalCurriculumPackage.assessments,
      plan: {
        interfaceLocale: "en",
        explanationLocale: "en",
        japaneseDisplayMode: "furigana",
        activePathId: canonicalCurriculum.paths[0].id,
        placementStageId: "a0",
        dailyMinutes: productConfig.learningPolicy.defaultDailyMinutes,
      },
      reviewQueue: [],
      currentLesson: getLessonById("a0-mora-five-vowels"),
      learner: {
        displayName: "Aki",
        activeStageId: "a0",
        currentLessonId: "a0-mora-five-vowels",
        weeklyMinutes: 24,
        weeklyTargetMinutes: 100,
        dueReviews: 0,
        completedCanDos: 1,
        completedCanDoNodeIds: ["a0-foundation"],
        skillScores: {},
        nextActivityNodeId: "a0-module-mora-and-pitch-awareness",
        nextActivityReason: "path-progression",
        nextActivityKind: "lesson",
      },
    }} />);
    fireEvent.click(screen.getAllByRole("button", { name: "Progress" })[0]);
    expect(await screen.findByRole("heading", { name: "Demonstrated Can-do outcomes" })).toBeTruthy();
    expect(await screen.findByText("Build a stable sound, kana, greeting, and repair foundation.")).toBeTruthy();
    expect((await axe.run(container, { rules: { "color-contrast": { enabled: false } } })).violations).toEqual([]);
  });

  it("renders path and Can-do copy from the learner's pinned curriculum response", async () => {
    const versionedCurriculum = {
      ...canonicalCurriculum,
      paths: canonicalCurriculum.paths.map((path, index) => index === 0 ? { ...path, label: "Versioned daily-life path" } : path),
      nodes: canonicalCurriculum.nodes.map((node) => node.id === "a0-foundation" ? {
        ...node,
        localizations: { en: { title: "Versioned foundation", outcome: "Versioned Can-do outcome from the pinned package." } },
      } : node),
    };
    render(<MichiApp initialLearnerState={{
      state: "ready",
      curriculumVersionId: versionedCurriculum.id,
      curriculum: versionedCurriculum,
      scenarios: canonicalCurriculumPackage.scenarios,
      assessments: canonicalCurriculumPackage.assessments,
      plan: {
        interfaceLocale: "en",
        explanationLocale: "en",
        japaneseDisplayMode: "furigana",
        activePathId: versionedCurriculum.paths[0].id,
        placementStageId: "a0",
        dailyMinutes: productConfig.learningPolicy.defaultDailyMinutes,
      },
      reviewQueue: [],
      currentLesson: getLessonById("a0-japanese-rhythm"),
      learner: {
        displayName: "Aki",
        activeStageId: "a0",
        currentLessonId: "a0-japanese-rhythm",
        weeklyMinutes: 0,
        weeklyTargetMinutes: 100,
        dueReviews: 0,
        completedCanDos: 0,
        completedCanDoNodeIds: [],
        skillScores: {},
        nextActivityNodeId: "a0-foundation",
        nextActivityReason: "path-progression",
        nextActivityKind: "lesson",
      },
    }} />);

    expect(screen.getAllByText("Versioned daily-life path")).toHaveLength(2);
    expect(screen.getByText("Versioned Can-do outcome from the pinned package.")).toBeTruthy();
  });

  it("renders an actionable localized notice when authoritative state cannot synchronize", async () => {
    seedPlan();
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new TypeError("network unavailable")));
    const { container } = render(<MichiApp />);

    expect(await screen.findByText("The service cannot be reached. Your local work is kept; reconnect and retry.")).toBeTruthy();
    expect(screen.getByRole("button", { name: "Retry" })).toBeTruthy();
    expect(screen.getByRole("button", { name: "Dismiss" })).toBeTruthy();
    expect((await axe.run(container, { rules: { "color-contrast": { enabled: false } } })).violations).toEqual([]);
  });

  it("keeps the authoring workspace structurally accessible", async () => {
    const { container } = render(<CurriculumStudio authorName="Curriculum author" />);
    expect(screen.getByRole("textbox", { name: "Curriculum version JSON" })).toBeTruthy();
    expect(screen.getByRole("button", { name: "Publish" })).toBeTruthy();
    expect(screen.getByText(new RegExp(`Showing ${productConfig.curriculumPolicy.studioIssuePreviewLimit} of`))).toBeTruthy();
    expect((await axe.run(container, { rules: { "color-contrast": { enabled: false } } })).violations).toEqual([]);
  });

  it("edits a curriculum node and required localization through schema-backed controls", async () => {
    const { container } = render(<CurriculumStudio authorName="Curriculum author" />);
    fireEvent.click(screen.getByRole("tab", { name: "Node editor" }));
    expect(screen.getByRole("combobox", { name: "Learning node" })).toBeTruthy();
    fireEvent.change(screen.getByRole("textbox", { name: "Title" }), { target: { value: "Edited foundation title" } });
    expect(screen.getByRole("heading", { name: "Edited foundation title" })).toBeTruthy();
    expect((await axe.run(container, { rules: { "color-contrast": { enabled: false } } })).violations).toEqual([]);
    fireEvent.click(screen.getByRole("tab", { name: "Advanced JSON" }));
    expect((screen.getByRole("textbox", { name: "Curriculum version JSON" }) as HTMLTextAreaElement).value).toContain("Edited foundation title");
  });

  it("authors a localized lesson body and structured choice step without editing source code", async () => {
    const { container } = render(<CurriculumStudio authorName="Curriculum author" />);
    fireEvent.click(screen.getByRole("tab", { name: "Lesson editor" }));
    expect(screen.getByRole("heading", { name: "Structured lesson body" })).toBeTruthy();
    fireEvent.change(screen.getByRole("textbox", { name: "Title" }), { target: { value: "Edited rhythm lesson" } });
    expect(screen.getByRole("heading", { name: "Edited rhythm lesson" })).toBeTruthy();

    const initialStepCount = screen.getAllByRole("combobox", { name: "Step type" }).length;
    const initialCorrectOptionCount = screen.getAllByRole("radio", { name: "Correct answer" }).length;
    fireEvent.click(screen.getByRole("button", { name: "Add step" }));
    const stepTypes = screen.getAllByRole("combobox", { name: "Step type" });
    expect(stepTypes).toHaveLength(initialStepCount + 1);
    fireEvent.change(stepTypes.at(-1)!, { target: { value: "choice" } });
    expect(screen.getAllByRole("radio", { name: "Correct answer" })).toHaveLength(initialCorrectOptionCount + 2);
    expect(screen.getByText("Every content edit returns the lesson to draft review.", { exact: false })).toBeTruthy();
    expect((await axe.run(container, { rules: { "color-contrast": { enabled: false } } })).violations).toEqual([]);
  }, 15_000);

  it("persists edited lesson records with the versioned curriculum package", async () => {
    const fetchMock = vi.fn().mockResolvedValue({ ok: true, json: async () => ({ id: "saved-draft-version" }) });
    vi.stubGlobal("fetch", fetchMock);
    render(<CurriculumStudio authorName="Curriculum author" />);
    fireEvent.click(screen.getByRole("tab", { name: "Lesson editor" }));
    fireEvent.change(screen.getByRole("textbox", { name: "Title" }), { target: { value: "Persisted lesson title" } });
    fireEvent.click(screen.getByRole("button", { name: "Clone draft" }));
    expect(await screen.findByText("Draft clone created: saved-draft-version")).toBeTruthy();
    const request = fetchMock.mock.calls[0][1] as RequestInit;
    const body = JSON.parse(String(request.body)) as { action: string; lessons: LessonDefinition[] };
    expect(body.action).toBe("clone");
    expect(body.lessons).toHaveLength(365);
    expect(body.lessons[0].localizations.en.title).toBe("Persisted lesson title");
  });

  it("inspects release coverage and simulates configured goal paths", () => {
    render(<CurriculumStudio authorName="Curriculum author" />);
    fireEvent.click(screen.getByRole("tab", { name: "Coverage" }));
    expect(screen.getByRole("heading", { name: "Coverage by stage" })).toBeTruthy();
    expect(screen.getByRole("row", { name: /unreviewed-lesson-content 365/ })).toBeTruthy();
    fireEvent.click(screen.getByRole("tab", { name: "Path simulator" }));
    expect(screen.getByRole("heading", { name: "Ordered learner path" })).toBeTruthy();
    expect(screen.getByRole("combobox", { name: "Goal path" })).toBeTruthy();
    expect(screen.getByText("resolved nodes")).toBeTruthy();
  });

  it("adds a typed graph edge through guided controls and updates the canonical document", () => {
    render(<CurriculumStudio authorName="Curriculum author" />);
    fireEvent.click(screen.getByRole("tab", { name: "Edge editor" }));
    fireEvent.change(screen.getByRole("combobox", { name: "Source node" }), { target: { value: "a0-foundation" } });
    fireEvent.change(screen.getByRole("combobox", { name: "Relationship" }), { target: { value: "alternative" } });
    fireEvent.change(screen.getByRole("combobox", { name: "Target node" }), { target: { value: "c2-assessment" } });
    fireEvent.click(screen.getByRole("button", { name: "Add edge" }));
    expect(screen.getByText("Added alternative edge. Run validation before publication.")).toBeTruthy();

    fireEvent.click(screen.getByRole("tab", { name: "Advanced JSON" }));
    expect((screen.getByRole("textbox", { name: "Curriculum version JSON" }) as HTMLTextAreaElement).value).toContain("edge-a0-foundation-alternative-c2-assessment");
  });

  it("adds, reorders, and removes configured path membership without editing JSON", () => {
    const { container } = render(<CurriculumStudio authorName="Curriculum author" />);
    fireEvent.click(screen.getByRole("tab", { name: "Path simulator" }));
    const summary = container.querySelector(".studio-path-summary");
    const initialCount = Number(summary?.querySelector("strong")?.textContent);
    const candidate = screen.getByRole("combobox", { name: "Add a node" });
    if (!(candidate instanceof HTMLSelectElement)) throw new Error("Expected the path candidate control to be a select element.");
    const candidateId = candidate.value;

    fireEvent.click(screen.getByRole("button", { name: "Add to path end" }));
    expect(Number(summary?.querySelector("strong")?.textContent)).toBe(initialCount + 1);
    const currentMember = screen.getByRole("combobox", { name: "Current path node" });
    if (!(currentMember instanceof HTMLSelectElement)) throw new Error("Expected the path member control to be a select element.");
    expect(currentMember.value).toBe(candidateId);
    fireEvent.click(screen.getByRole("button", { name: "Move earlier" }));
    fireEvent.click(screen.getByRole("button", { name: "Remove from path" }));
    expect(Number(summary?.querySelector("strong")?.textContent)).toBe(initialCount);
  });
});

function seedPlan() {
  window.localStorage.setItem(productConfig.privacy.onboardingStorageKey, JSON.stringify({
    interfaceLocale: "en",
    activePathId: canonicalCurriculum.paths[0].id,
    placementStageId: "a0",
    dailyMinutes: productConfig.learningPolicy.defaultDailyMinutes,
  }));
}

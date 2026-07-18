// @vitest-environment jsdom

import axe from "axe-core";
import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, beforeAll, describe, expect, it } from "vitest";
import { MichiApp } from "@/components/michi-app";
import { CurriculumStudio } from "@/components/curriculum-studio";
import { productConfig } from "@/config/product";
import { canonicalCurriculum } from "@/content/curriculum-graph";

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
    fireEvent.click(screen.getByRole("button", { name: "Continue" }));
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
    fireEvent.click(screen.getByRole("button", { name: "Enter conversation" }));
    expect(await screen.findByRole("button", { name: "Replay at normal speed" })).toBeTruthy();
    expect(screen.getByRole("button", { name: "Play at slower speed" })).toBeTruthy();
    expect(screen.getByText("Hajimemashite. Tanaka desu.")).toBeTruthy();
    expect((await axe.run(container, { rules: { "color-contrast": { enabled: false } } })).violations).toEqual([]);
  });

  it("keeps the authoring workspace structurally accessible", async () => {
    const { container } = render(<CurriculumStudio authorName="Curriculum author" />);
    expect(screen.getByRole("textbox", { name: "Curriculum version JSON" })).toBeTruthy();
    expect(screen.getByRole("button", { name: "Publish" })).toBeTruthy();
    expect((await axe.run(container, { rules: { "color-contrast": { enabled: false } } })).violations).toEqual([]);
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

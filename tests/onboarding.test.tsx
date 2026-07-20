// @vitest-environment jsdom

import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeAll, describe, expect, it } from "vitest";
import { MichiApp } from "@/components/michi-app";
import { productConfig } from "@/config/product";

beforeAll(() => {
  Object.defineProperty(window, "matchMedia", {
    writable: true,
    value: (query: string) => ({
      matches: query.includes("prefers-reduced-motion"),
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

describe("onboarding placement", () => {
  it("applies goal, A1 placement, and pace to the active learner experience", async () => {
    render(<MichiApp />);
    fireEvent.click(screen.getByRole("button", { name: "Next" }));
    fireEvent.click(screen.getByRole("button", { name: "Next" }));
    fireEvent.click(screen.getByRole("button", { name: "Next" }));
    fireEvent.click(screen.getByRole("button", { name: "Next" }));
    fireEvent.click(screen.getByRole("button", { name: "Travel and short stays" }));
    fireEvent.click(screen.getByRole("button", { name: "Next" }));
    fireEvent.click(screen.getByRole("button", { name: "I can handle short exchanges" }));
    fireEvent.click(screen.getByRole("button", { name: "Next" }));
    fireEvent.click(screen.getByRole("button", { name: "30 min" }));
    fireEvent.click(screen.getByRole("button", { name: "Start learning" }));

    expect(screen.queryByRole("dialog", { name: "Japanese that fits your real life" })).toBeNull();
    expect(await screen.findByRole("heading", { name: "Build with です and ます" })).toBeTruthy();
    const plan = JSON.parse(window.localStorage.getItem(productConfig.privacy.onboardingStorageKey) ?? "{}") as Record<string, unknown>;
    expect(plan).toMatchObject({
      interfaceLocale: "en",
      explanationLocale: "en",
      japaneseDisplayMode: "furigana",
      activePathId: "travel",
      placementStageId: "a1",
      dailyMinutes: 30,
    });
  });

  it("offers A2 placement and preserves an existing plan through the editor", () => {
    render(<MichiApp />);
    for (let step = 0; step < 4; step += 1) fireEvent.click(screen.getByRole("button", { name: "Next" }));
    fireEvent.click(screen.getByRole("button", { name: "Travel and short stays" }));
    fireEvent.click(screen.getByRole("button", { name: "Next" }));
    fireEvent.click(screen.getByRole("button", { name: "I can handle routine situations" }));
    fireEvent.click(screen.getByRole("button", { name: "Next" }));
    fireEvent.click(screen.getByRole("button", { name: "30 min" }));
    fireEvent.click(screen.getByRole("button", { name: "Start learning" }));

    fireEvent.click(screen.getAllByRole("button", { name: "Profile" })[0]);
    fireEvent.click(screen.getByRole("button", { name: "Edit plan" }));
    for (let step = 0; step < 6; step += 1) fireEvent.click(screen.getByRole("button", { name: "Next" }));
    fireEvent.click(screen.getByRole("button", { name: "Start learning" }));

    const plan = JSON.parse(window.localStorage.getItem(productConfig.privacy.onboardingStorageKey) ?? "{}") as Record<string, unknown>;
    expect(plan).toMatchObject({ activePathId: "travel", placementStageId: "a2", dailyMinutes: 30 });
    expect(screen.getByText("Travel and short stays")).toBeTruthy();
  });
});

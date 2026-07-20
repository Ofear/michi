// @vitest-environment jsdom

import axe from "axe-core";
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { AssessorWorkspace } from "@/components/assessor-workspace";
import type { AssessmentQueueItem } from "@/lib/assessment/client-contract";

const queueItem: AssessmentQueueItem = {
  id: "7fd2420f-724b-4e95-a05c-340708358350",
  learnerId: "7afdf463-d7b4-4f8a-a69c-4f95060778b1",
  assessmentId: "a0-first-interaction-v1",
  curriculumVersionId: "michi-ja-2026.1-draft",
  status: "awaiting-human-review",
  submittedAt: "2026-07-19T12:00:00.000Z",
  updatedAt: "2026-07-19T12:00:00.000Z",
  evidenceJson: {
    "a0-sound-script": { transcript: "きって、スーパー、ほん", audioAssetId: "1243fa98-b873-4772-8ae2-42339153019d" },
    "a0-first-meeting": { transcript: "はじめまして。リーです。", audioAssetId: "04c17269-d219-4751-9854-a34ffef4f9ea" },
    "a0-time-repair": { transcript: "もういちど、ゆっくり おねがいします。", audioAssetId: "a93961a8-54d9-41ef-ae52-7b8a695f7ce3" },
  },
};

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

describe("assessor workspace", () => {
  it("renders the evidence and complete human rubric without structural accessibility violations", async () => {
    const { container } = render(<AssessorWorkspace assessorName="Trained reviewer" initialSubmissions={[queueItem]} />);
    expect(screen.getByRole("heading", { name: "Human review queue" })).toBeTruthy();
    expect(screen.getByText("きって、スーパー、ほん")).toBeTruthy();
    expect(screen.getAllByRole("combobox")).toHaveLength(15);
    expect((await axe.run(container, { rules: { "color-contrast": { enabled: false } } })).violations).toEqual([]);
  });

  it("submits every configured score and removes a decided item from the active queue", async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({ decision: { status: "pass", overallScore: 0.75, failedDimensions: [], missingTaskIds: [] } }),
    });
    vi.stubGlobal("fetch", fetchMock);
    render(<AssessorWorkspace assessorName="Trained reviewer" initialSubmissions={[queueItem]} />);
    for (const select of screen.getAllByRole("combobox")) fireEvent.change(select, { target: { value: "0.75" } });
    fireEvent.click(screen.getByRole("button", { name: "Record rubric decision" }));

    await waitFor(() => expect(fetchMock).toHaveBeenCalledTimes(1));
    const [, request] = fetchMock.mock.calls[0] as [string, RequestInit];
    const body = JSON.parse(String(request.body)) as { action: string; submissionId: string; taskScores: Record<string, Record<string, number>> };
    expect(body.action).toBe("decide");
    expect(body.submissionId).toBe(queueItem.id);
    expect(Object.keys(body.taskScores)).toHaveLength(3);
    expect(Object.values(body.taskScores).every((taskScores) => Object.values(taskScores).every((score) => score === 0.75))).toBe(true);
    expect(await screen.findByText(/Pass recorded/)).toBeTruthy();
    expect(screen.getByRole("heading", { name: "The queue is clear" })).toBeTruthy();
  });
});

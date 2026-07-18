// @vitest-environment jsdom

import "fake-indexeddb/auto";
import { afterEach, describe, expect, it, vi } from "vitest";
import { enqueueLearningEvent, getDeviceDatabase, syncLearningEvents } from "@/lib/offline/database";

afterEach(async () => {
  await getDeviceDatabase().learningEvents.clear();
  await getDeviceDatabase().preferences.clear();
});

describe("offline learning synchronization", () => {
  it("retains failed evidence, retries it, and does not resend synced records", async () => {
    await enqueueLearningEvent({
      eventType: "answer-recorded",
      curriculumVersionId: "curriculum-v1",
      nodeId: "greeting",
      occurredAt: new Date().toISOString(),
      payload: { kind: "production" },
    });
    const unavailable = vi.fn(async () => new Response(null, { status: 503 }));
    await expect(syncLearningEvents(unavailable)).resolves.toEqual({ synced: 0, failed: 1 });
    expect((await getDeviceDatabase().learningEvents.toArray())[0]?.status).toBe("failed");

    const accepted = vi.fn(async () => new Response(null, { status: 201 }));
    await expect(syncLearningEvents(accepted)).resolves.toEqual({ synced: 1, failed: 0 });
    await expect(syncLearningEvents(accepted)).resolves.toEqual({ synced: 0, failed: 0 });
    expect(accepted).toHaveBeenCalledOnce();
  });
});

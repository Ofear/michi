import Dexie, { type EntityTable } from "dexie";
import { productConfig } from "@/config/product";

export type OfflineEventStatus = "pending" | "syncing" | "synced" | "failed";

export type OfflineLearningEvent = {
  id: string;
  idempotencyKey: string;
  eventType: "lesson-started" | "answer-recorded" | "lesson-completed" | "review-rated" | "scenario-completed";
  curriculumVersionId: string;
  nodeId?: string;
  occurredAt: string;
  payload: Record<string, unknown>;
  status: OfflineEventStatus;
  attemptCount: number;
  lastError?: string;
};

type DevicePreference = {
  key: string;
  value: unknown;
  updatedAt: string;
};

class MichiDeviceDatabase extends Dexie {
  learningEvents!: EntityTable<OfflineLearningEvent, "id">;
  preferences!: EntityTable<DevicePreference, "key">;

  constructor() {
    super(productConfig.privacy.deviceDatabaseName);
    this.version(1).stores({
      learningEvents: "id, idempotencyKey, status, occurredAt, [status+occurredAt]",
      preferences: "key, updatedAt",
    });
  }
}

let database: MichiDeviceDatabase | null = null;

export function getDeviceDatabase(): MichiDeviceDatabase {
  if (typeof indexedDB === "undefined") throw new Error("Device storage is unavailable in this environment.");
  database ??= new MichiDeviceDatabase();
  return database;
}

export async function enqueueLearningEvent(
  event: Omit<OfflineLearningEvent, "id" | "idempotencyKey" | "status" | "attemptCount">,
): Promise<OfflineLearningEvent> {
  const record: OfflineLearningEvent = {
    ...event,
    id: crypto.randomUUID(),
    idempotencyKey: crypto.randomUUID(),
    status: "pending",
    attemptCount: 0,
  };
  await getDeviceDatabase().learningEvents.add(record);
  return record;
}

export async function syncLearningEvents(
  send: (event: OfflineLearningEvent) => Promise<Response> = (event) =>
    fetch("/api/learning-events", {
      method: "POST",
      headers: { "content-type": "application/json", "x-correlation-id": event.id },
      body: JSON.stringify(event),
    }),
): Promise<{ synced: number; failed: number }> {
  const db = getDeviceDatabase();
  const pending = await db.learningEvents.where("status").anyOf("pending", "failed").sortBy("occurredAt");
  let synced = 0;
  let failed = 0;

  for (const event of pending) {
    await db.learningEvents.update(event.id, { status: "syncing", attemptCount: event.attemptCount + 1 });
    try {
      const response = await send(event);
      if (!response.ok) throw new Error(`Sync failed with status ${response.status}.`);
      await db.learningEvents.update(event.id, { status: "synced", lastError: undefined });
      synced += 1;
    } catch (error) {
      await db.learningEvents.update(event.id, {
        status: "failed",
        lastError: error instanceof Error ? error.message : "Unknown synchronization error.",
      });
      failed += 1;
    }
  }
  return { synced, failed };
}

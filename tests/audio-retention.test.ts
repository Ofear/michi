import { describe, expect, it, vi } from "vitest";
import { productConfig } from "@/config/product";
import { enforceAudioRetention } from "@/lib/jobs/audio-retention";

type StatementRecord = {
  sql: string;
  values: unknown[];
  bind: (...values: unknown[]) => StatementRecord;
  all: <T>() => Promise<{ results: T[] }>;
};

function createBindings(rows: Array<{ id: string; object_key: string; derived_object_keys_json: string }>) {
  const statements: StatementRecord[] = [];
  const batch = vi.fn().mockResolvedValue([]);
  const db = {
    prepare(sql: string) {
      const statement: StatementRecord = {
        sql,
        values: [],
        bind(...values: unknown[]) { this.values = values; return this; },
        async all<T>() { return { results: rows as T[] }; },
      };
      statements.push(statement);
      return statement;
    },
    batch,
  } as unknown as D1Database;
  const deleteObjects = vi.fn().mockResolvedValue(undefined);
  const media = { delete: deleteObjects } as unknown as R2Bucket;
  return { bindings: { DB: db, MEDIA: media }, statements, batch, deleteObjects };
}

describe("audio retention enforcement", () => {
  it("deletes expired primary and derived objects, then records deletion and audit state", async () => {
    const fixture = createBindings([
      { id: "audio-1", object_key: "audio/primary.webm", derived_object_keys_json: "[\"audio/transcript.vtt\",\"audio/slow.webm\"]" },
      { id: "audio-2", object_key: "audio/second.ogg", derived_object_keys_json: "invalid-json" },
    ]);
    const result = await enforceAudioRetention(fixture.bindings, new Date("2026-07-19T03:00:00.000Z"));

    expect(result).toEqual({ selected: 2, deleted: 2 });
    expect(fixture.statements[0].values).toEqual(["2026-07-19T03:00:00.000Z", productConfig.operations.audioRetentionBatchSize]);
    expect(fixture.deleteObjects).toHaveBeenNthCalledWith(1, ["audio/primary.webm", "audio/transcript.vtt", "audio/slow.webm"]);
    expect(fixture.deleteObjects).toHaveBeenNthCalledWith(2, ["audio/second.ogg"]);
    expect(fixture.batch).toHaveBeenCalledTimes(2);
    const firstBatch = fixture.batch.mock.calls[0][0] as StatementRecord[];
    expect(firstBatch[0].sql).toContain("UPDATE audio_assets");
    expect(firstBatch[1].sql).toContain("INSERT INTO audit_events");
    expect(firstBatch[1].values).toContain("audio.retention-delete");
  });

  it("is a no-op when no active asset has reached its retention timestamp", async () => {
    const fixture = createBindings([]);
    await expect(enforceAudioRetention(fixture.bindings, new Date("2026-07-19T03:00:00.000Z"))).resolves.toEqual({ selected: 0, deleted: 0 });
    expect(fixture.deleteObjects).not.toHaveBeenCalled();
    expect(fixture.batch).not.toHaveBeenCalled();
  });
});

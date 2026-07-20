import { describe, expect, it } from "vitest";
import { modelRegistryEntrySchema, type ModelRegistryEntry } from "@/domain/voice";
import { createModelRollbackPlan } from "@/lib/voice/model-rollback";

function entry(overrides: Partial<ModelRegistryEntry> & Pick<ModelRegistryEntry, "id" | "state">): ModelRegistryEntry {
  return modelRegistryEntrySchema.parse({
    capability: "tutor",
    provider: "drill-provider",
    modelVersion: "1.0.0",
    language: "ja-JP",
    qualityScore: 95,
    latencyP95Ms: 100,
    costMicros: 0,
    license: "Apache-2.0",
    privacyClass: "regional-private",
    region: "drill",
    passedEvaluationCases: [],
    ...overrides,
  });
}

describe("model rollback planning", () => {
  it("retires the failed model and preserves an explicit compatible fallback", () => {
    const entries = [
      entry({ id: "tutor-champion", state: "champion", rollbackModelId: "tutor-fallback" }),
      entry({ id: "tutor-fallback", state: "fallback", privacyClass: "device" }),
    ];
    expect(createModelRollbackPlan(entries, "tutor-champion")).toEqual({
      failedModelId: "tutor-champion",
      rollbackModelId: "tutor-fallback",
      capability: "tutor",
      stateUpdates: [
        { modelId: "tutor-champion", state: "retired" },
        { modelId: "tutor-fallback", state: "fallback" },
      ],
    });
  });

  it("rejects a missing or incompatible rollback target", () => {
    const missing = entry({ id: "missing-target", state: "champion" });
    expect(() => createModelRollbackPlan([missing], missing.id)).toThrowError("ROLLBACK_TARGET_MISSING");
    const failed = entry({ id: "failed", state: "champion", rollbackModelId: "wrong-capability" });
    const wrongCapability = entry({ id: "wrong-capability", state: "fallback", capability: "tts" });
    expect(() => createModelRollbackPlan([failed, wrongCapability], failed.id)).toThrowError("ROLLBACK_TARGET_INVALID");
  });
});

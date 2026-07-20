import type { ModelRegistryEntry } from "@/domain/voice";

export type ModelRollbackPlan = {
  failedModelId: string;
  rollbackModelId: string;
  capability: ModelRegistryEntry["capability"];
  stateUpdates: Array<{ modelId: string; state: "fallback" | "retired" }>;
};

export class ModelRollbackError extends Error {
  constructor(public readonly code: "FAILED_MODEL_NOT_FOUND" | "ROLLBACK_TARGET_MISSING" | "ROLLBACK_TARGET_INVALID") {
    super(code);
    this.name = "ModelRollbackError";
  }
}

export function createModelRollbackPlan(
  entries: ModelRegistryEntry[],
  failedModelId: string,
): ModelRollbackPlan {
  const failed = entries.find((entry) => entry.id === failedModelId);
  if (!failed) throw new ModelRollbackError("FAILED_MODEL_NOT_FOUND");
  if (!failed.rollbackModelId) throw new ModelRollbackError("ROLLBACK_TARGET_MISSING");
  const target = entries.find((entry) => entry.id === failed.rollbackModelId);
  if (
    !target
    || target.state !== "fallback"
    || target.capability !== failed.capability
    || !languagesAreCompatible(failed.language, target.language)
  ) {
    throw new ModelRollbackError("ROLLBACK_TARGET_INVALID");
  }
  return {
    failedModelId: failed.id,
    rollbackModelId: target.id,
    capability: failed.capability,
    stateUpdates: [
      { modelId: failed.id, state: "retired" },
      { modelId: target.id, state: "fallback" },
    ],
  };
}

function languagesAreCompatible(source: string, target: string): boolean {
  return source === target || source === "mul" || target === "mul";
}

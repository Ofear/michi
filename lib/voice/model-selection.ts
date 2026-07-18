import { requiredJapaneseEvaluationCases, type ModelCapability, type ModelRegistryEntry } from "@/domain/voice";

export type ModelPromotionResult = { allowed: boolean; missingEvaluationCases: string[]; reason?: string };

export function canPromoteModel(entry: ModelRegistryEntry): ModelPromotionResult {
  const missingEvaluationCases = requiredJapaneseEvaluationCases.filter(
    (evaluationCase) => !entry.passedEvaluationCases.includes(evaluationCase),
  );
  if (entry.qualityScore <= 0 || entry.latencyP95Ms <= 0) {
    return { allowed: false, missingEvaluationCases, reason: "Measured quality and latency are required." };
  }
  return { allowed: missingEvaluationCases.length === 0, missingEvaluationCases };
}

export function selectModel(
  entries: ModelRegistryEntry[],
  capability: ModelCapability,
  allowedPrivacyClasses: ModelRegistryEntry["privacyClass"][],
): ModelRegistryEntry | null {
  const eligible = entries.filter(
    (entry) => entry.capability === capability && entry.state !== "retired" && allowedPrivacyClasses.includes(entry.privacyClass),
  );
  return eligible.find((entry) => entry.state === "champion")
    ?? eligible.find((entry) => entry.state === "fallback")
    ?? null;
}


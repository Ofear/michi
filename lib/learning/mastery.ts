import { skillIds, type SkillId } from "@/domain/curriculum";

export type MasteryEvidence = {
  id: string;
  skillId: SkillId;
  score: number;
  weight: number;
  observedAt: string;
  source: "lesson" | "review" | "scenario" | "assessment" | "human-evaluation";
};

export type SkillMasterySummary = {
  skillId: SkillId;
  score: number;
  evidenceCount: number;
  lastObservedAt: string | null;
};

export function deriveMasterySummary(
  evidence: MasteryEvidence[],
  at: Date,
  evidenceHalfLifeDays: number,
): SkillMasterySummary[] {
  if (evidenceHalfLifeDays <= 0) throw new Error("Evidence half-life must be positive.");

  return skillIds.map((skillId) => {
    const skillEvidence = evidence.filter((item) => item.skillId === skillId);
    let weightedScore = 0;
    let totalWeight = 0;
    for (const item of skillEvidence) {
      const ageDays = Math.max(0, at.getTime() - new Date(item.observedAt).getTime()) / 86_400_000;
      const recency = 0.5 ** (ageDays / evidenceHalfLifeDays);
      const effectiveWeight = Math.max(0, item.weight) * recency;
      weightedScore += clamp(item.score) * effectiveWeight;
      totalWeight += effectiveWeight;
    }
    return {
      skillId,
      score: totalWeight === 0 ? 0 : weightedScore / totalWeight,
      evidenceCount: skillEvidence.length,
      lastObservedAt: skillEvidence.map((item) => item.observedAt).sort().at(-1) ?? null,
    };
  });
}

function clamp(value: number): number {
  return Math.min(1, Math.max(0, value));
}


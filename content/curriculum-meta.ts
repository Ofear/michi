import type { ProficiencyStage } from "@/domain/types";

export const proficiencyStages: ProficiencyStage[] = [
  { id: "a0", label: "A0", titleKey: "stage.a0Title", outcomeKey: "stage.a0Outcome", status: "active", progress: 0.32 },
  { id: "a1", label: "A1", titleKey: "stage.a1Title", outcomeKey: "stage.a1Outcome", status: "locked", progress: 0 },
  { id: "a2", label: "A2", titleKey: "stage.a2Title", outcomeKey: "stage.a2Outcome", status: "locked", progress: 0 },
  { id: "b1", label: "B1", titleKey: "stage.b1Title", outcomeKey: "stage.b1Outcome", status: "locked", progress: 0 },
  { id: "b2", label: "B2", titleKey: "stage.b2Title", outcomeKey: "stage.b2Outcome", status: "locked", progress: 0 },
  { id: "c1", label: "C1", titleKey: "stage.c1Title", outcomeKey: "stage.c1Outcome", status: "locked", progress: 0 },
  { id: "c2", label: "C2", titleKey: "stage.c2Title", outcomeKey: "stage.c2Outcome", status: "locked", progress: 0 },
];

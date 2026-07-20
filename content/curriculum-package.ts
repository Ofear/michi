import { lessons } from "@/content/curriculum";
import { canonicalCurriculum } from "@/content/curriculum-graph";
import { assessments } from "@/content/assessments";
import { messages } from "@/content/messages";
import { conversationScenarios } from "@/content/practice";
import { productConfig } from "@/config/product";
import type { VersionedConversationScenario } from "@/domain/authored-content";
import { curriculumPackageSchema } from "@/domain/curriculum-package";
import type { LocaleId } from "@/domain/types";

export const versionedConversationScenarios: VersionedConversationScenario[] = conversationScenarios.map((scenario) => ({
  id: scenario.id,
  curriculumNodeId: scenario.curriculumNodeId,
  stageId: scenario.stageId,
  durationMinutes: scenario.durationMinutes,
  mode: scenario.mode,
  reviewStatus: scenario.reviewStatus,
  turns: scenario.turns,
  localizations: Object.fromEntries(productConfig.locales.map((locale) => [locale.id, {
    title: readMessage(locale.id, scenario.titleKey),
    description: readMessage(locale.id, scenario.descriptionKey),
    turnHelp: Object.fromEntries(scenario.turns.map((turn) => [turn.id, readMessage(locale.id, turn.helpKey)])),
  }])),
}));

export const canonicalCurriculumPackage = curriculumPackageSchema.parse({
  curriculum: canonicalCurriculum,
  lessons,
  scenarios: versionedConversationScenarios,
  assessments,
});

function readMessage(locale: LocaleId, key: string): string {
  const value = key.split(".").reduce<unknown>((current, segment) => {
    if (!current || typeof current !== "object") return undefined;
    return (current as Record<string, unknown>)[segment];
  }, messages[locale]);
  if (typeof value === "string") return value;
  if (locale !== productConfig.defaultLocale) return readMessage(productConfig.defaultLocale, key);
  return key;
}

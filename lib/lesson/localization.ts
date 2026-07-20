import type { LessonDefinition, LocaleId, LocalizedLessonContent } from "@/domain/types";

export function getLessonLocalization(
  lesson: LessonDefinition,
  locale: LocaleId,
  fallbackLocale: LocaleId,
): LocalizedLessonContent {
  const localization = lesson.localizations[locale]
    ?? lesson.localizations[fallbackLocale]
    ?? Object.values(lesson.localizations)[0];
  if (!localization) throw new Error(`Lesson ${lesson.id} has no localized content.`);
  return localization;
}

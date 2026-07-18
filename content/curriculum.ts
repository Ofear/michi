import type { LessonDefinition, ProficiencyStage } from "@/domain/types";

export const proficiencyStages: ProficiencyStage[] = [
  { id: "a0", label: "A0", titleKey: "stage.a0Title", outcomeKey: "stage.a0Outcome", status: "active", progress: 0.32 },
  { id: "a1", label: "A1", titleKey: "stage.a1Title", outcomeKey: "stage.a1Outcome", status: "locked", progress: 0 },
  { id: "a2", label: "A2", titleKey: "stage.a2Title", outcomeKey: "stage.a2Outcome", status: "locked", progress: 0 },
  { id: "b1", label: "B1", titleKey: "stage.b1Title", outcomeKey: "stage.b1Outcome", status: "locked", progress: 0 },
  { id: "b2", label: "B2", titleKey: "stage.b2Title", outcomeKey: "stage.b2Outcome", status: "locked", progress: 0 },
  { id: "c1", label: "C1", titleKey: "stage.c1Title", outcomeKey: "stage.c1Outcome", status: "locked", progress: 0 },
  { id: "c2", label: "C2", titleKey: "stage.c2Title", outcomeKey: "stage.c2Outcome", status: "locked", progress: 0 },
];

export const lessons: LessonDefinition[] = [
  {
    id: "a0-japanese-rhythm",
    curriculumNodeId: "a0-foundation",
    stageId: "a0",
    titleKey: "lesson.title",
    descriptionKey: "lesson.description",
    durationMinutes: 12,
    skillIds: ["listening", "pronunciation", "kana"],
    steps: [
      {
        id: "mora-foundation",
        type: "explanation",
        eyebrowKey: "lesson.step1Eyebrow",
        titleKey: "lesson.step1Title",
        bodyKey: "lesson.step1Body",
        japanese: "に・ほ・ん・ご",
        reading: "ni · ho · n · go",
      },
      {
        id: "small-tsu",
        type: "explanation",
        eyebrowKey: "lesson.step2Eyebrow",
        titleKey: "lesson.step2Title",
        bodyKey: "lesson.step2Body",
        japanese: "きて　｜　きって",
        reading: "kite  |  kitte",
      },
      {
        id: "small-tsu-check",
        type: "choice",
        eyebrowKey: "lesson.step3Eyebrow",
        titleKey: "lesson.step3Title",
        bodyKey: "lesson.step3Body",
        options: [
          { id: "kite", label: "きて" },
          { id: "kitte", label: "きって" },
          { id: "kiite", label: "きいて" },
        ],
        correctOptionId: "kitte",
      },
      {
        id: "rhythm-production",
        type: "production",
        eyebrowKey: "lesson.productionEyebrow",
        titleKey: "lesson.productionTitle",
        bodyKey: "lesson.productionBody",
        modelAnswer: "ゆっくり、はっきり。",
      },
      {
        id: "rhythm-reflection",
        type: "reflection",
        eyebrowKey: "lesson.step4Eyebrow",
        titleKey: "lesson.step4Title",
        bodyKey: "lesson.step4Body",
        japanese: "ゆっくり、はっきり。",
        reading: "Slowly, clearly.",
      },
    ],
  },
  {
    id: "a1-essential-encounter",
    curriculumNodeId: "a1-foundation",
    stageId: "a1",
    titleKey: "lessonA1.title",
    descriptionKey: "lessonA1.description",
    durationMinutes: 15,
    skillIds: ["listening", "speaking", "interaction", "pragmatics"],
    steps: [
      {
        id: "service-opening",
        type: "explanation",
        eyebrowKey: "lessonA1.step1Eyebrow",
        titleKey: "lessonA1.step1Title",
        bodyKey: "lessonA1.step1Body",
        japanese: "すみません。おねがいします。",
        reading: "Sumimasen. Onegaishimasu.",
      },
      {
        id: "quantity-choice",
        type: "choice",
        eyebrowKey: "lessonA1.step2Eyebrow",
        titleKey: "lessonA1.step2Title",
        bodyKey: "lessonA1.step2Body",
        options: [
          { id: "one", label: "ひとつ おねがいします" },
          { id: "where", label: "どこですか" },
          { id: "when", label: "いつですか" },
        ],
        correctOptionId: "one",
      },
      {
        id: "confirmation",
        type: "production",
        eyebrowKey: "lessonA1.productionEyebrow",
        titleKey: "lessonA1.productionTitle",
        bodyKey: "lessonA1.productionBody",
        modelAnswer: "ひとつ おねがいします。",
      },
      {
        id: "confirmation-reflection",
        type: "reflection",
        eyebrowKey: "lessonA1.step3Eyebrow",
        titleKey: "lessonA1.step3Title",
        bodyKey: "lessonA1.step3Body",
        japanese: "はい、ひとつですね。",
        reading: "Hai, hitotsu desu ne.",
      },
    ],
  },
];

export function getLessonById(lessonId: string): LessonDefinition {
  const lesson = lessons.find((candidate) => candidate.id === lessonId);
  if (!lesson) {
    throw new Error(`Unknown lesson: ${lessonId}`);
  }
  return lesson;
}

export function getStarterLessonId(stageId: ProficiencyStage["id"]): string {
  return lessons.find((lesson) => lesson.stageId === stageId)?.id ?? lessons[0].id;
}

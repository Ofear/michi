import { z } from "zod";

const localeSchema = z.object({
  id: z.enum(["en", "ja", "he", "ar"]),
  label: z.string().min(1),
  nativeLabel: z.string().min(1),
  direction: z.enum(["ltr", "rtl"]),
  reviewStatus: z.enum(["draft", "reviewed"]),
});

const navigationSchema = z.object({
  id: z.enum(["today", "learn", "practice", "progress", "profile"]),
  labelKey: z.string().min(1),
  icon: z.enum(["home", "map", "practice", "progress", "profile"]),
});

const productConfigSchema = z.object({
  brand: z.object({
    name: z.string().min(1),
    fullName: z.string().min(1),
    japaneseName: z.string().min(1),
    description: z.string().min(1),
  }),
  defaultLocale: z.enum(["en", "ja", "he", "ar"]),
  locales: z.array(localeSchema).min(1),
  navigation: z.array(navigationSchema).min(1),
  onboarding: z.object({
    defaultDisplayMode: z.enum(["kana", "furigana", "kanji", "romaji"]),
    experienceOptions: z.array(z.object({
      id: z.string().min(1),
      labelKey: z.string().min(1),
      placementStageId: z.enum(["a0", "a1", "a2", "b1", "b2", "c1", "c2"]),
    })).min(1),
  }),
  learningPolicy: z.object({
    interactionReadyStage: z.literal("b1"),
    defaultDailyMinutes: z.number().int().positive(),
    masteryThreshold: z.number().min(0).max(1),
    reviewRetentionTarget: z.number().min(0).max(1),
    evidenceHalfLifeDays: z.number().int().positive(),
    weeklyStudyDays: z.number().int().positive(),
    dailyPaceOptions: z.array(z.number().int().positive()).min(1),
  }),
  curriculumPolicy: z.object({
    defaultMigrationBatchSize: z.number().int().positive(),
    maxMigrationBatchSize: z.number().int().positive(),
    studioIssuePreviewLimit: z.number().int().positive(),
  }),
  assessmentPolicy: z.object({
    assessorQueuePageSize: z.number().int().positive(),
    rubricScoreOptions: z.array(z.number().min(0).max(1)).min(2),
  }),
  operations: z.object({
    audioRetentionBatchSize: z.number().int().positive(),
  }),
  privacy: z.object({
    voiceConsentVersion: z.string().min(1),
    audioRetentionDays: z.number().int().positive(),
    maxAudioBytes: z.number().int().positive(),
    allowedAudioTypes: z.array(z.string().min(1)).min(1),
    deviceDatabaseName: z.string().min(1),
    onboardingStorageKey: z.string().min(1),
    displayStorageKey: z.string().min(1),
    explanationLocaleStorageKey: z.string().min(1),
  }),
  features: z.object({
    curriculumStudio: z.boolean(),
    liveConversation: z.boolean(),
    offlineLessons: z.boolean(),
    humanAssessment: z.boolean(),
  }),
  theme: z.object({
    background: z.string().min(1),
    themeColor: z.string().min(1),
  }),
});

export const productConfig = productConfigSchema.parse({
  brand: {
    name: "Michi",
    fullName: "Michi Japanese",
    japaneseName: "道",
    description:
      "Practical Japanese for real conversations, built around what you can do.",
  },
  defaultLocale: "en",
  locales: [
    {
      id: "en",
      label: "English",
      nativeLabel: "English",
      direction: "ltr",
      reviewStatus: "reviewed",
    },
    {
      id: "ja",
      label: "Japanese",
      nativeLabel: "日本語",
      direction: "ltr",
      reviewStatus: "draft",
    },
    {
      id: "he",
      label: "Hebrew",
      nativeLabel: "עברית",
      direction: "rtl",
      reviewStatus: "draft",
    },
    {
      id: "ar",
      label: "Arabic",
      nativeLabel: "العربية",
      direction: "rtl",
      reviewStatus: "draft",
    },
  ],
  navigation: [
    { id: "today", labelKey: "nav.today", icon: "home" },
    { id: "learn", labelKey: "nav.learn", icon: "map" },
    { id: "practice", labelKey: "nav.practice", icon: "practice" },
    { id: "progress", labelKey: "nav.progress", icon: "progress" },
    { id: "profile", labelKey: "nav.profile", icon: "profile" },
  ],
  onboarding: {
    defaultDisplayMode: "furigana",
    experienceOptions: [
      { id: "none", labelKey: "onboarding.noExperience", placementStageId: "a0" },
      { id: "some", labelKey: "onboarding.someExperience", placementStageId: "a0" },
      { id: "conversation", labelKey: "onboarding.conversationExperience", placementStageId: "a1" },
      { id: "routine", labelKey: "onboarding.routineExperience", placementStageId: "a2" },
      { id: "sustained", labelKey: "onboarding.sustainedExperience", placementStageId: "b1" },
      { id: "nuanced", labelKey: "onboarding.nuancedExperience", placementStageId: "b2" },
      { id: "expert", labelKey: "onboarding.expertExperience", placementStageId: "c1" },
      { id: "mastery", labelKey: "onboarding.masteryExperience", placementStageId: "c2" },
    ],
  },
  learningPolicy: {
    interactionReadyStage: "b1",
    defaultDailyMinutes: 20,
    masteryThreshold: 0.8,
    reviewRetentionTarget: 0.9,
    evidenceHalfLifeDays: 30,
    weeklyStudyDays: 5,
    dailyPaceOptions: [10, 20, 30],
  },
  curriculumPolicy: {
    defaultMigrationBatchSize: 100,
    maxMigrationBatchSize: 500,
    studioIssuePreviewLimit: 40,
  },
  assessmentPolicy: {
    assessorQueuePageSize: 50,
    rubricScoreOptions: [0, 0.25, 0.5, 0.75, 1],
  },
  operations: {
    audioRetentionBatchSize: 100,
  },
  privacy: {
    voiceConsentVersion: "2026-07-19",
    audioRetentionDays: 30,
    maxAudioBytes: 10_000_000,
    allowedAudioTypes: ["audio/webm", "audio/ogg", "audio/mp4", "audio/mpeg"],
    deviceDatabaseName: "michi-device",
    onboardingStorageKey: "michi.onboarding",
    displayStorageKey: "michi.japanese-display",
    explanationLocaleStorageKey: "michi.explanation-locale",
  },
  features: {
    curriculumStudio: true,
    liveConversation: true,
    offlineLessons: true,
    humanAssessment: true,
  },
  theme: {
    background: "#f4f0e8",
    themeColor: "#173f3a",
  },
});

export type ProductConfig = z.infer<typeof productConfigSchema>;

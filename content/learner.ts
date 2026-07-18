import type { LearnerSnapshot } from "@/domain/types";

export const demoLearner: LearnerSnapshot = {
  displayName: "Learner",
  activeStageId: "a0",
  currentLessonId: "a0-japanese-rhythm",
  weeklyMinutes: 64,
  weeklyTargetMinutes: 100,
  dueReviews: 7,
  completedCanDos: 3,
  skillScores: {
    listening: 0.38,
    speaking: 0.24,
    interaction: 0.27,
    reading: 0.42,
    writing: 0.18,
    vocabulary: 0.46,
    grammar: 0.31,
    kanji: 0.12,
    pronunciation: 0.34,
    register: 0.16,
    pragmatics: 0.28,
  },
};


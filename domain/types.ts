export type Direction = "ltr" | "rtl";

export type LocaleId = "en" | "ja" | "he" | "ar";

export type ViewId = "today" | "learn" | "practice" | "progress" | "profile";

export type StageId = "a0" | "a1" | "a2" | "b1" | "b2" | "c1" | "c2";

export type ActivityStatus = "available" | "active" | "locked" | "complete";

export interface LocaleDefinition {
  id: LocaleId;
  label: string;
  nativeLabel: string;
  direction: Direction;
  reviewStatus: "draft" | "reviewed";
}

export interface NavigationItem {
  id: ViewId;
  labelKey: string;
  icon: "home" | "map" | "practice" | "progress" | "profile";
}

export interface ProficiencyStage {
  id: StageId;
  label: string;
  titleKey: string;
  outcomeKey: string;
  status: ActivityStatus;
  progress: number;
}

export interface ChoiceOption {
  id: string;
  label: string;
}

export interface LessonStep {
  id: string;
  type: "explanation" | "choice" | "production" | "reflection";
  eyebrowKey: string;
  titleKey: string;
  bodyKey: string;
  japanese?: string;
  reading?: string;
  options?: ChoiceOption[];
  correctOptionId?: string;
  modelAnswer?: string;
}

export interface LessonDefinition {
  id: string;
  curriculumNodeId: string;
  stageId: StageId;
  titleKey: string;
  descriptionKey: string;
  durationMinutes: number;
  skillIds: string[];
  steps: LessonStep[];
}

export interface LearnerSnapshot {
  displayName: string;
  activeStageId: StageId;
  currentLessonId: string;
  weeklyMinutes: number;
  weeklyTargetMinutes: number;
  dueReviews: number;
  completedCanDos: number;
  skillScores: Record<string, number>;
}

export interface LearningPlan {
  interfaceLocale: LocaleId;
  activePathId: string;
  placementStageId: StageId;
  dailyMinutes: number;
}

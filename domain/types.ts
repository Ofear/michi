import type { CurriculumVersion, SkillId } from "@/domain/curriculum";
import type { AssessmentDefinition } from "@/domain/assessment";
import type { VersionedConversationScenario } from "@/domain/authored-content";

export type Direction = "ltr" | "rtl";

export type LocaleId = "en" | "ja" | "he" | "ar";

export type ViewId = "today" | "learn" | "practice" | "progress" | "profile";

export type StageId = "a0" | "a1" | "a2" | "b1" | "b2" | "c1" | "c2";

export type JapaneseDisplayMode = "kana" | "furigana" | "kanji" | "romaji";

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
  japanese?: string;
  reading?: string;
  options?: ChoiceOption[];
  correctOptionId?: string;
  modelAnswer?: string;
}

export interface LocalizedLessonStepContent {
  eyebrow: string;
  title: string;
  body: string;
  correctFeedback?: string;
  incorrectFeedback?: string;
}

export interface LocalizedLessonContent {
  title: string;
  description: string;
  completedBody: string;
  steps: Record<string, LocalizedLessonStepContent>;
}

export interface LessonDefinition {
  id: string;
  curriculumNodeId: string;
  stageId: StageId;
  reviewStatus: "draft" | "reviewed";
  localizations: Record<string, LocalizedLessonContent>;
  durationMinutes: number;
  skillIds: SkillId[];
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
  completedCanDoNodeIds: string[];
  skillScores: Record<string, number>;
  nextActivityNodeId: string;
  nextActivityReason: "due-review" | "remediation" | "path-progression";
  nextActivityKind: "lesson" | "review" | "scenario" | "assessment" | "unavailable";
}

export interface LearningPlan {
  interfaceLocale: LocaleId;
  explanationLocale: LocaleId;
  japaneseDisplayMode: JapaneseDisplayMode;
  activePathId: string;
  placementStageId: StageId;
  dailyMinutes: number;
}

export interface SerializedReviewCard {
  due: string;
  stability: number;
  difficulty: number;
  elapsed_days: number;
  scheduled_days: number;
  learning_steps: number;
  reps: number;
  lapses: number;
  state: number;
  last_review?: string | null;
}

export interface ReviewQueueItem {
  contentId: string;
  nodeId: string;
  dueAt: string;
  card: SerializedReviewCard;
}

export type LearnerStateResponse =
  | { state: "uninitialized" }
  | { state: "ready"; curriculumVersionId: string; curriculum: CurriculumVersion; scenarios: VersionedConversationScenario[]; assessments: AssessmentDefinition[]; learner: LearnerSnapshot; currentLesson: LessonDefinition; plan: LearningPlan; reviewQueue: ReviewQueueItem[] };

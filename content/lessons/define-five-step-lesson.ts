import type { SkillId } from "@/domain/curriculum";
import type { ChoiceOption, LessonDefinition, LocalizedLessonStepContent, StageId } from "@/domain/types";

type ExplainedExample = LocalizedLessonStepContent & {
  japanese: string;
  reading: string;
};

type RetrievalStep = LocalizedLessonStepContent & {
  options: ChoiceOption[];
  correctOptionId: string;
};

type ProductionStep = LocalizedLessonStepContent & {
  modelAnswer: string;
};

export type FiveStepLessonInput = {
  id: string;
  curriculumNodeId: string;
  stageId: StageId;
  durationMinutes: number;
  skillIds: SkillId[];
  reviewStatus?: LessonDefinition["reviewStatus"];
  content: {
    title: string;
    description: string;
    completedBody: string;
    input: ExplainedExample;
    notice: ExplainedExample;
    retrieve: RetrievalStep;
    produce: ProductionStep;
    reflect: ExplainedExample;
  };
};

export function defineFiveStepLesson(input: FiveStepLessonInput): LessonDefinition {
  const { content } = input;
  return {
    id: input.id,
    curriculumNodeId: input.curriculumNodeId,
    stageId: input.stageId,
    durationMinutes: input.durationMinutes,
    skillIds: [...new Set(input.skillIds)],
    reviewStatus: input.reviewStatus ?? "draft",
    localizations: {
      en: {
        title: content.title,
        description: content.description,
        completedBody: content.completedBody,
        steps: {
          input: localizedStep(content.input),
          notice: localizedStep(content.notice),
          retrieve: localizedStep(content.retrieve),
          produce: localizedStep(content.produce),
          reflect: localizedStep(content.reflect),
        },
      },
    },
    steps: [
      { id: "input", type: "explanation", japanese: content.input.japanese, reading: content.input.reading },
      { id: "notice", type: "explanation", japanese: content.notice.japanese, reading: content.notice.reading },
      { id: "retrieve", type: "choice", options: content.retrieve.options, correctOptionId: content.retrieve.correctOptionId },
      { id: "produce", type: "production", modelAnswer: content.produce.modelAnswer },
      { id: "reflect", type: "reflection", japanese: content.reflect.japanese, reading: content.reflect.reading },
    ],
  };
}

function localizedStep(step: LocalizedLessonStepContent): LocalizedLessonStepContent {
  return {
    eyebrow: step.eyebrow,
    title: step.title,
    body: step.body,
    correctFeedback: step.correctFeedback,
    incorrectFeedback: step.incorrectFeedback,
  };
}

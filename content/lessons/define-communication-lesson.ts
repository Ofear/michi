import { defineFiveStepLesson } from "@/content/lessons/define-five-step-lesson";
import type { SkillId } from "@/domain/curriculum";
import type { StageId } from "@/domain/types";

export type CommunicationLessonSeed = {
  id: string;
  curriculumNodeId: string;
  stageId: StageId;
  durationMinutes: number;
  skillIds: SkillId[];
  title: string;
  canDo: string;
  input: { japanese: string; reading: string; note: string };
  notice: { japanese: string; reading: string; note: string };
  retrieve: { prompt: string; answer: string; distractors: [string, string] };
  produce: { prompt: string; modelAnswer: string };
  reflect: { japanese: string; reading: string; note: string };
};

export function defineCommunicationLesson(seed: CommunicationLessonSeed) {
  const options = seed.retrieve.distractors.map((label, index) => ({ id: `distractor-${index + 1}`, label }));
  const answerPosition = [...seed.id].reduce((total, character) => total + character.charCodeAt(0), 0) % 3;
  options.splice(answerPosition, 0, { id: "answer", label: seed.retrieve.answer });
  return defineFiveStepLesson({
    id: seed.id,
    curriculumNodeId: seed.curriculumNodeId,
    stageId: seed.stageId,
    durationMinutes: seed.durationMinutes,
    skillIds: seed.skillIds,
    content: {
      title: seed.title,
      description: seed.canDo,
      completedBody: `You added evidence that you can ${lowercaseOpening(seed.canDo)}`,
      input: {
        eyebrow: "Listen in context",
        title: "Meet the useful exchange",
        body: seed.input.note,
        japanese: seed.input.japanese,
        reading: seed.input.reading,
      },
      notice: {
        eyebrow: "Notice the pattern",
        title: "Find the part that carries the meaning",
        body: seed.notice.note,
        japanese: seed.notice.japanese,
        reading: seed.notice.reading,
      },
      retrieve: {
        eyebrow: "Retrieve",
        title: seed.retrieve.prompt,
        body: "Choose the response that completes the practical task.",
        options,
        correctOptionId: "answer",
        correctFeedback: `Correct. ${seed.retrieve.answer} completes this task.`,
        incorrectFeedback: `Use the response that fits the situation: ${seed.retrieve.answer}`,
      },
      produce: {
        eyebrow: "Produce",
        title: seed.produce.prompt,
        body: "Say it aloud first, then write a response you could use in Japan.",
        modelAnswer: seed.produce.modelAnswer,
      },
      reflect: {
        eyebrow: "Use and repair",
        title: "Carry it into an interaction",
        body: seed.reflect.note,
        japanese: seed.reflect.japanese,
        reading: seed.reflect.reading,
      },
    },
  });
}

function lowercaseOpening(value: string): string {
  return value.charAt(0).toLocaleLowerCase("en") + value.slice(1).replace(/[.!?]+$/, "") + ".";
}

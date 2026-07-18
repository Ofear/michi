export const reviewItems = [
  {
    id: "review-small-tsu-kit-te",
    curriculumNodeId: "a0-foundation",
    skillIds: ["reading", "pronunciation"],
    prompt: "きって",
    reading: "kitte",
    answerHelpKey: "views.reviewAnswerHelp",
  },
] as const;

export const conversationScenarios = [
  {
    id: "a0-first-meeting",
    curriculumNodeId: "a0-foundation",
    stageId: "a0",
    durationMinutes: 4,
    mode: "deterministic-fallback",
    turns: [
      {
        id: "coach-introduction",
        speaker: "coach",
        japanese: "はじめまして。田中です。",
        reading: "Hajimemashite. Tanaka desu.",
        help: "Nice to meet you. I’m Tanaka.",
      },
      {
        id: "learner-reply",
        speaker: "learner",
        japanese: "はじめまして。よろしく おねがいします。",
        reading: "Hajimemashite. Yoroshiku onegaishimasu.",
        help: "Nice to meet you.",
      },
    ],
  },
] as const;

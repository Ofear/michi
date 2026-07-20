import { curriculumVersionSchema, type CurriculumNode, type SkillId } from "@/domain/curriculum";
import { goalPathElectives, sharedSyllabus, type SyllabusModule } from "@/content/syllabus";

type StageBlueprint = {
  id: CurriculumNode["stageId"];
  assessmentId: string;
  title: string;
  foundation: string;
  interaction: string;
  scenario: string;
  assessment: string;
  skills: SkillId[];
};

const stageBlueprints: StageBlueprint[] = [
  {
    id: "a0",
    assessmentId: "a0-first-interaction-v1",
    title: "First sounds",
    foundation: "Build a stable sound, kana, greeting, and repair foundation.",
    interaction: "Begin a polite exchange and identify yourself.",
    scenario: "Meet someone for the first time in a quiet café.",
    assessment: "Demonstrate sound timing, kana recognition, and a first exchange.",
    skills: ["listening", "pronunciation", "reading", "interaction"],
  },
  {
    id: "a1",
    assessmentId: "assessment-a1",
    title: "Essential encounters",
    foundation: "Use core sentence patterns, counters, and survival vocabulary.",
    interaction: "Ask and answer short questions with polite forms.",
    scenario: "Order, pay, ask directions, and make a simple request.",
    assessment: "Complete predictable service encounters with clear repair.",
    skills: ["listening", "speaking", "interaction", "vocabulary", "grammar", "pragmatics"],
  },
  {
    id: "a2",
    assessmentId: "assessment-a2",
    title: "Everyday survival",
    foundation: "Connect clauses, describe needs, and understand common public information.",
    interaction: "Maintain short exchanges beyond memorized phrases.",
    scenario: "Handle transport, lodging, shopping, health, and invitations.",
    assessment: "Resolve routine needs and recover from one misunderstanding.",
    skills: ["listening", "speaking", "interaction", "reading", "vocabulary", "grammar", "kanji"],
  },
  {
    id: "b1",
    assessmentId: "japan-interaction-ready-v1",
    title: "Independent interaction",
    foundation: "Narrate experience, explain reasons, and understand everyday connected speech.",
    interaction: "Sustain unscripted conversation and negotiate meaning.",
    scenario: "Solve a disrupted journey, social invitation, meal, and service problem.",
    assessment: "Complete the human-reviewed Japan Interaction Ready assessment.",
    skills: ["listening", "speaking", "interaction", "reading", "writing", "grammar", "register", "pragmatics"],
  },
  {
    id: "b2",
    assessmentId: "assessment-b2",
    title: "Comfort and nuance",
    foundation: "Understand detailed argument and express a supported position.",
    interaction: "Shift register and participate comfortably with native speakers.",
    scenario: "Collaborate at work, discuss news, and navigate nuanced disagreement.",
    assessment: "Demonstrate detailed, spontaneous interaction across registers.",
    skills: ["listening", "speaking", "interaction", "reading", "writing", "kanji", "register", "pragmatics"],
  },
  {
    id: "c1",
    assessmentId: "assessment-c1",
    title: "Professional range",
    foundation: "Interpret implicit meaning and organize complex professional language.",
    interaction: "Present, negotiate, mentor, and repair subtle misalignment.",
    scenario: "Lead a meeting, present a proposal, and handle sensitive feedback.",
    assessment: "Demonstrate flexible professional and academic participation.",
    skills: ["listening", "speaking", "interaction", "reading", "writing", "kanji", "register", "pragmatics"],
  },
  {
    id: "c2",
    assessmentId: "assessment-c2",
    title: "Expert flexibility",
    foundation: "Synthesize dense language and control fine shades of meaning.",
    interaction: "Adapt precisely across specialist, cultural, and high-stakes contexts.",
    scenario: "Mediate expert disagreement and interpret culturally embedded intent.",
    assessment: "Demonstrate precise, effortless-seeming control with human review.",
    skills: ["listening", "speaking", "interaction", "reading", "writing", "vocabulary", "grammar", "kanji", "pronunciation", "register", "pragmatics"],
  },
];

function node(
  stage: StageBlueprint,
  suffix: string,
  type: CurriculumNode["type"],
  outcome: string,
  skills: SkillId[],
  options: Partial<Pick<CurriculumNode, "required" | "durationMinutes" | "scenarioId" | "assessmentId">> = {},
): CurriculumNode {
  return {
    id: `${stage.id}-${suffix}`,
    type,
    stageId: stage.id,
    required: options.required ?? true,
    durationMinutes: options.durationMinutes ?? 18,
    skillIds: skills,
    canDoIds: [`cando-${stage.id}-${suffix}`],
    localizations: {
      en: {
        title: `${stage.title}: ${suffix.replaceAll("-", " ")}`,
        outcome,
      },
    },
    scenarioId: options.scenarioId,
    assessmentId: options.assessmentId,
  };
}

const stageNodes = stageBlueprints.flatMap((stage) => [
  node(stage, "foundation", "lesson", stage.foundation, stage.skills.slice(0, 4), { durationMinutes: 24 }),
  node(stage, "guided-interaction", "exercise", stage.interaction, stage.skills.filter((skill) => ["listening", "speaking", "interaction", "pragmatics"].includes(skill)), { durationMinutes: 20 }),
  node(stage, "real-world-scenario", "scenario", stage.scenario, stage.skills, { durationMinutes: 15, scenarioId: `scenario-${stage.id}` }),
  node(stage, "checkpoint", "checkpoint", `Retrieve and combine the ${stage.title.toLowerCase()} outcomes without prompts.`, stage.skills, { durationMinutes: 20 }),
  node(stage, "remediation", "remediation", `Rebuild weak ${stage.title.toLowerCase()} evidence with alternate explanations and controlled practice.`, stage.skills, { required: false, durationMinutes: 12 }),
  node(
    stage,
    "assessment",
    stage.id === "b1" || stage.id === "c2" ? "human-evaluation" : "assessment",
    stage.assessment,
    stage.skills,
    { durationMinutes: stage.id === "b1" ? 45 : 30, assessmentId: stage.assessmentId },
  ),
]);

const stageEdges = stageBlueprints.flatMap((stage, index) => {
  const prefix = stage.id;
  const stageEdges = [
    { id: `${prefix}-edge-foundation-interaction`, sourceId: `${prefix}-foundation`, targetId: `${prefix}-guided-interaction`, type: "unlocks" as const },
    { id: `${prefix}-edge-interaction-scenario`, sourceId: `${prefix}-guided-interaction`, targetId: `${prefix}-real-world-scenario`, type: "unlocks" as const },
    { id: `${prefix}-edge-scenario-checkpoint`, sourceId: `${prefix}-real-world-scenario`, targetId: `${prefix}-checkpoint`, type: "unlocks" as const },
    { id: `${prefix}-edge-checkpoint-assessment`, sourceId: `${prefix}-checkpoint`, targetId: `${prefix}-assessment`, type: "unlocks" as const },
    { id: `${prefix}-edge-assessment-remediation`, sourceId: `${prefix}-assessment`, targetId: `${prefix}-remediation`, type: "remediates" as const },
    { id: `${prefix}-edge-remediation-assessment`, sourceId: `${prefix}-remediation`, targetId: `${prefix}-assessment`, type: "recommended-after" as const },
  ];

  const nextStage = stageBlueprints[index + 1];
  if (nextStage) {
    stageEdges.push({
      id: `${prefix}-edge-next-stage`,
      sourceId: `${prefix}-assessment`,
      targetId: `${nextStage.id}-foundation`,
      type: "unlocks" as const,
    });
  }
  return stageEdges;
});

const syllabusNodes = sharedSyllabus.map((item) => syllabusNode(item, true));
const electiveNodes = goalPathElectives.map((item) => syllabusNode(item.module, false));
const nodes = [...stageNodes, ...syllabusNodes, ...electiveNodes];

const syllabusEdges = stageBlueprints.flatMap((stage) => {
  const modules = sharedSyllabus.filter((item) => item.stageId === stage.id);
  if (modules.length === 0) return [];
  return [
    { id: `${stage.id}-edge-foundation-syllabus`, sourceId: `${stage.id}-foundation`, targetId: modules[0].id, type: "unlocks" as const },
    ...modules.slice(1).map((item, index) => ({
      id: `${stage.id}-edge-syllabus-${index + 1}`,
      sourceId: modules[index].id,
      targetId: item.id,
      type: "unlocks" as const,
    })),
    { id: `${stage.id}-edge-syllabus-interaction`, sourceId: modules.at(-1)!.id, targetId: `${stage.id}-guided-interaction`, type: "unlocks" as const },
  ];
});

const edges = [...stageEdges, ...syllabusEdges];
const sharedNodeIds = nodes.filter((candidate) => candidate.required).map((candidate) => candidate.id);

function pathNodeIds(pathId: string): string[] {
  return [
    ...sharedNodeIds,
    ...goalPathElectives.filter((item) => item.pathId === pathId).map((item) => item.module.id),
  ];
}

export const canonicalCurriculum = curriculumVersionSchema.parse({
  id: "michi-japanese-canonical",
  version: "1.0.0",
  status: "draft",
  requiredLocales: ["en"],
  entryNodeIds: ["a0-foundation"],
  nodes,
  edges,
  paths: [
    { id: "daily-life", label: "Daily life in Japan", nodeIds: pathNodeIds("daily-life") },
    { id: "travel", label: "Travel and short stays", nodeIds: pathNodeIds("travel") },
    { id: "jlpt", label: "JLPT with interaction", nodeIds: pathNodeIds("jlpt") },
    { id: "business", label: "Japanese for work", nodeIds: pathNodeIds("business") },
    { id: "academic", label: "Academic Japanese", nodeIds: pathNodeIds("academic") },
    { id: "media", label: "Media and culture", nodeIds: pathNodeIds("media") },
  ],
  migrationTargets: {},
});

export const curriculumStageBlueprints = stageBlueprints;

function syllabusNode(item: SyllabusModule, required: boolean): CurriculumNode {
  return {
    id: item.id,
    type: "lesson",
    stageId: item.stageId,
    required,
    durationMinutes: item.durationMinutes,
    skillIds: item.skillIds,
    canDoIds: [`cando-${item.id}`],
    localizations: { en: { title: item.title, outcome: item.outcome } },
  };
}

import type { SkillId } from "@/domain/curriculum";
import type { StageId } from "@/domain/types";

export type SyllabusModule = {
  id: string;
  stageId: StageId;
  title: string;
  outcome: string;
  skillIds: SkillId[];
  durationMinutes: number;
};

const L: SkillId[] = ["listening", "pronunciation"];
const I: SkillId[] = ["speaking", "interaction", "pragmatics"];
const R: SkillId[] = ["reading", "writing", "kanji"];
const G: SkillId[] = ["vocabulary", "grammar"];
const N: SkillId[] = ["register", "pragmatics"];

export const sharedSyllabus: SyllabusModule[] = [
  module("a0", "mora-and-pitch-awareness", "Sound timing and listening posture", "Hear mora timing, long vowels, ん, and small っ without requiring perfect pitch accent.", [...L, "listening"], 35),
  module("a0", "hiragana", "Hiragana for useful language", "Read and write hiragana inside greetings, names, and high-frequency words.", ["reading", "writing", "pronunciation"], 90),
  module("a0", "katakana", "Katakana and borrowed words", "Recognize common katakana patterns and repair unfamiliar loanword pronunciation.", ["reading", "writing", "vocabulary", "pronunciation"], 70),
  module("a0", "greetings", "Greeting and closing an exchange", "Choose a greeting, acknowledge the other person, and close politely.", I, 45),
  module("a0", "identity", "Names, origin, and identity", "Give a simple self-introduction and ask for a name or origin.", [...I, ...G], 55),
  module("a0", "numbers-time", "Numbers, age, and clock time", "Understand and produce basic numbers, age, and clock time with repair.", ["listening", "speaking", "vocabulary"], 65),
  module("a0", "particles-politeness", "The first sentence frame", "Use は, か, の, and です as meaningful interaction tools rather than isolated rules.", ["grammar", "interaction", "pragmatics"], 60),
  module("a0", "repair", "Ask for help understanding", "Signal non-understanding, request repetition, and confirm one key word.", ["listening", "interaction", "pragmatics"], 40),

  module("a1", "routine-verbs", "Routine actions and verb polarity", "Describe present and future routines with polite affirmative and negative verbs.", [...G, "speaking", "listening"], 90),
  module("a1", "adjectives-existence", "People, places, and qualities", "Describe what exists, where it is, and basic qualities using い/な adjectives.", [...G, "speaking", "reading"], 85),
  module("a1", "counters-shopping", "Counters, prices, and shopping", "Ask price and quantity, understand common counters, and complete a purchase.", ["listening", "interaction", "vocabulary", "pragmatics"], 90),
  module("a1", "food-ordering", "Ordering food with constraints", "Order, ask what a dish contains, and make one simple adjustment.", [...I, "listening", "vocabulary"], 80),
  module("a1", "transport-directions", "Transport and directions", "Ask where something is, follow a short route, and confirm a platform or stop.", ["listening", "interaction", "reading", "vocabulary"], 100),
  module("a1", "daily-life", "Home and daily schedule", "Talk about where you live, daily timing, and habitual activities.", ["speaking", "grammar", "vocabulary", "writing"], 80),
  module("a1", "invitations", "Simple invitations and preferences", "Invite, accept, decline softly, and state a preference.", [...I, ...N, "grammar"], 75),
  module("a1", "kanji-messages", "Essential kanji and short messages", "Read common signs and write a short practical message using an initial kanji set.", R, 100),

  module("a2", "te-form-aspect", "Connecting actions and current states", "Use て-forms to connect actions, request, permit, prohibit, and describe ongoing states.", [...G, "interaction"], 120),
  module("a2", "past-narration", "Tell what happened", "Give a time-ordered account of a recent personal event.", ["speaking", "listening", "grammar", "vocabulary"], 110),
  module("a2", "reasons-comparisons", "Reasons, comparisons, and preferences", "Explain a basic reason, compare options, and select one.", ["interaction", "grammar", "vocabulary", "pragmatics"], 100),
  module("a2", "lodging", "Lodging and check-in", "Check in, understand facilities, and resolve a simple room problem.", [...I, "listening", "reading"], 95),
  module("a2", "health", "Health and pharmacy", "Describe symptoms, understand basic instructions, and verify dosage or timing.", ["listening", "interaction", "vocabulary", "reading"], 110),
  module("a2", "public-information", "Signs, notices, and announcements", "Extract actionable meaning from common public notices and announcements.", ["listening", "reading", "kanji", "vocabulary"], 105),
  module("a2", "plans-phone", "Plans, calls, and changes", "Arrange a plan, handle a short phone call, and communicate a change.", ["listening", "speaking", "interaction", "grammar"], 105),
  module("a2", "social-obligations", "Gifts, visits, and social expectations", "Participate in a visit and use culturally appropriate thanks and soft refusals.", [...I, ...N], 90),

  module("b1", "connected-listening", "Connected everyday speech", "Follow the main line of natural everyday speech and request targeted clarification.", ["listening", "interaction", "vocabulary"], 140),
  module("b1", "opinions-reasons", "State and support an opinion", "Express an opinion, provide linked reasons, and respond to a different view.", ["speaking", "interaction", "grammar", "pragmatics"], 130),
  module("b1", "experience-narrative", "Narrate experience with perspective", "Tell a coherent experience and highlight why it mattered.", ["speaking", "listening", "grammar", "vocabulary"], 130),
  module("b1", "conditionals-decisions", "Conditions and practical decisions", "Discuss likely outcomes using conditional forms and choose a course of action.", ["grammar", "interaction", "vocabulary"], 125),
  module("b1", "complex-requests", "Requests, favors, and boundaries", "Make and negotiate a multi-part request while preserving rapport.", [...I, ...N], 120),
  module("b1", "problem-resolution", "Repair a service problem", "Explain a problem, answer follow-up questions, negotiate a solution, and verify it.", ["listening", "speaking", "interaction", "pragmatics"], 140),
  module("b1", "workplace-basics", "Participate in everyday work", "Report progress, ask for clarification, and contribute in a short team exchange.", ["listening", "speaking", "interaction", "register"], 140),
  module("b1", "news-media", "Everyday news and media", "Understand the main point of accessible news and summarize it in plain Japanese.", ["listening", "reading", "speaking", "kanji"], 140),

  module("b2", "modality-nuance", "Stance, modality, and nuance", "Distinguish degrees of certainty, obligation, hearsay, and speaker stance.", ["listening", "grammar", "vocabulary", "pragmatics"], 155),
  module("b2", "register-shifts", "Shift register without losing intent", "Move between casual, polite, and formal language as relationships and settings change.", ["speaking", "interaction", "register", "pragmatics"], 160),
  module("b2", "honorifics", "Operational honorific Japanese", "Understand and use common respectful and humble patterns in real service and work exchanges.", ["listening", "speaking", "grammar", "register"], 165),
  module("b2", "argument", "Build and challenge an argument", "Present supported reasoning, qualify a claim, and challenge respectfully.", ["speaking", "interaction", "reading", "writing"], 160),
  module("b2", "meetings", "Meetings and collaborative decisions", "Enter the floor, clarify, summarize, disagree, and confirm ownership.", ["listening", "speaking", "interaction", "register"], 170),
  module("b2", "abstract-reading", "Read detailed non-fiction", "Track claims, evidence, contrast, and implication in detailed public writing.", ["reading", "kanji", "vocabulary", "grammar"], 180),
  module("b2", "formal-writing", "Structured formal writing", "Write a clear request, explanation, and supported position for a defined reader.", ["writing", "kanji", "grammar", "register"], 180),
  module("b2", "culture-regions", "Regional and cultural variation", "Recognize selected regional features and adapt when cultural assumptions differ.", ["listening", "interaction", "pragmatics", "vocabulary"], 140),

  module("c1", "implicit-meaning", "Implicit meaning and alignment", "Interpret implication, hesitation, omission, and indirect disagreement in context.", ["listening", "interaction", "pragmatics", "register"], 190),
  module("c1", "rhetoric", "Rhetorical organization", "Recognize and produce complex argument structures for expert audiences.", ["reading", "writing", "speaking", "grammar"], 200),
  module("c1", "negotiation", "High-stakes negotiation", "Frame interests, surface constraints, trade concessions, and preserve working relationships.", ["listening", "speaking", "interaction", "register", "pragmatics"], 210),
  module("c1", "presentations", "Professional presentation and questions", "Deliver a structured presentation and handle difficult questions precisely.", ["speaking", "listening", "register", "vocabulary"], 210),
  module("c1", "research", "Academic and research discourse", "Synthesize sources, distinguish evidence from interpretation, and discuss limitations.", ["reading", "writing", "speaking", "kanji"], 220),
  module("c1", "professional-writing", "Professional documents", "Produce concise decisions, proposals, analyses, and sensitive correspondence.", ["writing", "reading", "kanji", "register"], 220),
  module("c1", "facilitation", "Facilitate a complex group", "Balance participation, reframe conflict, and move a group toward a decision.", ["listening", "speaking", "interaction", "pragmatics"], 200),
  module("c1", "idiom-humor", "Idiom, humor, and cultural reference", "Interpret and use selected idiomatic and humorous language without overgeneralizing.", ["listening", "reading", "vocabulary", "pragmatics"], 180),

  module("c2", "fine-semantics", "Fine semantic distinctions", "Choose precisely among near-synonyms, aspectual readings, and stance markers.", ["vocabulary", "grammar", "reading", "writing"], 230),
  module("c2", "dialect-sociolect", "Dialect, sociolect, and identity", "Interpret a wide range of social and regional cues while responding appropriately.", ["listening", "interaction", "register", "pragmatics"], 220),
  module("c2", "literature", "Literary and layered texts", "Interpret voice, ambiguity, intertext, and aesthetic effect in demanding texts.", ["reading", "kanji", "vocabulary", "pragmatics"], 240),
  module("c2", "specialist-discourse", "Specialist discourse transfer", "Acquire and deploy specialist language rapidly from reliable field sources.", ["listening", "speaking", "reading", "writing", "vocabulary"], 240),
  module("c2", "mediation", "Mediate between perspectives", "Reframe culturally and conceptually different positions without flattening meaning.", ["listening", "speaking", "interaction", "pragmatics"], 230),
  module("c2", "crisis-communication", "Crisis and reputational communication", "Communicate precisely under uncertainty, pressure, and asymmetric information.", ["speaking", "writing", "register", "pragmatics"], 220),
  module("c2", "translation-awareness", "Translation and interpretation awareness", "Identify loss, ambiguity, and audience tradeoffs across Japanese and another language.", ["listening", "reading", "writing", "vocabulary"], 220),
  module("c2", "cultural-critique", "Cultural critique and self-correction", "Engage critically with cultural claims, update interpretations, and communicate uncertainty.", ["reading", "speaking", "interaction", "pragmatics"], 210),
];

export const goalPathElectives = [
  elective("travel", "a2", "regional-travel", "Regional travel and disruption", "Handle rerouting, local transport, weather disruption, and rural lodging."),
  elective("travel", "b1", "extended-stay", "Independent extended stay", "Manage local services, relationships, and unexpected problems during a longer stay."),
  elective("daily-life", "a2", "neighborhood", "Neighborhood life", "Use local services, meet neighbors, and understand everyday community notices."),
  elective("daily-life", "b1", "administration", "Everyday administration", "Handle appointments, utilities, delivery, and common municipal interactions."),
  elective("jlpt", "a2", "n4-bridge", "JLPT N4 evidence bridge", "Map communicative evidence to N4 grammar, vocabulary, kanji, reading, and listening coverage."),
  elective("jlpt", "b1", "n3-bridge", "JLPT N3 evidence bridge", "Build timed N3 comprehension while preserving speaking and interaction practice."),
  elective("business", "b1", "team-operations", "Team operations", "Report, escalate, clarify ownership, and participate in routine meetings."),
  elective("business", "b2", "client-leadership", "Client and leadership communication", "Manage proposals, expectations, risk, and formal relationships."),
  elective("academic", "b1", "study-skills", "Study and seminar skills", "Follow lectures, ask academic questions, and summarize a source."),
  elective("academic", "c1", "research-production", "Research production", "Design, present, critique, and revise advanced research communication."),
  elective("media", "b1", "genre-listening", "Genre-based listening", "Adapt listening strategies across drama, variety, documentary, and interviews."),
  elective("media", "b2", "critical-media", "Critical media participation", "Interpret framing, reference, humor, fandom language, and audience stance."),
] as const;

function module(stageId: StageId, id: string, title: string, outcome: string, skillIds: SkillId[], durationMinutes: number): SyllabusModule {
  return { stageId, id: `${stageId}-module-${id}`, title, outcome, skillIds: [...new Set(skillIds)], durationMinutes };
}

function elective(pathId: string, stageId: StageId, id: string, title: string, outcome: string) {
  return { pathId, module: module(stageId, `elective-${id}`, title, outcome, [...I, ...R, ...G], 150) };
}

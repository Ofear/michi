import type { LessonDefinition, ProficiencyStage } from "@/domain/types";
import { proficiencyStages } from "@/content/curriculum-meta";
import { getLessonLocalization } from "@/lib/lesson/localization";
import { a0CapstoneLessons } from "@/content/lessons/a0-capstone";
import { a0HiraganaLessons } from "@/content/lessons/a0-hiragana";
import { a0GreetingIdentityLessons } from "@/content/lessons/a0-greetings-identity";
import { a0KatakanaLessons } from "@/content/lessons/a0-katakana";
import { a0MoraLessons } from "@/content/lessons/a0-mora";
import { a0NumberGrammarRepairLessons } from "@/content/lessons/a0-numbers-grammar-repair";
import { a1DailyInvitationLessons } from "@/content/lessons/a1-daily-invitations";
import { a1FoundationRoutineLessons } from "@/content/lessons/a1-foundations-routines";
import { a1LiteracyCapstoneLessons } from "@/content/lessons/a1-literacy-capstone";
import { a1ServiceTravelLessons } from "@/content/lessons/a1-service-travel";
import { a2CapstoneLessons } from "@/content/lessons/a2-capstone";
import { a2GrammarNarrationLessons } from "@/content/lessons/a2-grammar-narration";
import { a2HealthPublicInformationLessons } from "@/content/lessons/a2-health-public-information";
import { a2NeighborhoodLessons } from "@/content/lessons/a2-elective-neighborhood";
import { a2N4BridgeLessons } from "@/content/lessons/a2-elective-n4-bridge";
import { a2PlansSocialLessons } from "@/content/lessons/a2-plans-social";
import { a2ReasonsLodgingLessons } from "@/content/lessons/a2-reasons-lodging";
import { a2RegionalTravelLessons } from "@/content/lessons/a2-elective-regional-travel";
import { b1AdministrationLessons } from "@/content/lessons/b1-elective-administration";
import { b1CapstoneLessons } from "@/content/lessons/b1-capstone";
import { b1ExtendedStayLessons } from "@/content/lessons/b1-elective-extended-stay";
import { b1GenreListeningLessons } from "@/content/lessons/b1-elective-genre-listening";
import { b1ListeningOpinionLessons } from "@/content/lessons/b1-listening-opinions";
import { b1N3BridgeLessons } from "@/content/lessons/b1-elective-n3-bridge";
import { b1NarrativeDecisionLessons } from "@/content/lessons/b1-narrative-decisions";
import { b1RequestProblemLessons } from "@/content/lessons/b1-requests-problems";
import { b1StudySkillLessons } from "@/content/lessons/b1-elective-study-skills";
import { b1TeamOperationsLessons } from "@/content/lessons/b1-elective-team-operations";
import { b1WorkNewsLessons } from "@/content/lessons/b1-work-news";
import { b2CapstoneLessons } from "@/content/lessons/b2-capstone";
import { b2ClientLeadershipLessons } from "@/content/lessons/b2-elective-client-leadership";
import { b2CriticalMediaLessons } from "@/content/lessons/b2-elective-critical-media";
import { b2HonorificArgumentLessons } from "@/content/lessons/b2-honorific-argument";
import { b2MeetingReadingLessons } from "@/content/lessons/b2-meetings-reading";
import { b2NuanceRegisterLessons } from "@/content/lessons/b2-nuance-register";
import { b2WritingCultureLessons } from "@/content/lessons/b2-writing-culture";
import { c1CapstoneLessons } from "@/content/lessons/c1-capstone";
import { c1ResearchProductionLessons } from "@/content/lessons/c1-elective-research-production";
import { c1FacilitationIdiomLessons } from "@/content/lessons/c1-facilitation-idiom";
import { c1ImplicitRhetoricLessons } from "@/content/lessons/c1-implicit-rhetoric";
import { c1NegotiationPresentationLessons } from "@/content/lessons/c1-negotiation-presentations";
import { c1ResearchWritingLessons } from "@/content/lessons/c1-research-writing";
import { c2CapstoneLessons } from "@/content/lessons/c2-capstone";
import { c2LiteratureSpecialistLessons } from "@/content/lessons/c2-literature-specialist";
import { c2MediationCrisisLessons } from "@/content/lessons/c2-mediation-crisis";
import { c2SemanticsDialectLessons } from "@/content/lessons/c2-semantics-dialect";
import { c2TranslationCritiqueLessons } from "@/content/lessons/c2-translation-critique";

export { proficiencyStages, getLessonLocalization };

export const lessons: LessonDefinition[] = [
  {
    id: "a0-japanese-rhythm",
    curriculumNodeId: "a0-foundation",
    stageId: "a0",
    reviewStatus: "draft",
    localizations: {
      en: {
        title: "Hear the rhythm before the words",
        description: "Learn how Japanese timing works, then recognize a sound contrast that changes meaning.",
        completedBody: "You added evidence for listening and kana recognition. Your next review will adapt to this result.",
        steps: {
          "mora-foundation": { eyebrow: "Listen first", title: "Japanese has a steady pulse", body: "Japanese rhythm is organized into small timing units called morae. Long vowels, ん, and a small っ each take time." },
          "small-tsu": { eyebrow: "Notice the pause", title: "A small っ holds the next sound", body: "Compare きて (kite, ‘come’) and きって (kitte, ‘stamp’). The second has a brief held moment before て." },
          "small-tsu-check": { eyebrow: "Your turn", title: "Which form means ‘stamp’ — kitte?", body: "Choose the Japanese spelling with the held consonant.", correctFeedback: "That’s it. The held consonant creates a short pause before て.", incorrectFeedback: "Listen for the tiny pause. Choose the form with the small っ." },
          "rhythm-production": { eyebrow: "Produce it", title: "Write the phrase from memory", body: "Write the Japanese phrase meaning ‘slowly, clearly.’ Use kana or kanji; the goal is active recall." },
          "rhythm-reflection": { eyebrow: "Make it useful", title: "Carry the pulse into your next conversation", body: "You do not need perfect pitch. Aim for clear timing, listen again, and repair the word when needed." },
        },
      },
    },
    durationMinutes: 12,
    skillIds: ["listening", "pronunciation", "reading"],
    steps: [
      {
        id: "mora-foundation",
        type: "explanation",
        japanese: "に・ほ・ん・ご",
        reading: "ni · ho · n · go",
      },
      {
        id: "small-tsu",
        type: "explanation",
        japanese: "きて　｜　きって",
        reading: "kite  |  kitte",
      },
      {
        id: "small-tsu-check",
        type: "choice",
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
        modelAnswer: "ゆっくり、はっきり。",
      },
      {
        id: "rhythm-reflection",
        type: "reflection",
        japanese: "ゆっくり、はっきり。",
        reading: "Slowly, clearly.",
      },
    ],
  },
  {
    id: "a0-long-vowels-and-n",
    curriculumNodeId: "a0-foundation",
    stageId: "a0",
    reviewStatus: "draft",
    localizations: {
      en: {
        title: "Keep every sound beat clear",
        description: "Hear a long vowel and final ん as full timing units, then produce the contrast from memory.",
        completedBody: "You added evidence for hearing long vowels and final ん. Both sound-timing lessons now complete the A0 foundation node.",
        steps: {
          "long-vowel-beat": { eyebrow: "Hear the extra beat", title: "A long vowel changes the word", body: "Compare おばさん (aunt) and おばあさん (grandmother). The extra あ has its own beat; do not rush across it." },
          "final-n-beat": { eyebrow: "Keep ん audible", title: "Final ん also takes one beat", body: "In にほん, ん is not attached invisibly to ほ. Count に・ほ・ん as three clear timing units." },
          "long-vowel-check": { eyebrow: "Retrieve the contrast", title: "Which form means ‘grandmother’ — obaasan?", body: "Choose the spelling with the extra vowel beat.", correctFeedback: "Correct. The second あ marks the extra beat in おばあさん.", incorrectFeedback: "Look for おば plus a second あ before さん: おばあさん." },
          "long-vowel-production": { eyebrow: "Produce it", title: "Write ‘grandmother’ from memory", body: "Write the full word in hiragana and keep both あ characters." },
          "long-vowel-reflection": { eyebrow: "Use it in a sentence", title: "Carry the timing into connected speech", body: "The long vowel keeps its beat even before です. Clarity matters more than speed." },
        },
      },
    },
    durationMinutes: 12,
    skillIds: ["listening", "pronunciation", "reading"],
    steps: [
      {
        id: "long-vowel-beat",
        type: "explanation",
        japanese: "おばさん　｜　おばあさん",
        reading: "obasan  |  obaasan",
      },
      {
        id: "final-n-beat",
        type: "explanation",
        japanese: "に・ほ・ん",
        reading: "ni · ho · n",
      },
      {
        id: "long-vowel-check",
        type: "choice",
        options: [
          { id: "aunt", label: "おばさん" },
          { id: "grandmother", label: "おばあさん" },
          { id: "grandfather", label: "おじいさん" },
        ],
        correctOptionId: "grandmother",
      },
      {
        id: "long-vowel-production",
        type: "production",
        modelAnswer: "おばあさん",
      },
      {
        id: "long-vowel-reflection",
        type: "reflection",
        japanese: "おばあさんです。",
        reading: "Obaasan desu.",
      },
    ],
  },
  ...a0MoraLessons,
  ...a0HiraganaLessons,
  ...a0KatakanaLessons,
  ...a0GreetingIdentityLessons,
  ...a0NumberGrammarRepairLessons,
  ...a0CapstoneLessons,
  ...a1FoundationRoutineLessons,
  ...a1ServiceTravelLessons,
  ...a1DailyInvitationLessons,
  ...a1LiteracyCapstoneLessons,
  ...a2GrammarNarrationLessons,
  ...a2ReasonsLodgingLessons,
  ...a2HealthPublicInformationLessons,
  ...a2PlansSocialLessons,
  ...a2RegionalTravelLessons,
  ...a2NeighborhoodLessons,
  ...a2N4BridgeLessons,
  ...a2CapstoneLessons,
  ...b1ListeningOpinionLessons,
  ...b1NarrativeDecisionLessons,
  ...b1RequestProblemLessons,
  ...b1WorkNewsLessons,
  ...b1ExtendedStayLessons,
  ...b1AdministrationLessons,
  ...b1N3BridgeLessons,
  ...b1TeamOperationsLessons,
  ...b1StudySkillLessons,
  ...b1GenreListeningLessons,
  ...b1CapstoneLessons,
  ...b2NuanceRegisterLessons,
  ...b2HonorificArgumentLessons,
  ...b2MeetingReadingLessons,
  ...b2WritingCultureLessons,
  ...b2ClientLeadershipLessons,
  ...b2CriticalMediaLessons,
  ...b2CapstoneLessons,
  ...c1ImplicitRhetoricLessons,
  ...c1NegotiationPresentationLessons,
  ...c1ResearchWritingLessons,
  ...c1FacilitationIdiomLessons,
  ...c1ResearchProductionLessons,
  ...c1CapstoneLessons,
  ...c2SemanticsDialectLessons,
  ...c2LiteratureSpecialistLessons,
  ...c2MediationCrisisLessons,
  ...c2TranslationCritiqueLessons,
  ...c2CapstoneLessons,
  {
    id: "a1-essential-encounter",
    curriculumNodeId: "a1-foundation",
    stageId: "a1",
    reviewStatus: "draft",
    localizations: {
      en: {
        title: "Make a clear first request",
        description: "Open politely, ask for one item, and confirm that you understood the response.",
        completedBody: "You added evidence for making and confirming a polite request. The result now contributes to your A1 foundation.",
        steps: {
          "service-opening": { eyebrow: "Open the exchange", title: "Get attention without sounding abrupt", body: "すみません opens a polite service exchange. おねがいします turns what follows into a courteous request." },
          "quantity-choice": { eyebrow: "Choose the useful request", title: "How do you ask for one item?", body: "Choose the phrase that combines the general counter ひとつ with a polite request.", correctFeedback: "Correct. ひとつ states one general item, and おねがいします makes the request polite.", incorrectFeedback: "Choose the phrase that includes both ひとつ for one item and おねがいします for a polite request." },
          "confirmation": { eyebrow: "Use it", title: "Make the request yourself", body: "Write what you would say to request one item politely. A natural answer can vary." },
          "confirmation-reflection": { eyebrow: "Confirm", title: "Listen for the confirmation", body: "The staff member repeats the quantity with ですね. A short はい confirms that the shared understanding is correct." },
        },
      },
    },
    durationMinutes: 15,
    skillIds: ["listening", "speaking", "interaction", "pragmatics"],
    steps: [
      {
        id: "service-opening",
        type: "explanation",
        japanese: "すみません。おねがいします。",
        reading: "Sumimasen. Onegaishimasu.",
      },
      {
        id: "quantity-choice",
        type: "choice",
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
        modelAnswer: "ひとつ おねがいします。",
      },
      {
        id: "confirmation-reflection",
        type: "reflection",
        japanese: "はい、ひとつですね。",
        reading: "Hai, hitotsu desu ne.",
      },
    ],
  },
];

export function getLessonsByNodeId(curriculumNodeId: string): LessonDefinition[] {
  return lessons.filter((lesson) => lesson.curriculumNodeId === curriculumNodeId);
}

export function getLessonById(lessonId: string): LessonDefinition {
  const lesson = lessons.find((candidate) => candidate.id === lessonId);
  if (!lesson) {
    throw new Error(`Unknown lesson: ${lessonId}`);
  }
  return lesson;
}

export function getStarterLessonId(stageId: ProficiencyStage["id"]): string {
  return lessons.find((lesson) => lesson.curriculumNodeId === `${stageId}-foundation`)?.id
    ?? lessons.find((lesson) => lesson.stageId === stageId)?.id
    ?? lessons[0].id;
}

"use client";

import {
  BarChart3,
  BookOpen,
  ChevronRight,
  CircleUserRound,
  Clock3,
  ClipboardCheck,
  Gauge,
  Headphones,
  Home,
  Languages,
  LockKeyhole,
  Map,
  MessageCircleMore,
  Mic2,
  Settings2,
  Sparkles,
  Volume2,
} from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState, type ComponentType, type CSSProperties, type ReactNode } from "react";
import { LocaleProvider, useLocale, useMichiTranslation } from "@/components/locale-provider";
import { ExplanationLocaleProvider, useExplanationLocale } from "@/components/explanation-locale-provider";
import { JapaneseDisplayProvider, JapaneseText, japaneseDisplayModes, useJapaneseDisplay } from "@/components/japanese-display";
import { LearnerProvider, useLearner } from "@/components/learner-provider";
import { LessonRunner } from "@/components/lesson-runner";
import { Onboarding } from "@/components/onboarding";
import { productConfig } from "@/config/product";
import { getAssessmentById, getAssessmentLocalization } from "@/content/assessments";
import { proficiencyStages } from "@/content/curriculum-meta";
import { selectConversationScenario, selectReviewItem } from "@/content/practice";
import type { AssessmentDefinition } from "@/domain/assessment";
import type { CurriculumNode } from "@/domain/curriculum";
import type { LearnerStateResponse, LessonDefinition, NavigationItem, ViewId } from "@/domain/types";
import {
  assessmentEvidenceResponseSchema,
  assessmentReviewResponseSchema,
  assessmentSubmissionsResponseSchema,
  audioUploadResponseSchema,
  isAssessmentEvidenceComplete,
  type AssessmentEvidence,
} from "@/lib/assessment/client-contract";
import { selectStageAssessment } from "@/lib/assessment/selection";
import { readApiErrorKey } from "@/lib/http/client-error";
import { learnerPersistenceWarningEvent, learnerStateInvalidatedEvent } from "@/lib/learner/client-state";
import { getLessonLocalization } from "@/lib/lesson/localization";
import type { ConnectedVoiceRoom } from "@/lib/voice/livekit-client";

const navigationIcons: Record<NavigationItem["icon"], ComponentType<{ size?: number; "aria-hidden"?: boolean | "true" }>> = {
  home: Home,
  map: Map,
  practice: BookOpen,
  progress: BarChart3,
  profile: CircleUserRound,
};

export function MichiApp({ initialLearnerState = { state: "uninitialized" } }: { initialLearnerState?: LearnerStateResponse }) {
  const initialPlan = initialLearnerState.state === "ready" ? initialLearnerState.plan : null;
  return (
    <LocaleProvider initialLocale={initialPlan?.interfaceLocale}>
      <ExplanationLocaleProvider initialLocale={initialPlan?.explanationLocale}>
        <JapaneseDisplayProvider initialMode={initialPlan?.japaneseDisplayMode}>
          <LearnerProvider initialState={initialLearnerState}><MichiExperience /></LearnerProvider>
        </JapaneseDisplayProvider>
      </ExplanationLocaleProvider>
    </LocaleProvider>
  );
}

function MichiExperience() {
  const t = useMichiTranslation();
  const { locale, setLocale } = useLocale();
  const {
    learner,
    curriculumVersionId,
    curriculum,
    currentLesson,
    plan,
    isReadyForOnboarding,
    persistenceNoticeKey,
    dismissPersistenceNotice,
    savePlan,
    refreshLearner,
  } = useLearner();
  const reduceMotion = useReducedMotion();
  const [activeView, setActiveView] = useState<ViewId>("today");
  const [lessonOpen, setLessonOpen] = useState(false);
  const [lessonCompleted, setLessonCompleted] = useState(false);
  const [practiceState, setPracticeState] = useState<"idle" | "review" | "conversation">("idle");
  const [onboardingRequested, setOnboardingRequested] = useState(false);
  const activePath = curriculum.paths.find((path) => path.id === plan?.activePathId);
  const onboardingOpen = onboardingRequested || (isReadyForOnboarding && !plan);
  const changeInterfaceLocale = (nextLocale: typeof locale) => {
    setLocale(nextLocale);
    if (plan) void savePlan({ ...plan, interfaceLocale: nextLocale });
  };
  const startNextActivity = () => {
    if (learner.nextActivityKind === "lesson") setLessonOpen(true);
    if (learner.nextActivityKind === "review") {
      setPracticeState("review");
      setActiveView("practice");
    }
    if (learner.nextActivityKind === "scenario") {
      setPracticeState("conversation");
      setActiveView("practice");
    }
    if (learner.nextActivityKind === "assessment") setActiveView("progress");
  };

  return (
    <div className="app-shell">
      <a className="skip-link" href="#main-content">{t("common.skipToContent")}</a>
      <aside className="sidebar">
        <Brand />
        <nav className="sidebar__nav" aria-label={t("common.desktopNavigation")}>
          {productConfig.navigation.map((item) => (
            <NavigationButton item={item} activeView={activeView} onSelect={setActiveView} key={item.id} />
          ))}
        </nav>
        <div className="sidebar__destination">
          <span className="destination-mark">{productConfig.learningPolicy.interactionReadyStage.toUpperCase()}</span>
          <div><strong>{t("dashboard.interactionReady")}</strong><span>{t("dashboard.interactionReadyBody")}</span></div>
        </div>
        <div className="sidebar__profile">
          <div className="avatar" aria-hidden="true">{learner.displayName.slice(0, 1).toUpperCase()}</div>
          <div><strong>{learner.displayName}</strong><span>{activePath?.label ?? t("dashboard.pathLabel")}</span></div>
          <Settings2 aria-hidden="true" size={18} />
        </div>
      </aside>

      <header className="mobile-header">
        <Brand />
        <label className="compact-locale">
          <Languages aria-hidden="true" size={17} />
          <span className="sr-only">{t("views.languageLabel")}</span>
          <select value={locale} onChange={(event) => changeInterfaceLocale(event.target.value as typeof locale)}>
            {productConfig.locales.map((candidate) => <option value={candidate.id} key={candidate.id}>{candidate.nativeLabel}</option>)}
          </select>
        </label>
      </header>

      <main id="main-content" className="main-content">
        {persistenceNoticeKey ? (
          <div className="persistence-notice" role="status" aria-live="polite">
            <p>{t(persistenceNoticeKey)}</p>
            <div>
              {persistenceNoticeKey !== "errors.progressNotSaved" ? <button className="text-button" type="button" onClick={() => void refreshLearner()}>{t("common.retry")}</button> : null}
              <button className="text-button" type="button" onClick={dismissPersistenceNotice}>{t("common.dismiss")}</button>
            </div>
          </div>
        ) : null}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeView}
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? undefined : { opacity: 0, y: -5 }}
            transition={{ duration: 0.2 }}
          >
            {activeView === "today" && currentLesson ? (
              <TodayView
                lesson={currentLesson}
                lessonCompleted={lessonCompleted}
                onStartActivity={startNextActivity}
                onNavigate={setActiveView}
                onPractice={setPracticeState}
              />
            ) : null}
            {activeView === "today" && !currentLesson ? <PageHeader title={t("views.lessonLoadingTitle")} body={t("views.lessonLoadingBody")} /> : null}
            {activeView === "learn" ? <LearnView onStartLesson={() => setLessonOpen(true)} /> : null}
            {activeView === "practice" ? <PracticeView state={practiceState} onStateChange={setPracticeState} /> : null}
            {activeView === "progress" ? <ProgressView /> : null}
            {activeView === "profile" ? <ProfileView onOpenOnboarding={() => setOnboardingRequested(true)} /> : null}
          </motion.div>
        </AnimatePresence>
      </main>

      <nav className="mobile-nav" aria-label={t("common.mobileNavigation")}>
        {productConfig.navigation.map((item) => (
          <NavigationButton item={item} activeView={activeView} onSelect={setActiveView} key={item.id} />
        ))}
      </nav>

      {lessonOpen && currentLesson ? (
        <LessonRunner
          lesson={currentLesson}
          onClose={() => setLessonOpen(false)}
          onAnswer={(result) => void recordLearningEvent(curriculumVersionId, "answer-recorded", currentLesson.curriculumNodeId, { ...result, lessonId: currentLesson.id })}
          onComplete={() => { setLessonCompleted(true); void recordLearningEvent(curriculumVersionId, "lesson-completed", currentLesson.curriculumNodeId, { lessonId: currentLesson.id, skillIds: currentLesson.skillIds }); }}
        />
      ) : null}
      {onboardingOpen ? <Onboarding curriculum={curriculum} initialPlan={plan} onClose={() => setOnboardingRequested(false)} onComplete={(result) => { void savePlan(result); setOnboardingRequested(false); }} /> : null}
    </div>
  );
}

function Brand() {
  return (
    <div className="brand" aria-label={productConfig.brand.fullName}>
      <span className="brand__mark" lang="ja">{productConfig.brand.japaneseName}</span>
      <span className="brand__name">{productConfig.brand.name}</span>
    </div>
  );
}

function NavigationButton({ item, activeView, onSelect }: { item: NavigationItem; activeView: ViewId; onSelect: (view: ViewId) => void }) {
  const t = useMichiTranslation();
  const Icon = navigationIcons[item.icon];
  return (
    <button className="nav-button" data-active={activeView === item.id} type="button" onClick={() => onSelect(item.id)} aria-current={activeView === item.id ? "page" : undefined}>
      <Icon aria-hidden="true" size={20} />
      <span>{t(item.labelKey)}</span>
    </button>
  );
}

function PageHeader({ eyebrow, title, body, action }: { eyebrow?: string; title: string; body: string; action?: ReactNode }) {
  return (
    <header className="page-header">
      <div>{eyebrow ? <span className="eyebrow">{eyebrow}</span> : null}<h1>{title}</h1><p>{body}</p></div>
      {action}
    </header>
  );
}

function TodayView({ lesson, lessonCompleted, onStartActivity, onNavigate, onPractice }: { lesson: LessonDefinition; lessonCompleted: boolean; onStartActivity: () => void; onNavigate: (view: ViewId) => void; onPractice: (state: "review" | "conversation") => void }) {
  const t = useMichiTranslation();
  const { locale, setLocale } = useLocale();
  const { learner, curriculum, scenarios, assessments, plan, savePlan } = useLearner();
  const { explanationLocale } = useExplanationLocale();
  const lessonContent = getLessonLocalization(lesson, explanationLocale, productConfig.defaultLocale);
  const activePath = curriculum.paths.find((path) => path.id === plan?.activePathId);
  const activeStage = proficiencyStages.find((stage) => stage.id === learner.activeStageId) ?? proficiencyStages[0];
  const activeNode = curriculum.nodes.find((node) => node.id === learner.nextActivityNodeId);
  const scenario = selectConversationScenario(learner.activeStageId, scenarios);
  const scenarioContent = scenario.localizations[explanationLocale] ?? scenario.localizations[productConfig.defaultLocale] ?? Object.values(scenario.localizations)[0];
  const selectedAssessment = activeNode?.assessmentId ? getAssessmentById(activeNode.assessmentId, assessments) : undefined;
  const selectedAssessmentContent = selectedAssessment
    ? getAssessmentLocalization(selectedAssessment, explanationLocale)
    : undefined;
  const canDoOutcome = activeNode?.localizations[locale]?.outcome
    ?? activeNode?.localizations[productConfig.defaultLocale]?.outcome
    ?? t("dashboard.canDoBody");
  const nextTitle = learner.nextActivityKind === "lesson"
    ? lessonContent.title
    : learner.nextActivityKind === "review"
      ? t("views.reviewNow")
      : learner.nextActivityKind === "scenario"
        ? scenarioContent.title
        : learner.nextActivityKind === "assessment"
          ? selectedAssessmentContent?.title ?? t("views.stageAssessmentTitle", { stage: (activeNode?.stageId ?? lesson.stageId).toUpperCase() })
          : activeNode?.localizations[locale]?.title
            ?? activeNode?.localizations[productConfig.defaultLocale]?.title
            ?? t("dashboard.contentUnavailable");
  const nextDescription = learner.nextActivityKind === "lesson"
    ? lessonContent.description
    : learner.nextActivityKind === "review"
      ? t("views.adaptiveItemMeta", { count: learner.dueReviews, minutes: 6 })
      : learner.nextActivityKind === "scenario"
        ? scenarioContent.description
        : learner.nextActivityKind === "assessment"
          ? canDoOutcome
          : canDoOutcome;
  const nextStage = activeNode?.stageId ?? lesson.stageId;
  const nextDuration = learner.nextActivityKind === "lesson"
    ? lesson.durationMinutes
    : activeNode?.durationMinutes ?? lesson.durationMinutes;
  const nextSkillIds = learner.nextActivityKind === "lesson"
    ? lesson.skillIds
    : activeNode?.skillIds ?? lesson.skillIds;
  const nextActionLabel = learner.nextActivityKind === "assessment"
    ? t("dashboard.assessmentAction")
    : learner.nextActivityKind === "scenario"
      ? t("dashboard.conversationAction")
      : learner.nextActivityKind === "unavailable"
        ? t("dashboard.contentUnavailable")
        : lessonCompleted && learner.nextActivityKind === "lesson"
          ? t("common.complete")
          : t("common.continue");
  const weeklyProgress = Math.min(learner.weeklyMinutes / learner.weeklyTargetMinutes, 1);
  const formattedDate = new Intl.DateTimeFormat(locale, { weekday: "long", month: "long", day: "numeric" }).format(new Date());

  return (
    <>
      <PageHeader
        eyebrow={formattedDate}
        title={t("dashboard.greeting", { name: learner.displayName })}
        body={t("dashboard.subheading")}
        action={
          <label className="locale-select">
            <Languages aria-hidden="true" size={18} />
            <span className="sr-only">{t("views.languageLabel")}</span>
            <select value={locale} onChange={(event) => {
              const nextLocale = event.target.value as typeof locale;
              setLocale(nextLocale);
              if (plan) void savePlan({ ...plan, interfaceLocale: nextLocale });
            }}>
              {productConfig.locales.map((candidate) => <option value={candidate.id} key={candidate.id}>{candidate.nativeLabel}</option>)}
            </select>
          </label>
        }
      />

      <section className="dashboard-grid" aria-label={t("dashboard.todayLabel")}>
        <article className="focus-card">
          <div className="focus-card__content">
            <div className="focus-card__meta"><span className="eyebrow eyebrow--light">{t("dashboard.focusLabel")}</span><span>{activePath?.label ?? t("dashboard.pathLabel")}</span></div>
            <h2>{nextTitle}</h2>
            <p>{nextDescription}</p>
            <div className="lesson-facts">
              <span><Clock3 aria-hidden="true" size={16} />{t(learner.nextActivityKind === "lesson" ? "dashboard.lessonMeta" : "dashboard.activityMeta", { stage: nextStage.toUpperCase(), minutes: nextDuration })}</span>
              <span><Headphones aria-hidden="true" size={16} />{nextSkillIds.map((skill) => t(`skills.${skill}`)).join(" · ")}</span>
            </div>
            <button className="primary-button primary-button--paper" type="button" onClick={onStartActivity} disabled={learner.nextActivityKind === "unavailable"}>
              {nextActionLabel}
              <ChevronRight aria-hidden="true" size={18} />
            </button>
          </div>
          <div className="focus-card__visual" aria-hidden="true">
            <span className="kana kana--one">き</span><span className="kana kana--two">っ</span><span className="kana kana--three">て</span>
            <div className="pulse-line"><i /><i /><i /><i /></div>
          </div>
        </article>

        <article className="metric-card metric-card--weekly">
          <div className="metric-card__header"><span>{t("dashboard.weeklyRhythm")}</span><Sparkles aria-hidden="true" size={18} /></div>
          <div className="ring" style={{ "--progress": `${weeklyProgress * 360}deg` } as CSSProperties}><div><strong>{learner.weeklyMinutes}</strong><span>{t("common.minuteShort")}</span></div></div>
          <p>{t("dashboard.weeklyProgress", { current: learner.weeklyMinutes, target: learner.weeklyTargetMinutes })}</p>
        </article>

        <article className="metric-card metric-card--reviews">
          <div className="metric-card__header"><span>{t("dashboard.dueReviews")}</span><BookOpen aria-hidden="true" size={18} /></div>
          <strong className="large-number">{learner.dueReviews}</strong>
          <button className="text-button" type="button" onClick={() => { onPractice("review"); onNavigate("practice"); }}>{t("dashboard.reviewAction", { count: learner.dueReviews })}<ChevronRight aria-hidden="true" size={16} /></button>
        </article>

        <article className="conversation-card">
          <div className="conversation-card__icon"><Mic2 aria-hidden="true" /></div>
          <div><span className="eyebrow">{t("dashboard.guidedSpeaking")}</span><h2>{scenarioContent.title}</h2><p>{scenarioContent.description}</p></div>
          <button className="secondary-button" type="button" onClick={() => { onPractice("conversation"); onNavigate("practice"); }}>{t("dashboard.conversationAction")}<ChevronRight aria-hidden="true" size={18} /></button>
        </article>

        <article className="cando-card">
          <div className="cando-card__top"><span className="stage-chip">{activeStage.label}</span><span>{t("dashboard.canDoTitle")}</span></div>
          <blockquote>{canDoOutcome}</blockquote>
          <div className="cando-card__footer"><span>{t("dashboard.demonstratedOutcomes", { count: learner.completedCanDos })}</span><button className="text-button" type="button" onClick={() => onNavigate("progress")}>{t("nav.progress")}<ChevronRight aria-hidden="true" size={16} /></button></div>
        </article>
      </section>
    </>
  );
}

function LearnView({ onStartLesson }: { onStartLesson: () => void }) {
  const t = useMichiTranslation();
  const { learner, curriculum } = useLearner();
  const activeStageIndex = proficiencyStages.findIndex((stage) => stage.id === learner.activeStageId);
  return (
    <>
      <PageHeader title={t("views.learnTitle")} body={t("views.learnBody")} />
      <section className="stage-list">
        {proficiencyStages.map((stage, index) => {
          const status = index < activeStageIndex ? "complete" : index === activeStageIndex ? "active" : "locked";
          return (
          <article className="stage-card" data-status={status} key={stage.id}>
            <div className="stage-card__rail"><span>{stage.label}</span>{index < proficiencyStages.length - 1 ? <i /> : null}</div>
            <div className="stage-card__content"><div><h2>{t(stage.titleKey)}</h2><p>{t(stage.outcomeKey)}</p><small>{t("views.moduleCount", { count: curriculum.nodes.filter((node) => node.stageId === stage.id).length })}</small></div><div className="stage-card__action">{status === "active" ? <button className="secondary-button" type="button" onClick={onStartLesson}>{t("common.continue")}<ChevronRight aria-hidden="true" size={17} /></button> : status === "locked" ? <LockKeyhole aria-label={t("common.locked")} size={19} /> : <span className="stage-chip">{t("common.complete")}</span>}</div></div>
          </article>
          );
        })}
      </section>
    </>
  );
}

function PracticeView({ state, onStateChange }: { state: "idle" | "review" | "conversation"; onStateChange: (state: "idle" | "review" | "conversation") => void }) {
  const t = useMichiTranslation();
  const { learner, scenarios } = useLearner();
  const scenario = selectConversationScenario(learner.activeStageId, scenarios);
  return (
    <>
      <PageHeader title={t("views.practiceTitle")} body={t("views.practiceBody")} />
      {state === "idle" ? (
        <section className="practice-grid">
          <button className="practice-option" type="button" onClick={() => onStateChange("review")}><BookOpen aria-hidden="true" /><span><strong>{t("views.reviewNow")}</strong><small>{t("views.adaptiveItemMeta", { count: learner.dueReviews, minutes: 6 })}</small></span><ChevronRight aria-hidden="true" /></button>
          <button className="practice-option" type="button" onClick={() => onStateChange("conversation")}><MessageCircleMore aria-hidden="true" /><span><strong>{t("views.speakingScenario")}</strong><small>{t("views.guidedScenarioMeta", { stage: scenario.stageId.toUpperCase(), minutes: scenario.durationMinutes })}</small></span><ChevronRight aria-hidden="true" /></button>
        </section>
      ) : null}
      {state === "review" ? <ReviewPanel onClose={() => onStateChange("idle")} /> : null}
      {state === "conversation" ? <ConversationPanel onClose={() => onStateChange("idle")} /> : null}
    </>
  );
}

function ReviewPanel({ onClose }: { onClose: () => void }) {
  const t = useMichiTranslation();
  const [revealed, setRevealed] = useState(false);
  const [scheduledDate, setScheduledDate] = useState<string | null>(null);
  const { learner, curriculumVersionId, reviewQueue } = useLearner();
  const queuedReview = reviewQueue.find((candidate) => candidate.dueAt <= new Date().toISOString());
  const item = selectReviewItem(queuedReview ? [queuedReview.contentId] : [], learner.activeStageId);
  const rateReview = async (rating: "again" | "hard" | "good" | "easy") => {
    const [{ createReviewCard, scheduleReview }, { deserializeReviewCard, serializeReviewCard }] = await Promise.all([
      import("@/lib/learning/fsrs"),
      import("@/lib/learning/review-card"),
    ]);
    const reviewedAt = new Date();
    const currentCard = queuedReview && queuedReview.contentId === item.id
      ? deserializeReviewCard(queuedReview.card)
      : null;
    const result = scheduleReview(currentCard ?? createReviewCard(reviewedAt), rating, reviewedAt, productConfig.learningPolicy.reviewRetentionTarget);
    const dueAt = new Date(result.card.due).toISOString();
    setScheduledDate(new Intl.DateTimeFormat(undefined, { dateStyle: "medium" }).format(new Date(dueAt)));
    await recordLearningEvent(curriculumVersionId, "review-rated", queuedReview?.nodeId ?? item.curriculumNodeId, { reviewItemId: item.id, rating, dueAt, card: serializeReviewCard(result.card) });
  };
  return <section className="practice-panel"><span className="eyebrow">{t("views.reviewEyebrow")}</span><JapaneseText className="review-prompt" kanji={item.prompt} kana={item.prompt} romaji={item.reading} />{revealed ? <div className="review-answer"><strong>{item.reading}</strong><span>{t(item.answerHelpKey)}</span></div> : <p>{t("views.reviewPrompt")}</p>}{revealed && !scheduledDate ? <div className="review-ratings"><span>{t("views.rateRecall")}</span><div>{(["again", "hard", "good", "easy"] as const).map((rating) => <button className="secondary-button" type="button" onClick={() => void rateReview(rating)} key={rating}>{t(`views.rating${rating[0].toUpperCase()}${rating.slice(1)}`)}</button>)}</div></div> : null}{scheduledDate ? <p className="answer-feedback answer-feedback--correct" role="status">{t("views.reviewScheduled", { date: scheduledDate })}</p> : null}<div className="panel-actions"><button className="text-button" type="button" onClick={onClose}>{t("common.close")}</button>{!revealed ? <button className="primary-button" type="button" onClick={() => setRevealed(true)}>{t("common.revealAnswer")}</button> : null}</div></section>;
}

function ConversationPanel({ onClose }: { onClose: () => void }) {
  const t = useMichiTranslation();
  const { explanationLocale } = useExplanationLocale();
  const { learner, curriculumVersionId, scenarios } = useLearner();
  const [turn, setTurn] = useState(0);
  const [showConsent, setShowConsent] = useState(false);
  const [consented, setConsented] = useState(false);
  const [voiceStatus, setVoiceStatus] = useState<"idle" | "requesting" | "connected" | "fallback">("idle");
  const [liveTranscript, setLiveTranscript] = useState("");
  const roomRef = useRef<ConnectedVoiceRoom | null>(null);
  const scenario = selectConversationScenario(learner.activeStageId, scenarios);
  const scenarioContent = scenario.localizations[explanationLocale] ?? scenario.localizations[productConfig.defaultLocale] ?? Object.values(scenario.localizations)[0];
  const turns = scenario.turns;
  const item = turns[turn];
  useEffect(() => () => {
    window.speechSynthesis?.cancel();
    void roomRef.current?.disconnect();
  }, []);

  const playTurn = (rate: number) => {
    if (!("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(item.japanese);
    utterance.lang = "ja-JP";
    utterance.rate = rate;
    window.speechSynthesis.speak(utterance);
  };

  const advanceTurn = () => {
    window.speechSynthesis?.cancel();
    if (turn === turns.length - 1) {
      void recordLearningEvent(curriculumVersionId, "scenario-completed", scenario.curriculumNodeId, { scenarioId: scenario.id, turnCount: turns.length });
      setTurn(0);
      return;
    }
    setTurn((current) => current + 1);
  };

  const connectVoice = async () => {
    if (!consented) return;
    setVoiceStatus("requesting");
    try {
      const voice = await import("@/lib/voice/livekit-client");
      const descriptor = await voice.requestVoiceSession(scenario.id, productConfig.privacy.voiceConsentVersion);
      if (descriptor.mode === "deterministic-fallback") {
        setVoiceStatus("fallback");
        return;
      }
      roomRef.current = await voice.connectLiveKitSession(descriptor, {
        onTranscript: (segments) => setLiveTranscript(segments.map((segment) => segment.text).join(" ")),
      });
      setVoiceStatus("connected");
    } catch {
      setVoiceStatus("fallback");
    }
  };

  return <section className="practice-panel conversation-panel"><div className="conversation-status" aria-live="polite"><span className="status-dot" />{voiceStatus === "connected" ? t("views.voiceConnected") : t("views.simulationStatus")}</div><div className="conversation-turn" data-speaker={item.speaker}><span>{item.speaker === "coach" ? t("views.coachLabel") : t("views.learnerLabel")}</span><JapaneseText className="conversation-turn__japanese" kanji={item.japanese} kana={item.kana ?? item.japanese} romaji={item.reading} furigana={item.furigana} /><small>{item.reading}</small><p>{scenarioContent.turnHelp[item.id] ?? item.helpKey}</p></div>{voiceStatus === "connected" ? <div className="live-caption" role="log" aria-live="polite" aria-label={t("views.liveTranscript")}><span>{t("views.liveTranscript")}</span><p>{liveTranscript || t("views.waitingForTranscript")}</p></div> : null}<div className="voice-controls"><button className="icon-button" type="button" onClick={() => playTurn(1)} aria-label={t("views.replayAudio")} title={t("views.replayAudio")}><Volume2 aria-hidden="true" /></button><button className="icon-button" type="button" onClick={() => playTurn(0.72)} aria-label={t("views.slowAudio")} title={t("views.slowAudio")}><Gauge aria-hidden="true" /></button><button className="mic-button" type="button" onClick={advanceTurn}><Mic2 aria-hidden="true" /><span>{turn === turns.length - 1 ? t("views.restartScenario") : t("views.nextTurn")}</span></button></div>{showConsent ? <div className="voice-consent"><p>{t("views.liveVoiceConsent")}</p><label><input type="checkbox" checked={consented} onChange={(event) => setConsented(event.target.checked)} />{t("views.liveVoiceConsentCheck")}</label><button className="secondary-button" type="button" disabled={!consented || voiceStatus === "requesting"} onClick={() => void connectVoice()}>{voiceStatus === "requesting" ? t("views.voiceRequesting") : t("views.connectVoice")}</button>{voiceStatus === "fallback" ? <span role="status">{t("views.voiceFallback")}</span> : null}</div> : null}<div className="panel-actions"><button className="text-button" type="button" onClick={onClose}>{t("common.close")}</button><button className="text-button" type="button" onClick={() => setShowConsent((current) => !current)}>{t("views.liveVoice")}</button></div></section>;
}

function ProgressView() {
  const t = useMichiTranslation();
  const { locale } = useLocale();
  const { explanationLocale } = useExplanationLocale();
  const { learner, curriculum, assessments } = useLearner();
  const destinationStageIndex = proficiencyStages.findIndex((stage) => stage.id === productConfig.learningPolicy.interactionReadyStage);
  const learnerStageIndex = proficiencyStages.findIndex((stage) => stage.id === learner.activeStageId);
  const selection = selectStageAssessment(learner, curriculum, assessments);
  const assessmentStage = proficiencyStages.find((stage) => stage.id === selection.node?.stageId)
    ?? proficiencyStages[learnerStageIndex]
    ?? proficiencyStages[0];
  const assessmentContent = selection.assessment
    ? getAssessmentLocalization(selection.assessment, explanationLocale)
    : undefined;
  const assessmentTitle = assessmentContent?.title
    ?? t("views.stageAssessmentTitle", { stage: assessmentStage.label });
  const assessmentDescription = assessmentContent?.description
    ?? selection.node?.localizations[locale]?.outcome
    ?? selection.node?.localizations[productConfig.defaultLocale]?.outcome
    ?? t("views.assessmentAuthoringBody");
  const assessmentStatus = !selection.assessment
    ? t("views.assessmentAuthoring")
    : selection.assessment.reviewStatus !== "reviewed"
      ? t("views.assessmentReviewing")
      : selection.unlocked
        ? t("views.assessmentReady")
        : t("views.assessmentLocked", { stage: assessmentStage.label });
  const completedCanDoNodes = learner.completedCanDoNodeIds
    .map((nodeId) => curriculum.nodes.find((node) => node.id === nodeId))
    .filter((node): node is CurriculumNode => Boolean(node));

  return (
    <>
      <PageHeader title={t("views.progressTitle")} body={t("views.progressBody")} />
      <section className="progress-layout">
        <article className="skill-card">
          <h2>{t("views.skillEvidence")}</h2>
          {Object.entries(learner.skillScores).map(([skill, score]) => (
            <div className="skill-row" key={skill}>
              <div><span>{t(`skills.${skill}`)}</span><strong>{Math.round(score * 100)}%</strong></div>
              <div className="skill-track"><span style={{ inlineSize: `${score * 100}%` }} /></div>
            </div>
          ))}
        </article>
        <article className="destination-card">
          <span className="eyebrow">{t("views.firstDestination")}</span>
          <strong>{productConfig.learningPolicy.interactionReadyStage.toUpperCase()}</strong>
          <h2>{t("dashboard.interactionReady")}</h2>
          <p>{t("dashboard.interactionReadyBody")}</p>
          <div className="destination-steps">
            {proficiencyStages.slice(0, destinationStageIndex + 1).map((stage, index) => (
              <span data-complete={index <= learnerStageIndex ? "true" : undefined} key={stage.id}>{stage.label} {t(stage.titleKey)}</span>
            ))}
          </div>
        </article>
        <article className="cando-evidence-card">
          <div><span className="eyebrow">{t("views.demonstratedCanDoEyebrow")}</span><h2>{t("views.demonstratedCanDoTitle")}</h2><p>{t("views.demonstratedCanDoBody", { count: completedCanDoNodes.length })}</p></div>
          {completedCanDoNodes.length === 0 ? <p className="cando-evidence-card__empty">{t("views.demonstratedCanDoEmpty")}</p> : <ol>{completedCanDoNodes.map((node) => { const content = node.localizations[locale] ?? node.localizations[productConfig.defaultLocale]; return <li key={node.id}><span>{node.stageId.toUpperCase()}</span><div><strong>{content?.title ?? node.id}</strong><p>{content?.outcome}</p></div></li>; })}</ol>}
        </article>
        <article className="assessment-card">
          <div className="assessment-card__header">
            <ClipboardCheck aria-hidden="true" />
            <div>
              <span className="eyebrow">{t("views.stageAssessmentEyebrow", { stage: assessmentStage.label })}</span>
              <h2>{assessmentTitle}</h2>
              <p>{assessmentDescription}</p>
            </div>
            <span className="stage-chip">{assessmentStatus}</span>
          </div>
          {selection.assessment && assessmentContent ? (
            <ol>
              {selection.assessment.tasks.map((task) => {
                const taskContent = assessmentContent.tasks[task.id];
                return taskContent ? <li key={task.id}><strong>{taskContent.categoryLabel}</strong><span>{taskContent.scenario}</span></li> : null;
              })}
            </ol>
          ) : null}
          {!selection.assessment ? <p className="assessment-card__notice">{t("views.assessmentAuthoringBody")}</p> : null}
          {selection.assessment?.reviewStatus !== "reviewed" ? <p className="assessment-card__notice">{t("views.assessmentEditorialGate")}</p> : null}
          {selection.assessment?.reviewStatus === "reviewed" && !selection.unlocked ? <p className="assessment-card__notice">{t("views.assessmentLockedBody")}</p> : null}
          {selection.assessment?.reviewStatus === "reviewed" && selection.unlocked && productConfig.features.humanAssessment
            ? <AssessmentEvidencePanel assessment={selection.assessment} />
            : null}
        </article>
      </section>
    </>
  );
}

function AssessmentEvidencePanel({ assessment }: { assessment: AssessmentDefinition }) {
  const t = useMichiTranslation();
  const { explanationLocale } = useExplanationLocale();
  const [evidence, setEvidence] = useState<AssessmentEvidence>({});
  const [submissionId, setSubmissionId] = useState<string | null>(null);
  const [submissionStatus, setSubmissionStatus] = useState<"draft" | "awaiting-human-review" | "pass" | "not-yet">("draft");
  const [consented, setConsented] = useState(false);
  const [busyTaskId, setBusyTaskId] = useState<string | null>(null);
  const [recordingTaskId, setRecordingTaskId] = useState<string | null>(null);
  const [feedbackKey, setFeedbackKey] = useState<string | null>(null);
  const recorderRef = useRef<MediaRecorder | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const editable = submissionStatus !== "awaiting-human-review" && submissionStatus !== "pass";

  useEffect(() => {
    let active = true;
    void (async () => {
      try {
        const response = await fetch("/api/assessment", { headers: { accept: "application/json" } });
        if (!response.ok) {
          if (active) setFeedbackKey(await readApiErrorKey(response, "views.assessmentLoadFailed"));
          return;
        }
        const parsed = assessmentSubmissionsResponseSchema.safeParse(await response.json());
        if (!active) return;
        if (!parsed.success) {
          setFeedbackKey("views.assessmentLoadFailed");
          return;
        }
        const submission = parsed.data.submissions.find((candidate) => candidate.assessmentId === assessment.id);
        if (!submission) return;
        setSubmissionId(submission.id);
        setSubmissionStatus(submission.status);
        setEvidence(submission.evidenceJson);
      } catch {
        if (active) setFeedbackKey("errors.network");
      }
    })();
    return () => {
      active = false;
      if (recorderRef.current?.state === "recording") {
        recorderRef.current.onstop = null;
        recorderRef.current.stop();
      }
      streamRef.current?.getTracks().forEach((track) => track.stop());
    };
  }, [assessment.id]);

  const updateTranscript = (taskId: string, transcript: string) => {
    setEvidence((current) => ({ ...current, [taskId]: { ...current[taskId], transcript } }));
  };

  const uploadRecording = async (taskId: string, recording: Blob) => {
    setBusyTaskId(taskId);
    setFeedbackKey(null);
    try {
      const response = await fetch("/api/media/audio", {
        method: "POST",
        headers: {
          "content-type": recording.type,
          "x-voice-consent-version": productConfig.privacy.voiceConsentVersion,
          accept: "application/json",
        },
        body: recording,
      });
      if (!response.ok) {
        setFeedbackKey(await readApiErrorKey(response, "views.assessmentUploadFailed"));
        return;
      }
      const parsed = audioUploadResponseSchema.safeParse(await response.json());
      if (!parsed?.success) {
        setFeedbackKey("views.assessmentUploadFailed");
        return;
      }
      setEvidence((current) => ({
        ...current,
        [taskId]: { ...current[taskId], audioAssetId: parsed.data.id },
      }));
      setFeedbackKey("views.assessmentAudioReady");
    } catch {
      setFeedbackKey("errors.network");
    } finally {
      setBusyTaskId(null);
    }
  };

  const startRecording = async (taskId: string) => {
    if (!consented || !navigator.mediaDevices?.getUserMedia || !("MediaRecorder" in window)) {
      setFeedbackKey(consented ? "views.assessmentRecordingUnavailable" : "views.assessmentConsentRequired");
      return;
    }
    setFeedbackKey(null);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const supportedType = productConfig.privacy.allowedAudioTypes.find((type) => MediaRecorder.isTypeSupported(type));
      const recorder = supportedType ? new MediaRecorder(stream, { mimeType: supportedType }) : new MediaRecorder(stream);
      const contentType = recorder.mimeType.split(";")[0];
      if (!productConfig.privacy.allowedAudioTypes.includes(contentType)) {
        stream.getTracks().forEach((track) => track.stop());
        setFeedbackKey("views.assessmentRecordingUnavailable");
        return;
      }
      chunksRef.current = [];
      streamRef.current = stream;
      recorderRef.current = recorder;
      recorder.ondataavailable = (event) => {
        if (event.data.size > 0) chunksRef.current.push(event.data);
      };
      recorder.onstop = () => {
        const recording = new Blob(chunksRef.current, { type: recorder.mimeType });
        stream.getTracks().forEach((track) => track.stop());
        streamRef.current = null;
        recorderRef.current = null;
        setRecordingTaskId(null);
        if (recording.size > 0) void uploadRecording(taskId, recording);
      };
      recorder.start();
      setRecordingTaskId(taskId);
    } catch {
      setFeedbackKey("views.assessmentRecordingDenied");
    }
  };

  const saveTaskEvidence = async (taskId: string) => {
    const taskEvidence = evidence[taskId];
    if (!taskEvidence?.audioAssetId && !taskEvidence?.transcript?.trim()) {
      setFeedbackKey("views.assessmentEvidenceRequired");
      return;
    }
    setBusyTaskId(taskId);
    setFeedbackKey(null);
    try {
      const response = await fetch("/api/assessment", {
        method: "POST",
        headers: { "content-type": "application/json", accept: "application/json" },
        body: JSON.stringify({
          action: "submit-evidence",
          assessmentId: assessment.id,
          taskId,
          audioAssetId: taskEvidence.audioAssetId,
          transcript: taskEvidence.transcript?.trim() || undefined,
        }),
      });
      if (!response.ok) {
        setFeedbackKey(await readApiErrorKey(response, "views.assessmentSaveFailed"));
        return;
      }
      const parsed = assessmentEvidenceResponseSchema.safeParse(await response.json());
      if (!parsed?.success) {
        setFeedbackKey("views.assessmentSaveFailed");
        return;
      }
      setSubmissionId(parsed.data.id);
      setSubmissionStatus("draft");
      setFeedbackKey("views.assessmentEvidenceSaved");
    } catch {
      setFeedbackKey("errors.network");
    } finally {
      setBusyTaskId(null);
    }
  };

  const requestReview = async () => {
    if (!submissionId || !isAssessmentEvidenceComplete(assessment, evidence)) {
      setFeedbackKey("views.assessmentIncomplete");
      return;
    }
    setFeedbackKey(null);
    try {
      const response = await fetch("/api/assessment", {
        method: "POST",
        headers: { "content-type": "application/json", accept: "application/json" },
        body: JSON.stringify({ action: "request-review", submissionId }),
      });
      if (!response.ok) {
        setFeedbackKey(await readApiErrorKey(response, "views.assessmentReviewFailed"));
        return;
      }
      const parsed = assessmentReviewResponseSchema.safeParse(await response.json());
      if (!parsed?.success) {
        setFeedbackKey("views.assessmentReviewFailed");
        return;
      }
      setSubmissionStatus(parsed.data.status);
      setFeedbackKey("views.assessmentReviewRequested");
    } catch {
      setFeedbackKey("errors.network");
    }
  };

  const assessmentContent = getAssessmentLocalization(assessment, explanationLocale);
  const complete = isAssessmentEvidenceComplete(assessment, evidence);
  return (
    <div className="assessment-evidence">
      <div className="assessment-consent">
        <label>
          <input type="checkbox" checked={consented} disabled={!editable} onChange={(event) => setConsented(event.target.checked)} />
          <span>{t("views.assessmentConsent", { days: productConfig.privacy.audioRetentionDays })}</span>
        </label>
      </div>
      <div className="assessment-evidence__tasks">
        {assessment.tasks.map((task, index) => {
          const taskEvidence = evidence[task.id];
          const taskContent = assessmentContent.tasks[task.id];
          const isRecording = recordingTaskId === task.id;
          return (
            <fieldset className="assessment-evidence__task" disabled={!editable || busyTaskId === task.id} key={task.id}>
              <legend>{t("views.assessmentTask", { current: index + 1, total: assessment.tasks.length })}: {taskContent?.categoryLabel}</legend>
              <p>{taskContent?.scenario}</p>
              <label htmlFor={`assessment-transcript-${task.id}`}>{t("views.assessmentTranscript")}</label>
              <textarea
                id={`assessment-transcript-${task.id}`}
                rows={4}
                value={taskEvidence?.transcript ?? ""}
                onChange={(event) => updateTranscript(task.id, event.target.value)}
                placeholder={t("views.assessmentTranscriptPlaceholder")}
              />
              <div className="assessment-evidence__actions">
                <button className="secondary-button" type="button" onClick={() => isRecording ? recorderRef.current?.stop() : void startRecording(task.id)} disabled={!consented || (Boolean(recordingTaskId) && !isRecording)}>
                  <Mic2 aria-hidden="true" size={17} />
                  {isRecording ? t("views.assessmentStopRecording") : t("views.assessmentRecord")}
                </button>
                <span data-ready={taskEvidence?.audioAssetId ? "true" : undefined}>{taskEvidence?.audioAssetId ? t("views.assessmentAudioAttached") : t("views.assessmentAudioRequired")}</span>
                <button className="primary-button" type="button" onClick={() => void saveTaskEvidence(task.id)}>{t("views.assessmentSaveEvidence")}</button>
              </div>
            </fieldset>
          );
        })}
      </div>
      <div className="assessment-evidence__footer">
        <div>
          <strong>{t(`views.assessmentSubmission${submissionStatus.split("-").map((part) => part[0].toUpperCase() + part.slice(1)).join("")}`)}</strong>
          <span>{t("views.assessmentHumanDecision")}</span>
        </div>
        <button className="primary-button" type="button" disabled={!editable || !complete || !submissionId} onClick={() => void requestReview()}>{t("views.assessmentRequestReview")}</button>
      </div>
      {feedbackKey ? <p className="assessment-evidence__feedback" role="status">{t(feedbackKey)}</p> : null}
    </div>
  );
}

function ProfileView({ onOpenOnboarding }: { onOpenOnboarding: () => void }) {
  const t = useMichiTranslation();
  const { locale, setLocale } = useLocale();
  const { explanationLocale, setExplanationLocale } = useExplanationLocale();
  const { mode, setMode } = useJapaneseDisplay();
  const { plan, savePlan } = useLearner();
  const dailyMinutes = plan?.dailyMinutes ?? productConfig.learningPolicy.defaultDailyMinutes;
  return <><PageHeader title={t("views.profileTitle")} body={t("views.profileBody")} /><section className="settings-card"><div className="setting-row"><div><Languages aria-hidden="true" /><span><strong>{t("views.languageLabel")}</strong><small>{t("views.interfaceHelp")}</small></span></div><select aria-label={t("views.languageLabel")} value={locale} onChange={(event) => { const nextLocale = event.target.value as typeof locale; setLocale(nextLocale); if (plan) void savePlan({ ...plan, interfaceLocale: nextLocale }); }}>{productConfig.locales.map((candidate) => <option key={candidate.id} value={candidate.id}>{candidate.nativeLabel}</option>)}</select></div><div className="setting-row"><div><MessageCircleMore aria-hidden="true" /><span><strong>{t("views.explanationLabel")}</strong><small>{t("views.explanationHelp")}</small></span></div><select aria-label={t("views.explanationLabel")} value={explanationLocale} onChange={(event) => { const nextLocale = event.target.value as typeof explanationLocale; setExplanationLocale(nextLocale); if (plan) void savePlan({ ...plan, explanationLocale: nextLocale }); }}>{productConfig.locales.map((candidate) => <option key={candidate.id} value={candidate.id}>{candidate.nativeLabel}</option>)}</select></div><div className="setting-row"><div><BookOpen aria-hidden="true" /><span><strong>{t("views.displayLabel")}</strong><small>{t("views.displayHelp")}</small></span></div><select aria-label={t("views.displayLabel")} value={mode} onChange={(event) => { const nextMode = event.target.value as typeof mode; setMode(nextMode); if (plan) void savePlan({ ...plan, japaneseDisplayMode: nextMode }); }}>{japaneseDisplayModes.map((displayMode) => <option value={displayMode} key={displayMode}>{t(`views.display${displayMode[0].toUpperCase()}${displayMode.slice(1)}`)}</option>)}</select></div><div className="setting-row"><div><Clock3 aria-hidden="true" /><span><strong>{t("views.dailyPace")}</strong><small>{t("views.paceHelp")}</small></span></div><span>{t("common.minutes", { count: dailyMinutes })}</span></div><div className="setting-row"><div><Settings2 aria-hidden="true" /><span><strong>{t("views.learningPlanLabel")}</strong><small>{t("views.learningPlanHelp")}</small></span></div><button className="secondary-button" type="button" onClick={onOpenOnboarding}>{t("views.editLearningPlan")}</button></div></section></>;
}

async function recordLearningEvent(curriculumVersionId: string, eventType: "answer-recorded" | "lesson-completed" | "review-rated" | "scenario-completed", nodeId: string, payload: Record<string, unknown>) {
  try {
    const { enqueueLearningEvent, syncLearningEvents } = await import("@/lib/offline/database");
    await enqueueLearningEvent({
      eventType,
      curriculumVersionId,
      nodeId,
      occurredAt: new Date().toISOString(),
      payload,
    });
    if (navigator.onLine) {
      const result = await syncLearningEvents();
      if (result.synced > 0) window.dispatchEvent(new Event(learnerStateInvalidatedEvent));
      if (result.failed > 0) window.dispatchEvent(new Event(learnerPersistenceWarningEvent));
    }
  } catch {
    window.dispatchEvent(new Event(learnerPersistenceWarningEvent));
  }
}

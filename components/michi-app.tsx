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
import { useEffect, useMemo, useRef, useState, type ComponentType, type CSSProperties, type ReactNode } from "react";
import { LocaleProvider, useLocale, useMichiTranslation } from "@/components/locale-provider";
import { ExplanationLocaleProvider, useExplanationLocale } from "@/components/explanation-locale-provider";
import { JapaneseDisplayProvider, JapaneseText, japaneseDisplayModes, useJapaneseDisplay } from "@/components/japanese-display";
import { LearnerProvider, useLearner } from "@/components/learner-provider";
import { LessonRunner } from "@/components/lesson-runner";
import { Onboarding } from "@/components/onboarding";
import { productConfig } from "@/config/product";
import { getLessonById, proficiencyStages } from "@/content/curriculum";
import { canonicalCurriculum } from "@/content/curriculum-graph";
import { japanInteractionReadyAssessment } from "@/content/assessments";
import { conversationScenarios, reviewItems } from "@/content/practice";
import type { NavigationItem, ViewId } from "@/domain/types";
import type { ConnectedVoiceRoom } from "@/lib/voice/livekit-client";

const navigationIcons: Record<NavigationItem["icon"], ComponentType<{ size?: number; "aria-hidden"?: boolean | "true" }>> = {
  home: Home,
  map: Map,
  practice: BookOpen,
  progress: BarChart3,
  profile: CircleUserRound,
};

export function MichiApp() {
  return (
    <LocaleProvider>
      <ExplanationLocaleProvider>
        <JapaneseDisplayProvider>
          <LearnerProvider><MichiExperience /></LearnerProvider>
        </JapaneseDisplayProvider>
      </ExplanationLocaleProvider>
    </LocaleProvider>
  );
}

function MichiExperience() {
  const t = useMichiTranslation();
  const { locale, setLocale } = useLocale();
  const { learner, plan, savePlan } = useLearner();
  const reduceMotion = useReducedMotion();
  const [activeView, setActiveView] = useState<ViewId>("today");
  const [lessonOpen, setLessonOpen] = useState(false);
  const [lessonCompleted, setLessonCompleted] = useState(false);
  const [practiceState, setPracticeState] = useState<"idle" | "review" | "conversation">("idle");
  const [onboardingRequested, setOnboardingRequested] = useState(false);
  const currentLesson = useMemo(() => getLessonById(learner.currentLessonId), [learner.currentLessonId]);
  const activePath = canonicalCurriculum.paths.find((path) => path.id === plan?.activePathId);
  const onboardingOpen = onboardingRequested || !plan;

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
          <select value={locale} onChange={(event) => setLocale(event.target.value as typeof locale)}>
            {productConfig.locales.map((candidate) => <option value={candidate.id} key={candidate.id}>{candidate.nativeLabel}</option>)}
          </select>
        </label>
      </header>

      <main id="main-content" className="main-content">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeView}
            initial={reduceMotion ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? undefined : { opacity: 0, y: -5 }}
            transition={{ duration: 0.2 }}
          >
            {activeView === "today" ? (
              <TodayView
                lessonCompleted={lessonCompleted}
                onStartLesson={() => setLessonOpen(true)}
                onNavigate={setActiveView}
                onPractice={setPracticeState}
              />
            ) : null}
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

      {lessonOpen ? (
        <LessonRunner
          lessonId={currentLesson.id}
          onClose={() => setLessonOpen(false)}
          onAnswer={(result) => void recordLearningEvent("answer-recorded", currentLesson.curriculumNodeId, result)}
          onComplete={() => { setLessonCompleted(true); void recordLearningEvent("lesson-completed", currentLesson.curriculumNodeId, { skillIds: currentLesson.skillIds }); }}
        />
      ) : null}
      {onboardingOpen ? <Onboarding onClose={() => setOnboardingRequested(false)} onComplete={(result) => { savePlan(result); setOnboardingRequested(false); }} /> : null}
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

function TodayView({ lessonCompleted, onStartLesson, onNavigate, onPractice }: { lessonCompleted: boolean; onStartLesson: () => void; onNavigate: (view: ViewId) => void; onPractice: (state: "review" | "conversation") => void }) {
  const t = useMichiTranslation();
  const { locale, setLocale } = useLocale();
  const { learner, plan } = useLearner();
  const lesson = getLessonById(learner.currentLessonId);
  const activePath = canonicalCurriculum.paths.find((path) => path.id === plan?.activePathId);
  const activeStage = proficiencyStages.find((stage) => stage.id === learner.activeStageId) ?? proficiencyStages[0];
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
            <select value={locale} onChange={(event) => setLocale(event.target.value as typeof locale)}>
              {productConfig.locales.map((candidate) => <option value={candidate.id} key={candidate.id}>{candidate.nativeLabel}</option>)}
            </select>
          </label>
        }
      />

      <section className="dashboard-grid" aria-label={t("dashboard.todayLabel")}>
        <article className="focus-card">
          <div className="focus-card__content">
            <div className="focus-card__meta"><span className="eyebrow eyebrow--light">{t("dashboard.focusLabel")}</span><span>{activePath?.label ?? t("dashboard.pathLabel")}</span></div>
            <h2>{t(lesson.titleKey)}</h2>
            <p>{t(lesson.descriptionKey)}</p>
            <div className="lesson-facts">
              <span><Clock3 aria-hidden="true" size={16} />{t("dashboard.lessonMeta", { stage: lesson.stageId.toUpperCase(), minutes: lesson.durationMinutes })}</span>
              <span><Headphones aria-hidden="true" size={16} />{lesson.skillIds.map((skill) => t(`skills.${skill}`)).join(" · ")}</span>
            </div>
            <button className="primary-button primary-button--paper" type="button" onClick={onStartLesson}>
              {lessonCompleted ? t("common.complete") : t("common.continue")}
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
          <div><span className="eyebrow">{t("dashboard.guidedSpeaking")}</span><h2>{t("dashboard.conversationTitle")}</h2><p>{t("dashboard.conversationBody")}</p></div>
          <button className="secondary-button" type="button" onClick={() => { onPractice("conversation"); onNavigate("practice"); }}>{t("dashboard.conversationAction")}<ChevronRight aria-hidden="true" size={18} /></button>
        </article>

        <article className="cando-card">
          <div className="cando-card__top"><span className="stage-chip">{activeStage.label}</span><span>{t("dashboard.canDoTitle")}</span></div>
          <blockquote>{t("dashboard.canDoBody")}</blockquote>
          <div className="cando-card__footer"><span>{t("dashboard.demonstratedOutcomes", { count: learner.completedCanDos })}</span><button className="text-button" type="button" onClick={() => onNavigate("progress")}>{t("nav.progress")}<ChevronRight aria-hidden="true" size={16} /></button></div>
        </article>
      </section>
    </>
  );
}

function LearnView({ onStartLesson }: { onStartLesson: () => void }) {
  const t = useMichiTranslation();
  const { learner } = useLearner();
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
            <div className="stage-card__content"><div><h2>{t(stage.titleKey)}</h2><p>{t(stage.outcomeKey)}</p><small>{t("views.moduleCount", { count: canonicalCurriculum.nodes.filter((node) => node.stageId === stage.id).length })}</small></div><div className="stage-card__action">{status === "active" ? <button className="secondary-button" type="button" onClick={onStartLesson}>{t("common.continue")}<ChevronRight aria-hidden="true" size={17} /></button> : status === "locked" ? <LockKeyhole aria-label={t("common.locked")} size={19} /> : <span className="stage-chip">{t("common.complete")}</span>}</div></div>
          </article>
          );
        })}
      </section>
    </>
  );
}

function PracticeView({ state, onStateChange }: { state: "idle" | "review" | "conversation"; onStateChange: (state: "idle" | "review" | "conversation") => void }) {
  const t = useMichiTranslation();
  const { learner } = useLearner();
  return (
    <>
      <PageHeader title={t("views.practiceTitle")} body={t("views.practiceBody")} />
      {state === "idle" ? (
        <section className="practice-grid">
          <button className="practice-option" type="button" onClick={() => onStateChange("review")}><BookOpen aria-hidden="true" /><span><strong>{t("views.reviewNow")}</strong><small>{t("views.adaptiveItemMeta", { count: learner.dueReviews, minutes: 6 })}</small></span><ChevronRight aria-hidden="true" /></button>
          <button className="practice-option" type="button" onClick={() => onStateChange("conversation")}><MessageCircleMore aria-hidden="true" /><span><strong>{t("views.speakingScenario")}</strong><small>{t("views.guidedScenarioMeta", { stage: conversationScenarios[0].stageId.toUpperCase(), minutes: conversationScenarios[0].durationMinutes })}</small></span><ChevronRight aria-hidden="true" /></button>
          <button className="practice-option" type="button"><Headphones aria-hidden="true" /><span><strong>{t("views.listeningSet")}</strong><small>{t("views.listeningMeta", { minutes: 5 })}</small></span><ChevronRight aria-hidden="true" /></button>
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
  const item = reviewItems[0];
  const rateReview = async (rating: "again" | "hard" | "good" | "easy") => {
    const { createReviewCard, scheduleReview } = await import("@/lib/learning/fsrs");
    const reviewedAt = new Date();
    const result = scheduleReview(createReviewCard(reviewedAt), rating, reviewedAt, productConfig.learningPolicy.reviewRetentionTarget);
    const dueAt = new Date(result.card.due).toISOString();
    setScheduledDate(new Intl.DateTimeFormat(undefined, { dateStyle: "medium" }).format(new Date(dueAt)));
    await recordLearningEvent("review-rated", item.curriculumNodeId, { reviewItemId: item.id, rating, dueAt, card: result.card });
  };
  return <section className="practice-panel"><span className="eyebrow">{t("views.reviewEyebrow")}</span><JapaneseText className="review-prompt" kanji={item.prompt} kana={item.prompt} romaji={item.reading} />{revealed ? <div className="review-answer"><strong>{item.reading}</strong><span>{t(item.answerHelpKey)}</span></div> : <p>{t("views.reviewPrompt")}</p>}{revealed && !scheduledDate ? <div className="review-ratings"><span>{t("views.rateRecall")}</span><div>{(["again", "hard", "good", "easy"] as const).map((rating) => <button className="secondary-button" type="button" onClick={() => void rateReview(rating)} key={rating}>{t(`views.rating${rating[0].toUpperCase()}${rating.slice(1)}`)}</button>)}</div></div> : null}{scheduledDate ? <p className="answer-feedback answer-feedback--correct" role="status">{t("views.reviewScheduled", { date: scheduledDate })}</p> : null}<div className="panel-actions"><button className="text-button" type="button" onClick={onClose}>{t("common.close")}</button>{!revealed ? <button className="primary-button" type="button" onClick={() => setRevealed(true)}>{t("common.revealAnswer")}</button> : null}</div></section>;
}

function ConversationPanel({ onClose }: { onClose: () => void }) {
  const t = useMichiTranslation();
  const [turn, setTurn] = useState(0);
  const [showConsent, setShowConsent] = useState(false);
  const [consented, setConsented] = useState(false);
  const [voiceStatus, setVoiceStatus] = useState<"idle" | "requesting" | "connected" | "fallback">("idle");
  const [liveTranscript, setLiveTranscript] = useState("");
  const roomRef = useRef<ConnectedVoiceRoom | null>(null);
  const turns = conversationScenarios[0].turns;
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
      void recordLearningEvent("scenario-completed", conversationScenarios[0].curriculumNodeId, { scenarioId: conversationScenarios[0].id, turnCount: turns.length });
      setTurn(0);
      return;
    }
    setTurn((current) => current + 1);
  };

  const connectVoice = async () => {
    if (!consented) return;
    setVoiceStatus("requesting");
    const voice = await import("@/lib/voice/livekit-client");
    const descriptor = await voice.requestVoiceSession(conversationScenarios[0].id, productConfig.privacy.voiceConsentVersion);
    if (descriptor.mode === "deterministic-fallback") {
      setVoiceStatus("fallback");
      return;
    }
    try {
      roomRef.current = await voice.connectLiveKitSession(descriptor, {
        onTranscript: (segments) => setLiveTranscript(segments.map((segment) => segment.text).join(" ")),
      });
      setVoiceStatus("connected");
    } catch {
      setVoiceStatus("fallback");
    }
  };

  return <section className="practice-panel conversation-panel"><div className="conversation-status" aria-live="polite"><span className="status-dot" />{voiceStatus === "connected" ? t("views.voiceConnected") : t("views.simulationStatus")}</div><div className="conversation-turn" data-speaker={item.speaker}><span>{item.speaker === "coach" ? t("views.coachLabel") : t("views.learnerLabel")}</span><JapaneseText className="conversation-turn__japanese" kanji={item.japanese} kana={item.japanese.replaceAll("田中", "たなか")} romaji={item.reading} furigana={item.speaker === "coach" ? [{ base: "はじめまして。" }, { base: "田中", reading: "たなか" }, { base: "です。" }] : undefined} /><small>{item.reading}</small><p>{item.help}</p></div>{voiceStatus === "connected" ? <div className="live-caption" role="log" aria-live="polite" aria-label={t("views.liveTranscript")}><span>{t("views.liveTranscript")}</span><p>{liveTranscript || t("views.waitingForTranscript")}</p></div> : null}<div className="voice-controls"><button className="icon-button" type="button" onClick={() => playTurn(1)} aria-label={t("views.replayAudio")} title={t("views.replayAudio")}><Volume2 aria-hidden="true" /></button><button className="icon-button" type="button" onClick={() => playTurn(0.72)} aria-label={t("views.slowAudio")} title={t("views.slowAudio")}><Gauge aria-hidden="true" /></button><button className="mic-button" type="button" onClick={advanceTurn}><Mic2 aria-hidden="true" /><span>{turn === 0 ? t("views.holdToAnswer") : t("views.tryAgain")}</span></button></div>{showConsent ? <div className="voice-consent"><p>{t("views.liveVoiceConsent")}</p><label><input type="checkbox" checked={consented} onChange={(event) => setConsented(event.target.checked)} />{t("views.liveVoiceConsentCheck")}</label><button className="secondary-button" type="button" disabled={!consented || voiceStatus === "requesting"} onClick={() => void connectVoice()}>{voiceStatus === "requesting" ? t("views.voiceRequesting") : t("views.connectVoice")}</button>{voiceStatus === "fallback" ? <span role="status">{t("views.voiceFallback")}</span> : null}</div> : null}<div className="panel-actions"><button className="text-button" type="button" onClick={onClose}>{t("common.close")}</button><button className="text-button" type="button" onClick={() => setShowConsent((current) => !current)}>{t("views.liveVoice")}</button></div></section>;
}

function ProgressView() {
  const t = useMichiTranslation();
  const { learner } = useLearner();
  const destinationStageIndex = proficiencyStages.findIndex((stage) => stage.id === productConfig.learningPolicy.interactionReadyStage);
  const learnerStageIndex = proficiencyStages.findIndex((stage) => stage.id === learner.activeStageId);
  return <><PageHeader title={t("views.progressTitle")} body={t("views.progressBody")} /><section className="progress-layout"><article className="skill-card"><h2>{t("views.skillEvidence")}</h2>{Object.entries(learner.skillScores).map(([skill, score]) => <div className="skill-row" key={skill}><div><span>{t(`skills.${skill}`)}</span><strong>{Math.round(score * 100)}%</strong></div><div className="skill-track"><span style={{ inlineSize: `${score * 100}%` }} /></div></div>)}</article><article className="destination-card"><span className="eyebrow">{t("views.firstDestination")}</span><strong>{productConfig.learningPolicy.interactionReadyStage.toUpperCase()}</strong><h2>{t("dashboard.interactionReady")}</h2><p>{t("dashboard.interactionReadyBody")}</p><div className="destination-steps">{proficiencyStages.slice(0, destinationStageIndex + 1).map((stage, index) => <span data-complete={index <= learnerStageIndex ? "true" : undefined} key={stage.id}>{stage.label} {t(stage.titleKey)}</span>)}</div></article><article className="assessment-card"><div className="assessment-card__header"><ClipboardCheck aria-hidden="true" /><div><span className="eyebrow">{t("views.humanReviewRequired")}</span><h2>{t("views.assessmentTitle")}</h2><p>{t("views.assessmentBody")}</p></div><span className="stage-chip">{t("views.assessmentStatus")}</span></div><ol>{japanInteractionReadyAssessment.tasks.map((task) => <li key={task.id}><strong>{task.category.replaceAll("-", " ")}</strong><span>{task.scenario}</span></li>)}</ol></article></section></>;
}

function ProfileView({ onOpenOnboarding }: { onOpenOnboarding: () => void }) {
  const t = useMichiTranslation();
  const { locale, setLocale } = useLocale();
  const { explanationLocale, setExplanationLocale } = useExplanationLocale();
  const { mode, setMode } = useJapaneseDisplay();
  const { plan } = useLearner();
  const dailyMinutes = plan?.dailyMinutes ?? productConfig.learningPolicy.defaultDailyMinutes;
  return <><PageHeader title={t("views.profileTitle")} body={t("views.profileBody")} /><section className="settings-card"><div className="setting-row"><div><Languages aria-hidden="true" /><span><strong>{t("views.languageLabel")}</strong><small>{t("views.interfaceHelp")}</small></span></div><select value={locale} onChange={(event) => setLocale(event.target.value as typeof locale)}>{productConfig.locales.map((candidate) => <option key={candidate.id} value={candidate.id}>{candidate.nativeLabel}</option>)}</select></div><div className="setting-row"><div><MessageCircleMore aria-hidden="true" /><span><strong>{t("views.explanationLabel")}</strong><small>{t("views.explanationHelp")}</small></span></div><select value={explanationLocale} onChange={(event) => setExplanationLocale(event.target.value as typeof explanationLocale)}>{productConfig.locales.map((candidate) => <option key={candidate.id} value={candidate.id}>{candidate.nativeLabel}</option>)}</select></div><div className="setting-row"><div><BookOpen aria-hidden="true" /><span><strong>{t("views.displayLabel")}</strong><small>{t("views.displayHelp")}</small></span></div><select value={mode} onChange={(event) => setMode(event.target.value as typeof mode)}>{japaneseDisplayModes.map((displayMode) => <option value={displayMode} key={displayMode}>{t(`views.display${displayMode[0].toUpperCase()}${displayMode.slice(1)}`)}</option>)}</select></div><div className="setting-row"><div><Clock3 aria-hidden="true" /><span><strong>{t("views.dailyPace")}</strong><small>{t("views.paceHelp")}</small></span></div><span>{t("common.minutes", { count: dailyMinutes })}</span></div><div className="setting-row"><div><Settings2 aria-hidden="true" /><span><strong>{t("views.learningPlanLabel")}</strong><small>{t("views.learningPlanHelp")}</small></span></div><button className="secondary-button" type="button" onClick={onOpenOnboarding}>{t("views.editLearningPlan")}</button></div></section></>;
}

async function recordLearningEvent(eventType: "answer-recorded" | "lesson-completed" | "review-rated" | "scenario-completed", nodeId: string, payload: Record<string, unknown>) {
  try {
    const { enqueueLearningEvent } = await import("@/lib/offline/database");
    await enqueueLearningEvent({
      eventType,
      curriculumVersionId: canonicalCurriculum.id,
      nodeId,
      occurredAt: new Date().toISOString(),
      payload,
    });
  } catch {
    // Core learning stays available when device storage is unavailable.
  }
}

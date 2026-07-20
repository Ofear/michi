"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Check, ChevronRight, Gauge, Volume2, X } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { useExplanationLocale, useExplanationTranslation } from "@/components/explanation-locale-provider";
import { useMichiTranslation } from "@/components/locale-provider";
import { JapaneseText } from "@/components/japanese-display";
import { productConfig } from "@/config/product";
import type { LessonDefinition } from "@/domain/types";
import { getLessonLocalization } from "@/lib/lesson/localization";

interface LessonRunnerProps {
  lesson: LessonDefinition;
  onClose: () => void;
  onComplete: () => void;
  onAnswer?: (result: { stepId: string; kind: "retrieval" | "production"; correct?: boolean; response: string }) => void;
}

export function LessonRunner({ lesson, onClose, onComplete, onAnswer }: LessonRunnerProps) {
  const t = useMichiTranslation();
  const explain = useExplanationTranslation();
  const { explanationLocale } = useExplanationLocale();
  const reduceMotion = useReducedMotion();
  const lessonContent = useMemo(
    () => getLessonLocalization(lesson, explanationLocale, productConfig.defaultLocale),
    [explanationLocale, lesson],
  );
  const [stepIndex, setStepIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [productionResponse, setProductionResponse] = useState("");
  const [checked, setChecked] = useState(false);
  const [complete, setComplete] = useState(false);
  const step = lesson.steps[stepIndex];
  const stepContent = lessonContent.steps[step.id];
  const isChoice = step.type === "choice";
  const isProduction = step.type === "production";
  const isCorrect = selectedOption === step.correctOptionId;

  useEffect(() => () => window.speechSynthesis?.cancel(), []);

  const playExample = (rate: number) => {
    if (!step.japanese || !("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(step.japanese);
    utterance.lang = "ja-JP";
    utterance.rate = rate;
    window.speechSynthesis.speak(utterance);
  };

  const advance = () => {
    window.speechSynthesis?.cancel();
    if (isChoice && !checked) {
      setChecked(true);
      if (selectedOption) onAnswer?.({ stepId: step.id, kind: "retrieval", correct: isCorrect, response: selectedOption });
      return;
    }
    if (isChoice && !isCorrect) {
      setChecked(false);
      setSelectedOption(null);
      return;
    }
    if (isProduction && !checked) {
      setChecked(true);
      onAnswer?.({ stepId: step.id, kind: "production", response: productionResponse.trim() });
      return;
    }
    if (stepIndex === lesson.steps.length - 1) {
      setComplete(true);
      onComplete();
      return;
    }
    setStepIndex((current) => current + 1);
    setChecked(false);
    setSelectedOption(null);
    setProductionResponse("");
  };

  return (
    <div className="lesson-overlay" role="dialog" aria-modal="true" aria-labelledby="lesson-dialog-title">
      <motion.section
        className="lesson-dialog"
        initial={false}
        animate={{ opacity: 1, y: 0, scale: 1 }}
      >
        <header className="lesson-dialog__header">
          <div>
            <span className="eyebrow">{complete ? explain("lesson.completed") : t("dashboard.lessonMeta", { stage: lesson.stageId.toUpperCase(), minutes: lesson.durationMinutes })}</span>
            <h2 id="lesson-dialog-title">{lessonContent.title}</h2>
          </div>
          <button className="icon-button" type="button" onClick={onClose} aria-label={t("common.close")}>
            <X aria-hidden="true" size={20} />
          </button>
        </header>

        <div className="lesson-progress" role="progressbar" aria-valuemin={1} aria-valuemax={lesson.steps.length} aria-valuenow={complete ? lesson.steps.length : stepIndex + 1} aria-label={t("lesson.progress", { current: stepIndex + 1, total: lesson.steps.length })}>
          <span style={{ inlineSize: `${complete ? 100 : ((stepIndex + 1) / lesson.steps.length) * 100}%` }} />
        </div>

        <AnimatePresence mode="wait">
          {complete ? (
            <motion.div className="lesson-complete" key="complete" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <div className="completion-mark"><Check aria-hidden="true" /></div>
              <h3>{explain("lesson.completed")}</h3>
              <p>{lessonContent.completedBody}</p>
              <button className="primary-button" type="button" onClick={onClose}>{t("common.close")}</button>
            </motion.div>
          ) : (
            <motion.div
              className="lesson-step"
              key={step.id}
              initial={false}
              animate={{ opacity: 1, x: 0 }}
              exit={reduceMotion ? undefined : { opacity: 0, x: -10 }}
            >
              <span className="eyebrow">{stepContent.eyebrow}</span>
              <h3>{stepContent.title}</h3>
              <p>{stepContent.body}</p>
              {step.japanese ? (
                <div className="japanese-example" lang="ja">
                  <JapaneseText className="japanese-example__text" kanji={step.japanese} kana={step.japanese} romaji={step.reading ?? step.japanese} />
                  {step.reading ? <span className="japanese-example__reading">{step.reading}</span> : null}
                  <div className="japanese-example__audio">
                    <button className="icon-button" type="button" onClick={() => playExample(1)} aria-label={t("common.playAudio")} title={t("common.playAudio")}><Volume2 aria-hidden="true" size={18} /></button>
                    <button className="icon-button" type="button" onClick={() => playExample(0.72)} aria-label={t("common.playSlowAudio")} title={t("common.playSlowAudio")}><Gauge aria-hidden="true" size={18} /></button>
                  </div>
                </div>
              ) : null}
              {step.options ? (
                <div className="choice-grid" role="radiogroup" aria-label={stepContent.title}>
                  {step.options.map((option) => (
                    <button
                      className="choice-button"
                      data-selected={selectedOption === option.id}
                      key={option.id}
                      type="button"
                      role="radio"
                      aria-checked={selectedOption === option.id}
                      onClick={() => { setSelectedOption(option.id); setChecked(false); }}
                      lang="ja"
                    >
                      {option.label}
                    </button>
                  ))}
                </div>
              ) : null}
              {isProduction ? (
                <div className="production-response">
                  <label htmlFor={`production-${step.id}`}>{explain("lesson.productionLabel")}</label>
                  <textarea
                    id={`production-${step.id}`}
                    lang="ja"
                    value={productionResponse}
                    onChange={(event) => { setProductionResponse(event.target.value); setChecked(false); }}
                    aria-describedby={`production-help-${step.id}`}
                    disabled={checked}
                  />
                  <small id={`production-help-${step.id}`}>{explain("lesson.productionHelp")}</small>
                  {checked && step.modelAnswer ? <p className="production-model" lang="ja"><span>{explain("lesson.productionSubmitted")}</span><strong>{step.modelAnswer}</strong></p> : null}
                </div>
              ) : null}
              {checked ? (
                isChoice ? <p className={isCorrect ? "answer-feedback answer-feedback--correct" : "answer-feedback answer-feedback--retry"} role="status">
                  {isCorrect ? stepContent.correctFeedback : stepContent.incorrectFeedback}
                </p> : null
              ) : null}
              <footer className="lesson-step__footer">
                <span>{t("lesson.progress", { current: stepIndex + 1, total: lesson.steps.length })}</span>
                <button className="primary-button" type="button" onClick={advance} disabled={(isChoice && !selectedOption) || (isProduction && !productionResponse.trim())}>
                  {isChoice && !checked ? t("common.check") : isProduction && !checked ? t("common.check") : stepIndex === lesson.steps.length - 1 ? t("common.finish") : t("common.continue")}
                  <ChevronRight aria-hidden="true" size={18} />
                </button>
              </footer>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.section>
    </div>
  );
}

"use client";

import { Check, ChevronLeft, ChevronRight, Languages, Target } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { useState } from "react";
import { useLocale, useMichiTranslation } from "@/components/locale-provider";
import { productConfig } from "@/config/product";
import { canonicalCurriculum } from "@/content/curriculum-graph";
import type { LearningPlan } from "@/domain/types";

const experienceOptions = [
  { id: "none", labelKey: "onboarding.noExperience", placementStage: "a0" },
  { id: "some", labelKey: "onboarding.someExperience", placementStage: "a0" },
  { id: "conversation", labelKey: "onboarding.conversationExperience", placementStage: "a1" },
] as const;

export function Onboarding({ onClose, onComplete }: { onClose: () => void; onComplete: (result: LearningPlan) => void }) {
  const t = useMichiTranslation();
  const { locale, setLocale } = useLocale();
  const reduceMotion = useReducedMotion();
  const [step, setStep] = useState(0);
  const [pathId, setPathId] = useState(canonicalCurriculum.paths[0].id);
  const [experience, setExperience] = useState<(typeof experienceOptions)[number]>(experienceOptions[0]);
  const [dailyMinutes, setDailyMinutes] = useState(productConfig.learningPolicy.defaultDailyMinutes);
  const totalSteps = 5;

  const complete = () => {
    onComplete({
      interfaceLocale: locale,
      activePathId: pathId,
      placementStageId: experience.placementStage,
      dailyMinutes,
    });
  };

  return (
    <div className="lesson-overlay" role="dialog" aria-modal="true" aria-labelledby="onboarding-title">
      <motion.section
        className="onboarding-dialog"
        initial={reduceMotion ? false : { opacity: 0, scale: 0.98, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
      >
        <header className="onboarding-header">
          <div><span className="eyebrow">{t("onboarding.eyebrow")}</span><h2 id="onboarding-title">{t("onboarding.title")}</h2></div>
          <button className="text-button" type="button" onClick={onClose}>{t("common.close")}</button>
        </header>
        <div className="onboarding-progress" role="progressbar" aria-valuemin={1} aria-valuemax={totalSteps} aria-valuenow={step + 1} aria-label={t("onboarding.step", { current: step + 1, total: totalSteps })}>
          {Array.from({ length: totalSteps }, (_, index) => <span data-active={index <= step} key={index} />)}
        </div>

        <div className="onboarding-body">
          {step === 0 ? <><Target className="onboarding-symbol" aria-hidden="true" /><p className="onboarding-intro">{t("onboarding.intro")}</p></> : null}
          {step === 1 ? <ChoiceStep title={t("onboarding.languageTitle")} icon={<Languages aria-hidden="true" />}>
            {productConfig.locales.map((candidate) => <ChoiceButton selected={locale === candidate.id} label={candidate.nativeLabel} onClick={() => setLocale(candidate.id)} key={candidate.id} />)}
          </ChoiceStep> : null}
          {step === 2 ? <ChoiceStep title={t("onboarding.goalTitle")} icon={<Target aria-hidden="true" />}>
            {canonicalCurriculum.paths.map((path) => <ChoiceButton selected={pathId === path.id} label={path.label} onClick={() => setPathId(path.id)} key={path.id} />)}
          </ChoiceStep> : null}
          {step === 3 ? <ChoiceStep title={t("onboarding.experienceTitle")}>
            {experienceOptions.map((option) => <ChoiceButton selected={experience.id === option.id} label={t(option.labelKey)} onClick={() => setExperience(option)} key={option.id} />)}
          </ChoiceStep> : null}
          {step === 4 ? <div className="onboarding-result"><div className="completion-mark"><Check aria-hidden="true" /></div><h3>{t("onboarding.resultTitle")}</h3><p>{t("onboarding.resultBody", { stage: experience.placementStage.toUpperCase(), minutes: dailyMinutes })}</p><div className="pace-options" aria-label={t("onboarding.paceTitle")}>{productConfig.learningPolicy.dailyPaceOptions.map((minutes) => <ChoiceButton selected={dailyMinutes === minutes} label={t("common.minutes", { count: minutes })} onClick={() => setDailyMinutes(minutes)} key={minutes} />)}</div><small>{t("onboarding.paceBody")}</small></div> : null}
        </div>

        <footer className="onboarding-footer">
          <button className="text-button" type="button" onClick={() => setStep((current) => Math.max(0, current - 1))} disabled={step === 0}><ChevronLeft aria-hidden="true" />{t("onboarding.back")}</button>
          <button className="primary-button" type="button" onClick={step === totalSteps - 1 ? complete : () => setStep((current) => current + 1)}>{step === totalSteps - 1 ? t("onboarding.finish") : t("onboarding.next")}<ChevronRight aria-hidden="true" /></button>
        </footer>
      </motion.section>
    </div>
  );
}

function ChoiceStep({ title, icon, children }: { title: string; icon?: React.ReactNode; children: React.ReactNode }) {
  return <section className="onboarding-choice-step"><div className="onboarding-choice-title">{icon}<h3>{title}</h3></div><div className="onboarding-choice-grid">{children}</div></section>;
}

function ChoiceButton({ selected, label, onClick }: { selected: boolean; label: string; onClick: () => void }) {
  return <button className="onboarding-choice" data-selected={selected} type="button" onClick={onClick}><span>{label}</span>{selected ? <Check aria-hidden="true" size={18} /> : null}</button>;
}

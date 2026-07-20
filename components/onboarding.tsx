"use client";

import { Check, ChevronLeft, ChevronRight, Languages, Target } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { useExplanationLocale } from "@/components/explanation-locale-provider";
import { japaneseDisplayModes, useJapaneseDisplay } from "@/components/japanese-display";
import { useLocale, useMichiTranslation } from "@/components/locale-provider";
import { productConfig } from "@/config/product";
import type { CurriculumVersion } from "@/domain/curriculum";
import type { LearningPlan } from "@/domain/types";

const onboardingSteps = ["intro", "interface", "explanation", "display", "goal", "experience", "result"] as const;

export function Onboarding({
  initialPlan,
  curriculum,
  onClose,
  onComplete,
}: {
  initialPlan: LearningPlan | null;
  curriculum: CurriculumVersion;
  onClose: () => void;
  onComplete: (result: LearningPlan) => void;
}) {
  const t = useMichiTranslation();
  const { locale, setLocale } = useLocale();
  const { explanationLocale, setExplanationLocale } = useExplanationLocale();
  const { mode, setMode } = useJapaneseDisplay();
  const initialPathId = initialPlan && curriculum.paths.some((path) => path.id === initialPlan.activePathId)
    ? initialPlan.activePathId
    : curriculum.paths[0].id;
  const [step, setStep] = useState(0);
  const [pathId, setPathId] = useState(initialPathId);
  const [experience, setExperience] = useState(() => productConfig.onboarding.experienceOptions.find(
    (option) => option.placementStageId === initialPlan?.placementStageId,
  ) ?? productConfig.onboarding.experienceOptions[0]);
  const [dailyMinutes, setDailyMinutes] = useState(initialPlan?.dailyMinutes ?? productConfig.learningPolicy.defaultDailyMinutes);
  const totalSteps = onboardingSteps.length;
  const activeStep = onboardingSteps[step];

  const complete = () => {
    onComplete({
      interfaceLocale: locale,
      explanationLocale,
      japaneseDisplayMode: mode,
      activePathId: pathId,
      placementStageId: experience.placementStageId,
      dailyMinutes,
    });
  };

  return (
    <div className="lesson-overlay" role="dialog" aria-modal="true" aria-labelledby="onboarding-title">
      <motion.section
        className="onboarding-dialog"
        initial={false}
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
          {activeStep === "intro" ? <><Target className="onboarding-symbol" aria-hidden="true" /><p className="onboarding-intro">{t("onboarding.intro")}</p></> : null}
          {activeStep === "interface" ? <ChoiceStep title={t("onboarding.languageTitle")} icon={<Languages aria-hidden="true" />}>
            {productConfig.locales.map((candidate) => <ChoiceButton selected={locale === candidate.id} label={candidate.nativeLabel} onClick={() => setLocale(candidate.id)} key={candidate.id} />)}
          </ChoiceStep> : null}
          {activeStep === "explanation" ? <ChoiceStep title={t("views.explanationLabel")} icon={<Languages aria-hidden="true" />}>
            {productConfig.locales.map((candidate) => <ChoiceButton selected={explanationLocale === candidate.id} label={candidate.nativeLabel} onClick={() => setExplanationLocale(candidate.id)} key={candidate.id} />)}
          </ChoiceStep> : null}
          {activeStep === "display" ? <ChoiceStep title={t("views.displayLabel")}>
            {japaneseDisplayModes.map((displayMode) => <ChoiceButton selected={mode === displayMode} label={t(`views.display${displayMode[0].toUpperCase()}${displayMode.slice(1)}`)} onClick={() => setMode(displayMode)} key={displayMode} />)}
          </ChoiceStep> : null}
          {activeStep === "goal" ? <ChoiceStep title={t("onboarding.goalTitle")} icon={<Target aria-hidden="true" />}>
            {curriculum.paths.map((path) => <ChoiceButton selected={pathId === path.id} label={path.label} onClick={() => setPathId(path.id)} key={path.id} />)}
          </ChoiceStep> : null}
          {activeStep === "experience" ? <ChoiceStep title={t("onboarding.experienceTitle")}>
            {productConfig.onboarding.experienceOptions.map((option) => <ChoiceButton selected={experience.id === option.id} label={t(option.labelKey)} onClick={() => setExperience(option)} key={option.id} />)}
          </ChoiceStep> : null}
          {activeStep === "result" ? <div className="onboarding-result"><div className="completion-mark"><Check aria-hidden="true" /></div><h3>{t("onboarding.resultTitle")}</h3><p>{t("onboarding.resultBody", { stage: experience.placementStageId.toUpperCase(), minutes: dailyMinutes })}</p><div className="pace-options" aria-label={t("onboarding.paceTitle")}>{productConfig.learningPolicy.dailyPaceOptions.map((minutes) => <ChoiceButton selected={dailyMinutes === minutes} label={t("common.minutes", { count: minutes })} onClick={() => setDailyMinutes(minutes)} key={minutes} />)}</div><small>{t("onboarding.paceBody")}</small></div> : null}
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

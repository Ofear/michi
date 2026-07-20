import { defineCommunicationLesson, type CommunicationLessonSeed } from "@/content/lessons/define-communication-lesson";

const c2Lesson = (seed: Omit<CommunicationLessonSeed, "stageId">) => defineCommunicationLesson({ ...seed, stageId: "c2" });

export const c2CapstoneLessons = [
  c2Lesson({
    id: "c2-foundation-precision-accountability", curriculumNodeId: "c2-foundation", durationMinutes: 12,
    skillIds: ["listening", "speaking", "interaction", "pragmatics"], title: "Make precision consequential", canDo: "Choose and repair language according to its semantic, institutional, relational, and safety consequences.",
    input: { japanese: "『安全が確認された』ではなく、『今回の試験で重大な問題は観測されなかった』と範囲を限定します。", reading: "Rather than ‘safety was confirmed,’ bound it to ‘no major issue was observed in this trial.’", note: "Expert precision aligns the grammatical claim with the actual evidence and future decision." },
    notice: { japanese: "語の意味　｜　証拠範囲　｜　制度的効果　｜　誤解時の被害　｜　訂正経路", reading: "meaning | evidence scope | institutional effect | harm | correction route", note: "C2 is not ornamented fluency; it is accountable control under complexity." },
    retrieve: { prompt: "What does the bounded claim avoid?", answer: "完全な安全を証明したという過大主張", distractors: ["試験の観測結果", "重大問題という基準"] },
    produce: { prompt: "Repair ‘the application was approved’ when only received", modelAnswer: "『承認された』ではなく、『申請が受理され、審査中である』が正確です。" },
    reflect: { japanese: "自然さより、現実の責任関係を正しく作る表現を選びます。", reading: "I choose language that creates accurate real-world responsibility over display.", note: "Correct visibly when the consequence changes." },
  }),
  c2Lesson({
    id: "c2-foundation-revisable-expertise", curriculumNodeId: "c2-foundation", durationMinutes: 12,
    skillIds: ["reading", "writing", "speaking", "pragmatics"], title: "Practice revisable expertise", canDo: "Offer a strong interpretation with evidence, limits, position, alternative models, and explicit revision conditions.",
    input: { japanese: "現時点では役割差が最も説明力を持ちます。ただし、非公式な記録が少ないため、新しい当事者資料で更新する必要があります。", reading: "Role difference currently explains most, but informal records are sparse, so new participant evidence should update the model.", note: "The account is usable now and designed to change with better evidence." },
    notice: { japanese: "現在の最良モデル　｜　根拠　｜　盲点　｜　代替説明　｜　更新条件", reading: "best current model | evidence | blind spot | alternative | update trigger", note: "Expert authority includes a disciplined path for self-correction." },
    retrieve: { prompt: "What should trigger revision?", answer: "新しい当事者資料", distractors: ["現在のモデルへの愛着", "役割差という語"] },
    produce: { prompt: "State a strong but revisable interpretation", modelAnswer: "制度上の権限差が中心だと考えますが、地域別データが不足しています。反例が得られればモデルを分けます。" },
    reflect: { japanese: "確信と修正可能性を対立させません。", reading: "I do not treat confidence and revisability as opposites.", note: "Name the evidence that would change the conclusion." },
  }),
  c2Lesson({
    id: "c2-guided-specialist-crisis", curriculumNodeId: "c2-guided-interaction", durationMinutes: 10,
    skillIds: ["listening", "speaking", "interaction", "register"], title: "Rehearse specialist crisis mediation", canDo: "Translate expert uncertainty into public action, mediate stakeholder concepts, correct an error, and preserve authority boundaries.",
    input: { japanese: "専門家の『検出限界未満』はゼロという意味ではありません。一般向けには、現時点の行動と測定限界を分けて説明します。", reading: "‘Below detection limit’ does not mean zero. For the public, explain current action separately from the measurement limit.", note: "The frame preserves specialist meaning while enabling immediate behavior." },
    notice: { japanese: "専門用語　→　残す区別　→　今の行動　→　不明点　→　更新時刻", reading: "term → invariant distinction → action → unknown → update", note: "Do not let translation, mediation, or urgency create unauthorized certainty." },
    retrieve: { prompt: "What must remain distinct?", answer: "測れないほど低いこととゼロ", distractors: ["専門家と一般の価値", "行動と更新時刻"] },
    produce: { prompt: "Give a public correction after expert review", modelAnswer: "訂正します。『影響なし』ではなく、『現行方法では影響を確認できていない』です。予防行動は継続し、17時に更新します。" },
    reflect: { japanese: "分かりやすさのために、重要な不確実性を削りません。", reading: "I do not remove material uncertainty for simplicity.", note: "Use official incident and field-review authority." },
  }),
  c2Lesson({
    id: "c2-guided-cultural-mediation", curriculumNodeId: "c2-guided-interaction", durationMinutes: 10,
    skillIds: ["listening", "speaking", "interaction", "pragmatics"], title: "Rehearse non-flattening cultural mediation", canDo: "Challenge an essentialist claim, represent conceptual difference, surface power, and build bounded shared action.",
    input: { japanese: "『文化が違う』だけでは原因を特定できません。誰の規範が制度になり、誰に負担が生じているかを確認しましょう。", reading: "‘Different culture’ alone does not identify cause. Let’s examine whose norm became institutional and who bears the burden.", note: "The mediation moves from broad difference to accountable process and impact." },
    notice: { japanese: "文化説明　→　制度　→　権力　→　当事者の概念　→　共同可能な行動", reading: "culture claim → institution → power → concepts → joint action", note: "Do not flatten real value differences or unequal harm into neutral misunderstanding." },
    retrieve: { prompt: "What must be examined?", answer: "制度化された規範と負担の分配", distractors: ["国民性だけ", "全員が同じだという前提"] },
    produce: { prompt: "Build action without conceptual consensus", modelAnswer: "公平性の定義は違いますが、二つの手続きから選べる試験と、負担を測る見直しには合意できます。" },
    reflect: { japanese: "合意の形が、弱い立場の沈黙に依存していないか確認します。", reading: "I check that agreement does not depend on silence from less powerful participants.", note: "Preserve dissent and remedy routes." },
  }),
  c2Lesson({
    id: "c2-checkpoint-receptive", curriculumNodeId: "c2-checkpoint", durationMinutes: 10,
    skillIds: ["listening", "reading", "interaction", "pragmatics"], title: "Checkpoint: interpret precision across domains", canDo: "Recover semantic distinctions, social indexing, specialist limits, layered voice, and mediation stakes in unfamiliar expert discourse.",
    input: { japanese: "『確認できない』は『存在しない』と同義ではなく、方法、対象、期間のいずれかが検出に不十分な可能性を残す。", reading: "‘Cannot confirm’ is not synonymous with ‘does not exist’; method, population, or period may be insufficient for detection.", note: "The receptive task requires preserving logical and methodological alternatives." },
    notice: { japanese: "同義でない語　｜　残る可能性　｜　分野上の含意　｜　誤読時の行動", reading: "non-equivalence | remaining possibilities | domain implication | action risk", note: "Expert comprehension tracks what a formulation deliberately does not establish." },
    retrieve: { prompt: "What remains possible?", answer: "方法・対象・期間が検出に不十分", distractors: ["存在しないことが証明済み", "確認方法は完全である"] },
    produce: { prompt: "Summarize without collapsing uncertainty", modelAnswer: "存在を否定したのではなく、現在の設計では確認できないため、結論を保留しています。" },
    reflect: { japanese: "細かな区別が、実際の判断をどう変えるか示します。", reading: "I state how a fine distinction changes the real decision.", note: "This checkpoint values consequence-aware interpretation." },
  }),
  c2Lesson({
    id: "c2-checkpoint-productive", curriculumNodeId: "c2-checkpoint", durationMinutes: 10,
    skillIds: ["speaking", "writing", "interaction", "register"], title: "Checkpoint: transfer and mediate under pressure", canDo: "Enter an unfamiliar consequential domain, preserve critical distinctions, coordinate perspectives, and issue a revisable accountable action.",
    input: { japanese: "分野の権限　→　重要語の区別　→　証拠と限界　→　当事者の概念　→　行動　→　訂正・更新", reading: "domain authority → distinctions → evidence and limits → concepts → action → correction/update", note: "The chain integrates specialist transfer, mediation, crisis language, and self-correction." },
    notice: { japanese: "何を知る　｜　何を知らない　｜　誰が決める　｜　誰が影響を受ける　｜　いつ変える", reading: "known | unknown | authority | affected | revision time", note: "A fluent answer fails if it invents authority or erases a material distinction." },
    retrieve: { prompt: "Which response is complete?", answer: "区別・権限・行動・更新条件を示す", distractors: ["断定だけを強くする", "専門用語を多く使うだけ"] },
    produce: { prompt: "Issue a bounded cross-domain recommendation", modelAnswer: "現在の資料では危険を否定できません。専門機関の判断まで予防措置を続け、影響を受ける側の支援を開始し、18時に更新します。" },
    reflect: { japanese: "専門家らしく聞こえることより、修正可能で安全な行動を作ります。", reading: "I build safe revisable action rather than merely sound expert.", note: "The checkpoint rewards transparent boundary setting." },
  }),
  c2Lesson({
    id: "c2-remediation-consequence-chain", curriculumNodeId: "c2-remediation", durationMinutes: 12,
    skillIds: ["listening", "speaking", "interaction", "pragmatics"], title: "Repair the broken consequence chain", canDo: "Locate whether semantic distinction, domain authority, evidence scope, perspective, power, action, or correction failed and restore it.",
    input: { japanese: "語の区別 → 権限 → 証拠範囲 → 視点と権力 → 行動 → 訂正・更新", reading: "distinction → authority → evidence scope → perspective and power → action → correction", note: "At C2, a tiny linguistic collapse can create large legal, safety, identity, or relational consequences." },
    notice: { japanese: "受理を承認にする　｜　未検出を不存在にする　｜　文化を本質化　｜　訂正を隠す", reading: "received as approved | undetected as absent | essentialize culture | hide correction", note: "Repair the real-world consequence before stylistic nuance." },
    retrieve: { prompt: "How do you repair ‘undetected’ reported as ‘absent’?", answer: "測定範囲と残る可能性を明示する", distractors: ["不存在をさらに強調する", "測定法を隠す"] },
    produce: { prompt: "Repair a culture-based overgeneralization", modelAnswer: "『この文化では全員そうする』という説明を撤回します。この組織の特定場面で観察された慣行です。" },
    reflect: { japanese: "訂正を能力低下と見なさず、専門的責任として実行します。", reading: "I treat correction as expert responsibility, not loss of competence.", note: "Complete the course only when repair remains possible under consequence." },
  }),
];

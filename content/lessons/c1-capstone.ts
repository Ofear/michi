import { defineCommunicationLesson, type CommunicationLessonSeed } from "@/content/lessons/define-communication-lesson";

const c1Lesson = (seed: Omit<CommunicationLessonSeed, "stageId">) => defineCommunicationLesson({ ...seed, stageId: "c1" });

export const c1CapstoneLessons = [
  c1Lesson({
    id: "c1-foundation-inference-control", curriculumNodeId: "c1-foundation", durationMinutes: 12,
    skillIds: ["listening", "speaking", "interaction", "pragmatics"], title: "Control inference in consequential talk", canDo: "Interpret implicit meaning, state the evidence for the interpretation, and verify it without overstating commitment.",
    input: { japanese: "方向性には賛成とのことですが、実施への参加は未決定という理解でよろしいでしょうか。", reading: "You support the direction, but participation in implementation remains undecided—is that correct?", note: "The check preserves the difference between alignment and commitment." },
    notice: { japanese: "聞こえた内容　＋　推論　＋　確信度　＋　確認", reading: "heard content + inference + confidence + check", note: "C1 interaction makes consequential inference inspectable." },
    retrieve: { prompt: "What remains undecided?", answer: "実施への参加", distractors: ["方向性への賛成", "確認する必要"] },
    produce: { prompt: "Check a reservation about operational readiness", modelAnswer: "技術には賛成ですが、現体制での開始には懸念があるという理解で合っていますか。" },
    reflect: { japanese: "察する力を、確認しない理由にしません。", reading: "I do not use inference skill as a reason to avoid verification.", note: "High-stakes shared meaning remains correctable." },
  }),
  c1Lesson({
    id: "c1-foundation-accountable-discourse", curriculumNodeId: "c1-foundation", durationMinutes: 12,
    skillIds: ["reading", "writing", "speaking", "register"], title: "Make complex discourse accountable", canDo: "Connect claim, evidence, limits, dissent, decision, and review conditions for an expert audience.",
    input: { japanese: "A案を推奨します。根拠は三事例ですが、長期費用は未確認です。費用への異論を記録し、三か月後に見直します。", reading: "We recommend A based on three cases; long-term cost is unverified. We record the cost objection and review after three months.", note: "The message remains actionable while exposing its evidential and procedural limits." },
    notice: { japanese: "主張　｜　根拠　｜　限界　｜　異論　｜　行動　｜　見直し", reading: "claim | evidence | limit | dissent | action | review", note: "Complexity is controlled through explicit relationships, not decorative formality." },
    retrieve: { prompt: "What is not yet verified?", answer: "長期費用", distractors: ["三事例の存在", "A案の推奨"] },
    produce: { prompt: "Give a bounded recommendation with review", modelAnswer: "短期結果を根拠に試験継続を提案します。ただし公平性は未確認なので、次回評価の必須条件とします。" },
    reflect: { japanese: "後から検証できる形で、判断と根拠を結びます。", reading: "I connect decision and rationale in a form that can be audited later.", note: "Accountability is a language outcome." },
  }),
  c1Lesson({
    id: "c1-guided-stakeholder-session", curriculumNodeId: "c1-guided-interaction", durationMinutes: 10,
    skillIds: ["listening", "speaking", "interaction", "pragmatics"], title: "Rehearse a contested stakeholder session", canDo: "Frame authority, balance expertise, reframe conflict, test convergence, and preserve material dissent.",
    input: { japanese: "今日は最終決定ではなく推奨案を作ります。利用者、安全、費用の三つの視点を必ず確認します。", reading: "Today we produce a recommendation, not a final decision. We will explicitly examine user, safety, and cost perspectives.", note: "The frame defines output and required lenses before debate." },
    notice: { japanese: "権限　→　視点　→　対立の構造　→　合意点　→　残る異論", reading: "authority → perspectives → conflict structure → agreement → dissent", note: "Do not use consensus language when the process produced only a majority or recommendation." },
    retrieve: { prompt: "What is today’s output?", answer: "最終決定ではなく推奨案", distractors: ["即時の実施命令", "議事録の削除"] },
    produce: { prompt: "Reframe a personal conflict and test a conditional recommendation", modelAnswer: "人物の問題ではなく、許容リスクの基準差として確認しましょう。安全確認を条件にA案を推奨できますか。" },
    reflect: { japanese: "少数意見が判断に影響する条件を記録します。", reading: "I record when minority evidence should change the decision.", note: "Legitimacy includes a route to reconsideration." },
  }),
  c1Lesson({
    id: "c1-guided-expert-briefing", curriculumNodeId: "c1-guided-interaction", durationMinutes: 10,
    skillIds: ["speaking", "listening", "interaction", "register"], title: "Rehearse an expert briefing and challenge", canDo: "Present a bounded recommendation, answer a hostile multi-part question, and correct the record under pressure.",
    input: { japanese: "推奨は限定導入です。効果の根拠は中程度ですが、長期費用は不確実です。全面導入を支持する結論ではありません。", reading: "The recommendation is limited rollout. Evidence of effect is moderate; long-term cost is uncertain. This does not support full rollout.", note: "The opening makes the conclusion and its boundary resistant to later overstatement." },
    notice: { japanese: "推奨範囲　｜　証拠の強さ　｜　未確認　｜　支持しない結論", reading: "recommendation scope | evidence strength | unknown | unsupported conclusion", note: "Under challenge, return to the exact claim before adding detail." },
    retrieve: { prompt: "What is not recommended?", answer: "全面導入", distractors: ["限定導入", "長期費用の確認"] },
    produce: { prompt: "Correct a claim that your study proves causality", modelAnswer: "因果関係を証明したとは述べていません。関連を示し、次の比較研究の仮説を提案しています。" },
    reflect: { japanese: "圧力があっても、証拠より強い結論に合わせません。", reading: "I do not strengthen the conclusion beyond the evidence under pressure.", note: "Promise follow-up only with a real owner and date." },
  }),
  c1Lesson({
    id: "c1-checkpoint-receptive", curriculumNodeId: "c1-checkpoint", durationMinutes: 10,
    skillIds: ["listening", "reading", "interaction", "pragmatics"], title: "Checkpoint: interpret layered expert discourse", canDo: "Recover position, implicit reservation, evidence status, audience alignment, and decision consequence from unfamiliar discourse.",
    input: { japanese: "反対するものではありませんが、現段階で承認するとなると、後戻りできる仕組みが必要でしょう。", reading: "I am not opposed, but approval at this stage would require a mechanism for reversal.", note: "The speaker offers conditional support, with reversibility as a necessary design condition." },
    notice: { japanese: "表面上の立場　｜　実質条件　｜　条件がない場合の含意　｜　必要な次の行動", reading: "surface stance | substantive condition | implication if absent | next action", note: "Do not record ‘not opposed’ as unconditional approval." },
    retrieve: { prompt: "What is required for approval?", answer: "後戻りできる仕組み", distractors: ["反対意見を消す", "直ちに全面実施する"] },
    produce: { prompt: "Summarize the position accurately", modelAnswer: "方針には反対していませんが、承認には撤回可能な設計が必要という立場です。" },
    reflect: { japanese: "含意を、発言者が認められる精度で要約します。", reading: "I summarize implication at a precision the speaker could endorse.", note: "This checkpoint values alignment over clever inference." },
  }),
  c1Lesson({
    id: "c1-checkpoint-productive", curriculumNodeId: "c1-checkpoint", durationMinutes: 10,
    skillIds: ["speaking", "writing", "interaction", "register"], title: "Checkpoint: lead a consequential decision exchange", canDo: "Frame, analyze, challenge, negotiate, and close an unfamiliar high-stakes exchange with accountable language.",
    input: { japanese: "目的と権限　→　利害と基準　→　根拠と限界　→　異論　→　条件付き決定　→　見直し", reading: "purpose and authority → interests and criteria → evidence and limits → dissent → conditional decision → review", note: "The chain integrates C1 interaction, rhetoric, negotiation, and facilitation." },
    notice: { japanese: "誰が決める　｜　何を根拠に　｜　何が未確認　｜　誰がいつ動く", reading: "who decides | based on what | unknowns | owner and time", note: "Fluent language is insufficient if it creates unauditable commitment." },
    retrieve: { prompt: "Which close is complete?", answer: "条件・担当・期限・見直しを含む決定", distractors: ["前向きに検討するだけ", "異論を記録しない合意"] },
    produce: { prompt: "Close a conditional expert-group recommendation", modelAnswer: "安全確認を条件にA案を推奨します。田中さんが金曜までに確認し、未達なら来週再検討します。費用への異論も記録します。" },
    reflect: { japanese: "相手の立場と、記録される決定を一致させます。", reading: "I align participants’ positions with the recorded decision.", note: "The checkpoint rewards repair when new evidence changes the close." },
  }),
  c1Lesson({
    id: "c1-remediation-accountability-chain", curriculumNodeId: "c1-remediation", durationMinutes: 12,
    skillIds: ["listening", "speaking", "interaction", "pragmatics"], title: "Repair the broken accountability chain", canDo: "Locate whether inference, evidence status, authority, dissent, condition, or ownership failed and restore it.",
    input: { japanese: "推論 → 根拠 → 権限 → 異論 → 条件 → 担当と見直し", reading: "inference → evidence → authority → dissent → condition → owner and review", note: "A sophisticated exchange can fail when one missing link turns discussion into unauthorized commitment." },
    notice: { japanese: "賛同を承認にする　｜　推測を事実にする　｜　条件を落とす　｜　異論を消す", reading: "support as approval | inference as fact | omit condition | erase dissent", note: "Repair the consequential distortion before polishing style." },
    retrieve: { prompt: "How do you repair support misrecorded as approval?", answer: "賛同範囲と未決定事項を明示する", distractors: ["承認済みとして進める", "発言を削除する"] },
    produce: { prompt: "Repair a conditional recommendation recorded as final", modelAnswer: "記録を訂正します。A案は安全確認を条件とする推奨で、最終承認ではありません。" },
    reflect: { japanese: "高度な表現より、責任関係の正確さを回復します。", reading: "I restore accountable relationships before advanced style.", note: "Return to the main path when meaning remains precise under pressure." },
  }),
];

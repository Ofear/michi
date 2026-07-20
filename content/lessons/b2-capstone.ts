import { defineCommunicationLesson, type CommunicationLessonSeed } from "@/content/lessons/define-communication-lesson";

const b2Lesson = (seed: Omit<CommunicationLessonSeed, "stageId">) => defineCommunicationLesson({ ...seed, stageId: "b2" });

export const b2CapstoneLessons = [
  b2Lesson({
    id: "b2-foundation-calibrated-position", curriculumNodeId: "b2-foundation", durationMinutes: 12,
    skillIds: ["listening", "speaking", "interaction", "pragmatics"], title: "Calibrate a detailed position", canDo: "State a position, evidence strength, meaningful limit, and implication without false certainty.",
    input: { japanese: "現時点のデータではA案が有力ですが、地方での結果はまだ分かりません。そのため、限定的な導入が妥当だと思います。", reading: "Current data favors option A, but rural results are unknown. Therefore a limited rollout seems appropriate.", note: "The conclusion is proportional to the evidence and preserves one material uncertainty." },
    notice: { japanese: "判断　＋　根拠の強さ　＋　限界　＋　次の行動", reading: "judgment + evidence strength + limit + next action", note: "B2 performance is defined by controlled nuance, not merely longer sentences." },
    retrieve: { prompt: "Why is the rollout limited?", answer: "地方での結果が未確認だから", distractors: ["A案に根拠がないから", "導入を永久に避けるため"] },
    produce: { prompt: "Recommend a trial while preserving uncertainty", modelAnswer: "利用者の反応はおおむね良いですが、長期的な費用は未確認です。まず三か月試すのが妥当だと思います。" },
    reflect: { japanese: "確信の強さを、根拠の強さに合わせます。", reading: "I match confidence to evidence strength.", note: "This principle transfers across work, media, and daily decisions." },
  }),
  b2Lesson({
    id: "b2-foundation-register-control", curriculumNodeId: "b2-foundation", durationMinutes: 12,
    skillIds: ["listening", "speaking", "interaction", "register"], title: "Preserve intent across registers", canDo: "Move a clear message between casual, polite, and formal settings without adding or removing commitment.",
    input: { japanese: "今日中に見てくれる？　｜　本日中に確認してもらえますか。　｜　本日中にご確認いただけますでしょうか。", reading: "Can you look today? | Could you confirm today? | Would you be able to confirm today?", note: "The social framing changes, while action and deadline remain stable." },
    notice: { japanese: "関係　｜　場面　｜　依頼の強さ　｜　変えてはいけない条件", reading: "relationship | setting | request force | invariant condition", note: "Formality must not silently weaken a required action into an optional hint." },
    retrieve: { prompt: "What stays constant across the examples?", answer: "今日中に確認する依頼", distractors: ["話者の関係", "文末の形"] },
    produce: { prompt: "Make ‘send this by three’ appropriate for a client", modelAnswer: "恐れ入りますが、本日3時までにこちらをお送りいただけますでしょうか。" },
    reflect: { japanese: "丁寧さと、伝える内容の明確さを両立させます。", reading: "I preserve both courtesy and message clarity.", note: "Repair explicitly if a register shift obscures intent." },
  }),
  b2Lesson({
    id: "b2-guided-collaborative-decision", curriculumNodeId: "b2-guided-interaction", durationMinutes: 10,
    skillIds: ["listening", "speaking", "interaction", "register"], title: "Rehearse a collaborative decision", canDo: "Frame a decision, surface criteria, challenge an assumption, and close with ownership.",
    input: { japanese: "今日は実施範囲を決めます。費用と利用者への影響を基準に、二案を比較しましょう。", reading: "Today we decide implementation scope. Let’s compare two options by cost and user impact.", note: "The opening establishes a decision and shared criteria before positions harden." },
    notice: { japanese: "決定　→　基準　→　根拠　→　異論　→　担当と期限", reading: "decision → criteria → evidence → challenge → owner and date", note: "Return to the criteria when discussion drifts toward preference alone." },
    retrieve: { prompt: "Which criteria govern the comparison?", answer: "費用と利用者への影響", distractors: ["参加者の年齢", "会議室の広さ"] },
    produce: { prompt: "Challenge one assumption and propose a next check", modelAnswer: "全員が同じ手順を使うという前提ですが、調査結果と違います。担当者が明日データを確認しませんか。" },
    reflect: { japanese: "異論を消さず、決定記録に残します。", reading: "I preserve material dissent in the decision record.", note: "A collaborative close makes both agreement and uncertainty visible." },
  }),
  b2Lesson({
    id: "b2-guided-formal-repair", curriculumNodeId: "b2-guided-interaction", durationMinutes: 10,
    skillIds: ["listening", "speaking", "interaction", "pragmatics"], title: "Rehearse a formal misunderstanding repair", canDo: "Detect an overcommitment, restate the agreed scope, and preserve rapport with a client or senior colleague.",
    input: { japanese: "すみません、私の説明が不十分でした。承認されたのは試験導入で、全体導入は結果を見てから判断します。", reading: "My explanation was incomplete. Approval covers the pilot; full rollout will be decided after results.", note: "The repair owns the unclear explanation and restores the exact commitment boundary." },
    notice: { japanese: "誤解を認める　＋　承認済み　＋　未決定　＋　次の判断条件", reading: "acknowledge misunderstanding + approved + undecided + decision condition", note: "Correct the record before the mistaken commitment spreads." },
    retrieve: { prompt: "What has actually been approved?", answer: "試験導入だけ", distractors: ["全体導入", "何も承認されていない"] },
    produce: { prompt: "Repair a mistaken promise about delivery", modelAnswer: "説明が分かりにくくて申し訳ありません。金曜日は試作品の提出日で、完成版は翌週です。" },
    reflect: { japanese: "関係を守るためにも、曖昧な同意を残しません。", reading: "To protect the relationship, I do not leave ambiguous agreement uncorrected.", note: "Follow up with an accurate written summary." },
  }),
  b2Lesson({
    id: "b2-checkpoint-receptive", curriculumNodeId: "b2-checkpoint", durationMinutes: 10,
    skillIds: ["listening", "reading", "interaction", "pragmatics"], title: "Checkpoint: recover stance and implication", canDo: "Identify claim, source, confidence, concession, and implied next action in unfamiliar detailed input.",
    input: { japanese: "効果がないとは言い切れませんが、現在の資料だけで全国実施を正当化するのは難しいでしょう。", reading: "We cannot say there is no effect, but current material hardly justifies nationwide implementation.", note: "The speaker leaves open limited effectiveness while rejecting the strength of evidence for a nationwide decision." },
    notice: { japanese: "否定していない点　｜　認めた限界　｜　実際の判断　｜　示唆される次の行動", reading: "not denied | conceded limit | actual judgment | implied next step", note: "Do not collapse qualified opposition into total rejection." },
    retrieve: { prompt: "What judgment is actually made?", answer: "今の資料では全国実施を正当化しにくい", distractors: ["効果が完全にない", "全国実施がすでに決まった"] },
    produce: { prompt: "Summarize the stance without making it stronger", modelAnswer: "効果の可能性は認めていますが、全国実施には証拠が不足しているという立場です。" },
    reflect: { japanese: "反対と留保、事実と推論を分けます。", reading: "I distinguish opposition from reservation, and fact from inference.", note: "This checkpoint rewards calibrated interpretation." },
  }),
  b2Lesson({
    id: "b2-checkpoint-productive", curriculumNodeId: "b2-checkpoint", durationMinutes: 10,
    skillIds: ["speaking", "writing", "interaction", "register"], title: "Checkpoint: produce a decision-ready response", canDo: "Respond to an unfamiliar complex request with clarification, evidence, tradeoffs, and an actionable close.",
    input: { japanese: "求められている成果　→　確認が必要な前提　→　根拠　→　選択肢　→　決定と担当", reading: "requested outcome → assumption to verify → evidence → options → decision and owner", note: "This frame works across client, community, and formal daily-life problems." },
    notice: { japanese: "目的　｜　不確実性　｜　関係者　｜　選択基準　｜　記録", reading: "purpose | uncertainty | stakeholders | criteria | record", note: "A complete response enables the next person to act without inventing missing commitments." },
    retrieve: { prompt: "Which close is operationally complete?", answer: "A案で合意し、田中さんが金曜までに確認する", distractors: ["よく考えておきます", "たぶんA案です"] },
    produce: { prompt: "Recommend one of two options and close with review", modelAnswer: "費用を抑えられるA案を推奨します。私が金曜日までに詳細を確認し、月曜日に最終判断しましょう。" },
    reflect: { japanese: "表現の難しさより、判断に必要な明確さを優先します。", reading: "I prioritize decision clarity over linguistic display.", note: "Strong B2 output remains repairable and audience-aware." },
  }),
  b2Lesson({
    id: "b2-remediation-nuance-chain", curriculumNodeId: "b2-remediation", durationMinutes: 12,
    skillIds: ["listening", "speaking", "interaction", "pragmatics"], title: "Repair the broken nuance chain", canDo: "Locate whether source, certainty, condition, scope, or register was lost and restore that element.",
    input: { japanese: "情報源 → 確信度 → 条件 → 適用範囲 → 相手に合う表現", reading: "source → confidence → condition → scope → audience-appropriate wording", note: "A sentence may be grammatically polished while one missing element changes its truth or force." },
    notice: { japanese: "伝聞を事実にする　｜　可能性を断定する　｜　条件を落とす　｜　範囲を広げる", reading: "hearsay as fact | possibility as certainty | omit condition | broaden scope", note: "Diagnose the semantic failure before changing vocabulary or politeness." },
    retrieve: { prompt: "How do you repair an overgeneralized claim?", answer: "証拠が扱う範囲に戻す", distractors: ["さらに強く断定する", "情報源を削除する"] },
    produce: { prompt: "Repair ‘this works everywhere’ using limited evidence", modelAnswer: "三都市の調査では効果が見られましたが、他の地域でも同じかはまだ分かりません。" },
    reflect: { japanese: "正確さを取り戻してから、場面に合う丁寧さを選びます。", reading: "I restore accuracy before selecting suitable politeness.", note: "Return to the main path when meaning survives register shifts and pressure." },
  }),
];

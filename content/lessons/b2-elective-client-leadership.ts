import { defineCommunicationLesson, type CommunicationLessonSeed } from "@/content/lessons/define-communication-lesson";

const b2Lesson = (seed: Omit<CommunicationLessonSeed, "stageId">) => defineCommunicationLesson({ ...seed, stageId: "b2" });
const nodeId = "b2-module-elective-client-leadership";

export const b2ClientLeadershipLessons = [
  b2Lesson({
    id: "b2-client-discovery", curriculumNodeId: nodeId, durationMinutes: 25,
    skillIds: ["listening", "speaking", "interaction", "register"], title: "Discover the decision behind a request", canDo: "Clarify business outcome, stakeholders, constraints, and decision timing before proposing work.",
    input: { japanese: "ご要望の背景にある目標と、最終的に判断される方、期限を確認させてください。", reading: "Please let me confirm the goal behind the request, who makes the final decision, and the deadline.", note: "Discovery separates the stated deliverable from the decision it must support." },
    notice: { japanese: "成果　｜　判断者　｜　制約　｜　期限　｜　成功基準", reading: "outcome | decision maker | constraints | timing | success criteria", note: "A proposal made before these are clear can optimize the wrong problem." },
    retrieve: { prompt: "What must be clarified before proposing?", answer: "目標・判断者・制約・期限", distractors: ["相手の趣味だけ", "資料の色だけ"] },
    produce: { prompt: "Ask how success will be judged", modelAnswer: "今回の取り組みが成功したかどうかは、どの指標で判断されますか。" },
    reflect: { japanese: "依頼されたものと、必要な成果を区別します。", reading: "I distinguish the requested item from the needed outcome.", note: "Use the distinction to reveal—not override—the client’s intent." },
  }),
  b2Lesson({
    id: "b2-client-proposal", curriculumNodeId: nodeId, durationMinutes: 25,
    skillIds: ["speaking", "writing", "interaction", "register"], title: "Present a decision-ready proposal", canDo: "Recommend an option with scope, assumptions, benefits, costs, risks, and a clear decision request.",
    input: { japanese: "A案を推奨します。初期範囲は二拠点、期間は三か月です。利用率を確認してから拡大するため、初期リスクを抑えられます。", reading: "We recommend option A: two sites over three months. Expansion follows usage review, limiting initial risk.", note: "The proposal connects scope and sequence to the buyer’s risk criterion." },
    notice: { japanese: "推奨案　｜　範囲　｜　前提　｜　効果　｜　リスク　｜　必要な判断", reading: "recommendation | scope | assumptions | benefit | risk | decision", note: "Name material exclusions so approval is informed." },
    retrieve: { prompt: "Why begin with two sites?", answer: "利用率を確認し初期リスクを抑えるため", distractors: ["拠点を永久に減らすため", "判断を不要にするため"] },
    produce: { prompt: "Recommend a pilot and request approval", modelAnswer: "まず一部門での試験導入を推奨します。効果を一か月確認したうえで拡大しますので、この進め方をご承認いただけますか。" },
    reflect: { japanese: "承認される範囲と、まだ決まらない範囲を明記します。", reading: "I state what approval covers and what remains undecided.", note: "A clear boundary prevents silent scope expansion." },
  }),
  b2Lesson({
    id: "b2-client-expectation", curriculumNodeId: nodeId, durationMinutes: 25,
    skillIds: ["listening", "speaking", "interaction", "pragmatics"], title: "Reset an unrealistic expectation", canDo: "Acknowledge the desired outcome, explain the constraint, and negotiate scope, quality, or timing.",
    input: { japanese: "月末完成という目標は理解しています。ただ、現在の範囲では品質確認の時間が不足します。範囲を絞るか、期限を一週間延ばす必要があります。", reading: "I understand the month-end goal, but current scope leaves too little quality-review time. We need to reduce scope or extend by one week.", note: "The response validates the goal, states the consequence, and offers explicit tradeoffs." },
    notice: { japanese: "目標を受け止める　＋　制約　＋　影響　＋　選択肢", reading: "acknowledge goal + constraint + impact + options", note: "Do not promise all three of fixed scope, quality, and deadline when evidence says they conflict." },
    retrieve: { prompt: "What two options are offered?", answer: "範囲を絞るか期限を延ばす", distractors: ["品質確認を隠す", "何も変更しない"] },
    produce: { prompt: "Trade delivery date against feature scope", modelAnswer: "今週中の公開を優先する場合は、検索機能を次回に分ける必要があります。どちらを優先されますか。" },
    reflect: { japanese: "できない理由だけでなく、選べる道を示します。", reading: "I offer viable paths, not only a reason something cannot be done.", note: "Escalate the tradeoff to the person authorized to choose it." },
  }),
  b2Lesson({
    id: "b2-client-risk", curriculumNodeId: nodeId, durationMinutes: 25,
    skillIds: ["speaking", "writing", "interaction", "pragmatics"], title: "Communicate risk proportionately", canDo: "Describe a risk using evidence, probability range, impact, mitigation, owner, and review trigger.",
    input: { japanese: "現時点では遅延の可能性は中程度です。外部承認が金曜日を過ぎると二週間影響します。担当者が木曜日に状況を再確認します。", reading: "Delay risk is currently moderate. Approval after Friday adds two weeks. The owner will review status Thursday.", note: "The risk statement is bounded by current evidence and connected to an action and trigger." },
    notice: { japanese: "根拠　｜　可能性　｜　影響　｜　軽減策　｜　担当　｜　再確認", reading: "evidence | probability | impact | mitigation | owner | review", note: "Avoid both false certainty and vague alarm." },
    retrieve: { prompt: "What triggers the two-week impact?", answer: "外部承認が金曜日を過ぎる", distractors: ["木曜日に確認する", "可能性が中程度である"] },
    produce: { prompt: "Escalate a dependency risk with a trigger", modelAnswer: "資料が水曜日までに届かない場合、試験開始が一週間遅れる可能性があります。火曜日に再確認します。" },
    reflect: { japanese: "リスクと、すでに起きた問題を区別します。", reading: "I distinguish a possible risk from an issue that has occurred.", note: "The distinction changes the required response." },
  }),
  b2Lesson({
    id: "b2-client-disagreement", curriculumNodeId: nodeId, durationMinutes: 25,
    skillIds: ["listening", "speaking", "interaction", "register"], title: "Challenge a senior view constructively", canDo: "Test an assumption, present contrary evidence, and preserve decision ownership in a formal relationship.",
    input: { japanese: "一点、前提を確認させてください。全利用者が同じ手順を使うという想定ですが、調査では三割が別の経路を選んでいます。", reading: "May I check one assumption? We expect all users to follow one process, but the study shows 30% choose another route.", note: "The challenge targets the assumption with evidence rather than the person." },
    notice: { japanese: "共通目的　＋　確認する前提　＋　反証　＋　判断への影響", reading: "shared goal + assumption + contrary evidence + decision impact", note: "Respect does not require withholding material evidence." },
    retrieve: { prompt: "What evidence challenges the assumption?", answer: "三割が別の経路を選ぶ", distractors: ["全員が同じ手順を使う", "調査が存在しない"] },
    produce: { prompt: "Question a cost assumption using new data", modelAnswer: "費用が変わらないという前提ですが、新しい見積もりでは一割上がっています。判断への影響を確認してもよろしいですか。" },
    reflect: { japanese: "最終判断と、判断に必要な異論を分けます。", reading: "I distinguish decision authority from the duty to surface relevant disagreement.", note: "Record the resulting decision and rationale." },
  }),
  b2Lesson({
    id: "b2-client-close", curriculumNodeId: nodeId, durationMinutes: 25,
    skillIds: ["speaking", "writing", "interaction", "register"], title: "Close an executive exchange", canDo: "Summarize the decision, rationale, owners, deadlines, dependencies, and escalation route.",
    input: { japanese: "本日はA案で合意しました。承認条件は費用上限の確認です。弊社が木曜日までに見積もりを更新し、御社は金曜日に最終判断します。", reading: "Today we agreed on option A, conditional on the cost ceiling. We update the estimate Thursday; you decide Friday.", note: "The close preserves conditionality and divides ownership precisely." },
    notice: { japanese: "決定　｜　条件　｜　双方の担当　｜　期限　｜　未解決事項", reading: "decision | condition | each owner | deadlines | open items", note: "Conditional agreement is not final approval until the condition is met." },
    retrieve: { prompt: "When is the final decision?", answer: "金曜日", distractors: ["木曜日", "すでに無条件で決定済み"] },
    produce: { prompt: "Confirm a conditional approval and next owners", modelAnswer: "試験導入は法務確認を条件に承認されました。私が資料を明日送り、佐藤様が来週ご判断されます。" },
    reflect: { japanese: "会議後の記録で、条件を無条件の決定に変えません。", reading: "My follow-up record does not turn a conditional decision into an unconditional one.", note: "Send the recap through the agreed channel." },
  }),
];

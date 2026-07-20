import { defineCommunicationLesson, type CommunicationLessonSeed } from "@/content/lessons/define-communication-lesson";

const b1Lesson = (seed: Omit<CommunicationLessonSeed, "stageId">) => defineCommunicationLesson({ ...seed, stageId: "b1" });
const nodeId = "b1-module-elective-team-operations";

export const b1TeamOperationsLessons = [
  b1Lesson({
    id: "b1-team-daily-report", curriculumNodeId: nodeId, durationMinutes: 25,
    skillIds: ["listening", "speaking", "interaction", "register"], title: "Report status to a team", canDo: "Give a short team update with progress, next action, risk, and requested help.",
    input: { japanese: "実装は八割終わりました。今日はテストを進めますが、データの確認で支援が必要です。", reading: "Implementation is eighty percent complete. I will work on testing today, but I need support checking the data.", note: "A team update makes the help request visible rather than hiding it after the status." },
    notice: { japanese: "進捗　｜　今日やること　｜　リスク　｜　必要な支援", reading: "progress | today’s work | risk | help needed", note: "Use concrete outputs and dates instead of only 忙しいです." },
    retrieve: { prompt: "What support is requested?", answer: "データの確認", distractors: ["実装を最初からする", "会議を中止する"] },
    produce: { prompt: "Report a blocked test and request access", modelAnswer: "テストは準備できましたが、権限がなくて進められません。アクセスの確認をお願いできますか。" },
    reflect: { japanese: "いつまでに支援が必要ですか。", reading: "By when is the support needed?", note: "Attach timing to a request so teammates can prioritize it." },
  }),
  b1Lesson({
    id: "b1-team-escalate", curriculumNodeId: nodeId, durationMinutes: 25,
    skillIds: ["listening", "speaking", "interaction", "pragmatics"], title: "Escalate a delivery risk", canDo: "Explain a risk, current impact, attempted mitigation, and decision needed from the appropriate person.",
    input: { japanese: "このままだと金曜日に間に合わない可能性があります。範囲を減らすか、日程を変えるか、今日決める必要があります。", reading: "At this rate we may not make Friday. We need to decide today whether to reduce scope or change the schedule.", note: "The escalation names probability, deadline impact, options, and decision timing." },
    notice: { japanese: "リスク　→　影響　→　対応済み　→　必要な決定", reading: "risk → impact → mitigation tried → decision needed", note: "Escalation is not blame; it enables a decision while options remain." },
    retrieve: { prompt: "What decision is needed?", answer: "範囲を減らすか日程を変えるか", distractors: ["誰を責めるか", "報告をやめるか"] },
    produce: { prompt: "Escalate a missing dependency with two options", modelAnswer: "必要なデータがまだ届いていません。明日の提出が難しいので、仮データで進めるか、期限を変えるか決めていただけますか。" },
    reflect: { japanese: "この判断をする担当者は誰ですか。", reading: "Who owns this decision?", note: "Route the escalation to the decision owner, not a broad audience by default." },
  }),
  b1Lesson({
    id: "b1-team-ownership", curriculumNodeId: nodeId, durationMinutes: 25,
    skillIds: ["listening", "speaking", "interaction", "writing"], title: "Clarify ownership and dependencies", canDo: "Map who owns each action, what it depends on, and the handoff condition.",
    input: { japanese: "私が下書きを作り、佐藤さんが確認します。承認後、田中さんが公開する流れです。", reading: "I will draft, Sato will review, and after approval Tanaka will publish.", note: "The sequence names owners and the approval dependency between actions." },
    notice: { japanese: "担当　｜　依存関係　｜　完了条件　｜　引き渡し", reading: "owner | dependency | completion condition | handoff", note: "A task is not handed off until the next owner knows where the artifact is and what status it has." },
    retrieve: { prompt: "What must happen before Tanaka publishes?", answer: "佐藤さんの確認と承認", distractors: ["新しい下書きを削除する", "会議を延期する"] },
    produce: { prompt: "Confirm owners for data, review, and submission", modelAnswer: "データは私、内容確認はリーさん、最終提出は田中さんが担当するということで合っていますか。" },
    reflect: { japanese: "終わったら、どこに記録しますか。", reading: "Where will completion be recorded?", note: "Use a shared source of truth for ownership and status." },
  }),
  b1Lesson({
    id: "b1-team-meeting-decision", curriculumNodeId: nodeId, durationMinutes: 25,
    skillIds: ["listening", "speaking", "interaction", "register"], title: "Drive a routine team decision", canDo: "Summarize options, invite concerns, and confirm a bounded team decision.",
    input: { japanese: "選択肢はAとBです。費用を優先するならA、時間ならBです。ほかに心配な点はありますか。", reading: "The options are A and B. A favors cost; B favors time. Are there other concerns?", note: "The facilitator states the tradeoff before inviting information that could change the choice." },
    notice: { japanese: "選択肢　｜　判断基準　｜　懸念　｜　決定", reading: "options | decision criterion | concern | decision", note: "A meeting should separate discussing information from confirming the choice." },
    retrieve: { prompt: "Which option favors time?", answer: "B", distractors: ["A", "決められない"] },
    produce: { prompt: "Recommend option A based on the agreed cost priority", modelAnswer: "費用を優先すると決めたので、今回はAで進めるのがいいと思います。" },
    reflect: { japanese: "では、Aで進め、明日見直すということでよろしいですか。", reading: "Then we proceed with A and review tomorrow, correct?", note: "Record the decision and any review condition." },
  }),
  b1Lesson({
    id: "b1-team-feedback", curriculumNodeId: nodeId, durationMinutes: 25,
    skillIds: ["listening", "speaking", "interaction", "pragmatics"], title: "Give actionable routine feedback", canDo: "Describe an observed effect, ask for a specific change, and confirm shared expectations.",
    input: { japanese: "説明が詳しくて助かりました。ただ、結論を最初に書いてもらえると、判断しやすくなります。", reading: "The detailed explanation helped. However, putting the conclusion first would make it easier to decide.", note: "The feedback acknowledges value, describes impact, and requests a behavior change." },
    notice: { japanese: "観察したこと　＋　影響　＋　具体的な変更", reading: "observation + effect + specific change", note: "Avoid guessing motive or describing the person’s character." },
    retrieve: { prompt: "What specific change is requested?", answer: "結論を最初に書く", distractors: ["説明を全部削除する", "もっと遅く送る"] },
    produce: { prompt: "Ask for earlier risk reporting", modelAnswer: "問題が分かった時点で共有してもらえると、対応しやすいです。" },
    reflect: { japanese: "次回は、結論と期限を最初に書くという理解で合っていますか。", reading: "Do we agree that next time the conclusion and deadline come first?", note: "Confirm the expected behavior, not only that feedback was heard." },
  }),
  b1Lesson({
    id: "b1-team-written-recap", curriculumNodeId: nodeId, durationMinutes: 25,
    skillIds: ["reading", "writing", "interaction", "register"], title: "Write an operational recap", canDo: "Write a concise decision record with actions, owners, dates, and unresolved risks.",
    input: { japanese: "決定：A案。担当：リー。期限：21日。未解決：データ利用の承認。", reading: "Decision: option A. Owner: Lee. Due: 21st. Unresolved: data-use approval.", note: "A scannable recap preserves what the team decided and what still blocks execution." },
    notice: { japanese: "決定事項　｜　アクション　｜　担当　｜　期限　｜　未解決", reading: "decision | action | owner | due date | unresolved", note: "Do not rewrite the entire conversation; record operational truth." },
    retrieve: { prompt: "What remains unresolved?", answer: "データ利用の承認", distractors: ["A案", "21日"] },
    produce: { prompt: "Write a four-line recap for a review due Friday", modelAnswer: "決定：修正版を提出。担当：私。期限：金曜日。確認：田中さん。" },
    reflect: { japanese: "認識が違う場合は、今日中に教えてください。", reading: "If your understanding differs, please tell me today.", note: "Invite correction while the decision is still easy to repair." },
  }),
];

import { defineCommunicationLesson, type CommunicationLessonSeed } from "@/content/lessons/define-communication-lesson";

const b1Lesson = (seed: Omit<CommunicationLessonSeed, "stageId">) => defineCommunicationLesson({ ...seed, stageId: "b1" });

export const b1CapstoneLessons = [
  b1Lesson({
    id: "b1-foundation-sustained-turn", curriculumNodeId: "b1-foundation", durationMinutes: 12,
    skillIds: ["listening", "speaking", "interaction", "grammar"], title: "Sustain a connected turn", canDo: "Give a position, reason, example, and check in one coherent everyday turn.",
    input: { japanese: "私は電車がいいと思います。時間が正確ですし、前に使ったときも便利でした。どう思いますか。", reading: "I think the train is good. It is punctual, and it was convenient when I used it before. What do you think?", note: "A connected turn makes a claim, supports it, grounds it, and returns the floor." },
    notice: { japanese: "考え　→　理由　→　例　→　相手への問い", reading: "view → reason → example → question", note: "The structure sustains interaction without turning the exchange into a speech." },
    retrieve: { prompt: "Which part returns the floor?", answer: "どう思いますか", distractors: ["電車がいい", "前に使ったとき"] },
    produce: { prompt: "Recommend a lodging option with reason, example, and question", modelAnswer: "駅の近くがいいと思います。移動しやすいですし、前回も便利でした。どう思いますか。" },
    reflect: { japanese: "長くなりすぎたら、要点を一文で言い直します。", reading: "If it becomes too long, I restate the main point in one sentence.", note: "Coherence and listener access matter more than maximum length." },
  }),
  b1Lesson({
    id: "b1-foundation-register-repair", curriculumNodeId: "b1-foundation", durationMinutes: 12,
    skillIds: ["listening", "speaking", "interaction", "register"], title: "Adapt and repair register", canDo: "Recognize a relationship shift and restate a message clearly when register or implication causes confusion.",
    input: { japanese: "すみません、少し言い方が分かりにくかったです。つまり、明日までに確認してほしいということです。", reading: "Sorry, my wording was unclear. What I mean is that I would like it checked by tomorrow.", note: "A repair can acknowledge the wording problem and restate the requested action directly." },
    notice: { japanese: "言い方が分かりにくかった　＋　つまり　＋　具体的な行動", reading: "wording was unclear + in other words + concrete action", note: "Do not hide a deadline or refusal behind increasing formality." },
    retrieve: { prompt: "What action is clarified?", answer: "明日までに確認する", distractors: ["明日会う", "確認をやめる"] },
    produce: { prompt: "Repair an indirect refusal into a clear boundary", modelAnswer: "言い方が分かりにくくてすみません。今回は参加できません。" },
    reflect: { japanese: "私の理解では〜ですが、合っていますか。", reading: "My understanding is…, is that right?", note: "When the other person is indirect, verify your interpretation without demanding they repeat identical wording." },
  }),
  b1Lesson({
    id: "b1-guided-disrupted-journey", curriculumNodeId: "b1-guided-interaction", durationMinutes: 10,
    skillIds: ["listening", "speaking", "interaction", "pragmatics"], title: "Rehearse a disrupted journey", canDo: "Understand a suspension, explain arrival constraints, compare alternatives, and verify a revised route.",
    input: { japanese: "この先は運休です。目的地と到着しなければならない時間を教えてください。", reading: "Service beyond here is suspended. Tell me your destination and required arrival time.", note: "The staff question requests the two constraints needed to build an alternative." },
    notice: { japanese: "目的地　＋　到着期限　＋　荷物や移動の制約", reading: "destination + arrival deadline + mobility/luggage constraints", note: "State constraints before accepting the first available route." },
    retrieve: { prompt: "Which reply gives destination and deadline?", answer: "金沢へ、今日の6時までに着きたいです", distractors: ["金沢はきれいだと思います", "6時の電車が好きです"] },
    produce: { prompt: "Negotiate and repeat back a two-transfer route", modelAnswer: "富山まで新幹線で行き、そこでバスに乗り換えるんですね。6時前に着けますか。" },
    reflect: { japanese: "遅れた場合の次の選択肢も確認します。", reading: "I also confirm the next option if the route is delayed.", note: "A robust plan includes a recovery point." },
  }),
  b1Lesson({
    id: "b1-guided-social-coordination", curriculumNodeId: "b1-guided-interaction", durationMinutes: 10,
    skillIds: ["listening", "speaking", "interaction", "pragmatics"], title: "Rehearse nuanced social coordination", canDo: "Respond to an invitation, clarify expectations, negotiate timing, and close without pressure.",
    input: { japanese: "よかったら、今度みんなで食事しませんか。まだ日程は決まっていません。", reading: "If you would like, shall we all have a meal sometime? The date is not decided yet.", note: "The invitation is genuine but provisional. Respond to interest first, then coordinate constraints." },
    notice: { japanese: "参加したい気持ち　｜　都合　｜　決まっていること／いないこと", reading: "interest | availability | decided/undecided details", note: "A warm response can still communicate a real limit." },
    retrieve: { prompt: "Which response shows interest but gives a constraint?", answer: "ぜひ参加したいですが、平日の夜は難しいです", distractors: ["いつでも絶対に大丈夫です", "理由は言いません"] },
    produce: { prompt: "Accept in principle and propose Saturday afternoon", modelAnswer: "ぜひ参加したいです。土曜日の午後なら都合がいいんですが、どうですか。" },
    reflect: { japanese: "まだ決まっていない点は、あとで確認しましょう。", reading: "Let’s confirm the undecided details later.", note: "Do not invent commitment where the group has only expressed interest." },
  }),
  b1Lesson({
    id: "b1-checkpoint-receptive", curriculumNodeId: "b1-checkpoint", durationMinutes: 10,
    skillIds: ["listening", "reading", "interaction", "pragmatics"], title: "Checkpoint: follow intent and consequence", canDo: "Recover the main request, reason, constraint, and final decision from unfamiliar connected input.",
    input: { japanese: "当初は予定どおり進めるつもりでしたが、確認が遅れたため、今回は範囲を減らすことになりました。", reading: "We initially planned to proceed as scheduled, but because confirmation was delayed, it was decided to reduce scope this time.", note: "Track the original plan, cause, and externally agreed final change." },
    notice: { japanese: "当初　｜　しかし／が　｜　ため　｜　ことになりました", reading: "initially | contrast | cause | decided arrangement", note: "The final arrangement, not the original intention, controls the next action." },
    retrieve: { prompt: "What was finally decided?", answer: "今回は範囲を減らす", distractors: ["予定どおり全部進める", "確認をしない"] },
    produce: { prompt: "Summarize the cause and final decision", modelAnswer: "確認が遅れたので、今回は範囲を減らすことになりました。" },
    reflect: { japanese: "誰が決めたのか、次に誰が動くのかを確認します。", reading: "I confirm who decided and who acts next.", note: "Passive or arrangement language can obscure ownership." },
  }),
  b1Lesson({
    id: "b1-checkpoint-productive", curriculumNodeId: "b1-checkpoint", durationMinutes: 10,
    skillIds: ["speaking", "writing", "interaction", "pragmatics"], title: "Checkpoint: negotiate a complete resolution", canDo: "Frame an unfamiliar problem, answer follow-up, compare remedies, and close with a verifiable agreement.",
    input: { japanese: "期待していた内容　→　実際の状態　→　確認できる証拠　→　必要な解決", reading: "expected state → actual state → verifiable evidence → needed resolution", note: "This frame supports food, transport, lodging, and other routine service problems." },
    notice: { japanese: "事実　｜　影響　｜　希望　｜　相手の制約　｜　合意", reading: "facts | impact | desired outcome | other constraints | agreement", note: "A successful interaction leaves both sides with the same next action." },
    retrieve: { prompt: "Which closing verifies solution, timing, and cost?", answer: "今日中に交換し、追加料金はないということですね", distractors: ["たぶん大丈夫です", "交換は好きです"] },
    produce: { prompt: "Resolve a cancelled reservation with one alternative", modelAnswer: "予約が確認できませんが、メールには番号があります。今日泊まれる同じ料金の部屋を用意できますか。" },
    reflect: { japanese: "最後に、合意した内容を自分の言葉で確認します。", reading: "At the end, I confirm the agreement in my own words.", note: "This checkpoint rewards repair and verification, not error-free performance." },
  }),
  b1Lesson({
    id: "b1-remediation-interaction-chain", curriculumNodeId: "b1-remediation", durationMinutes: 12,
    skillIds: ["listening", "speaking", "interaction", "pragmatics"], title: "Repair the broken interaction chain", canDo: "Diagnose whether intent, reason, constraint, response, or confirmation failed and rebuild only that link.",
    input: { japanese: "意図 → 理由 → 条件 → 相手の返答 → 合意の確認", reading: "intent → reason → constraint → response → confirmation", note: "Locate where shared understanding diverged before repeating the entire exchange." },
    notice: { japanese: "聞き取れない　｜　意味を取り違える　｜　条件を言わない　｜　確認しない", reading: "not hear | misinterpret | omit constraint | fail to confirm", note: "Each failure requires a different repair: repeat, paraphrase, add the missing condition, or summarize." },
    retrieve: { prompt: "Which repair fits a misunderstood intention?", answer: "つまり何をしてほしいのか、言い換えて確認する", distractors: ["同じ音を大きく繰り返す", "条件を全部削除する"] },
    produce: { prompt: "Repair an unclear request by restating its intent", modelAnswer: "言い方が分かりにくくてすみません。お願いしたいのは、明日までの確認です。" },
    reflect: { japanese: "完全な文より、共有できる次の行動を作ります。", reading: "I build a shared next action rather than a perfect sentence.", note: "Return to the main path when the interaction can recover under pressure." },
  }),
];

import { defineCommunicationLesson, type CommunicationLessonSeed } from "@/content/lessons/define-communication-lesson";

const b1Lesson = (seed: Omit<CommunicationLessonSeed, "stageId">) => defineCommunicationLesson({ ...seed, stageId: "b1" });
const nodeId = "b1-module-elective-n3-bridge";

export const b1N3BridgeLessons = [
  b1Lesson({
    id: "b1-n3-grammar-relations", curriculumNodeId: nodeId, durationMinutes: 25,
    skillIds: ["grammar", "reading", "writing", "interaction"], title: "Distinguish related grammar functions", canDo: "Compare similar intermediate patterns by function, stance, and sentence constraints.",
    input: { japanese: "ために　｜　ように　｜　ことになっている　｜　ことにしている", reading: "for the purpose | so that | it is arranged/rule | I make it my practice", note: "Translate less and identify whether the pattern expresses purpose, achievable state, external arrangement, or personal policy." },
    notice: { japanese: "忘れないようにメモする　｜　健康のために歩く", reading: "write a note so as not to forget | walk for health", note: "The verb and controllability help determine the suitable purpose pattern." },
    retrieve: { prompt: "Which pattern presents an external arrangement?", answer: "ことになっている", distractors: ["ことにしている", "ように見える"] },
    produce: { prompt: "Say that you make it a rule to confirm reservations", modelAnswer: "予約は前日に確認することにしています。" },
    reflect: { japanese: "この文型は、誰の決定を表していますか。", reading: "Whose decision does this pattern express?", note: "Connect grammar choice to agency and stance in real communication." },
  }),
  b1Lesson({
    id: "b1-n3-vocabulary-collocation", curriculumNodeId: nodeId, durationMinutes: 25,
    skillIds: ["vocabulary", "reading", "writing", "listening"], title: "Learn words through collocation", canDo: "Recognize intermediate vocabulary through the verbs and nouns it naturally combines with.",
    input: { japanese: "影響を受ける　｜　予定を変更する　｜　条件を満たす　｜　責任を持つ", reading: "be affected | change a plan | meet a condition | take responsibility", note: "A collocation provides syntax and context that a one-word translation misses." },
    notice: { japanese: "影響がある／影響を受ける／影響を与える", reading: "there is an effect | receive an effect | exert an effect", note: "Particle and verb change the participant roles." },
    retrieve: { prompt: "Which phrase means to meet a condition?", answer: "条件を満たす", distractors: ["条件を受ける", "条件が歩く"] },
    produce: { prompt: "Use 影響を受ける in a travel sentence", modelAnswer: "大雨で、多くの路線が影響を受けています。" },
    reflect: { japanese: "この言葉は、どの言葉と一緒に使われますか。", reading: "What words is this term used together with?", note: "Review the whole phrase in listening and production." },
  }),
  b1Lesson({
    id: "b1-n3-kanji-context", curriculumNodeId: nodeId, durationMinutes: 25,
    skillIds: ["kanji", "reading", "vocabulary", "writing"], title: "Resolve kanji readings in context", canDo: "Use compound, grammar, and topic context to choose a likely reading and meaning.",
    input: { japanese: "変更・変化　｜　確認・確実　｜　利用・便利", reading: "change/alteration | confirmation/certain | use/convenient", note: "Shared characters contribute meaning, while the full compound determines the reading and usage." },
    notice: { japanese: "生：生活・学生・生まれる", reading: "life | student | be born", note: "One character can have several readings; do not guess from the character alone." },
    retrieve: { prompt: "Which compound means confirmation?", answer: "確認", distractors: ["確実", "変化"] },
    produce: { prompt: "Write a sentence with 利用", modelAnswer: "このサービスは無料で利用できます。" },
    reflect: { japanese: "読めない漢字があっても、文全体の目的を確認します。", reading: "Even with an unreadable kanji, I check the purpose of the whole sentence.", note: "Keep a functional reading strategy instead of stopping at every unknown character." },
  }),
  b1Lesson({
    id: "b1-n3-reading-argument", curriculumNodeId: nodeId, durationMinutes: 25,
    skillIds: ["reading", "grammar", "vocabulary", "kanji"], title: "Track a short written argument", canDo: "Identify claim, supporting reason, contrast, and conclusion in an intermediate passage.",
    input: { japanese: "便利さは重要だ。しかし、費用だけでなく、安全性も考える必要がある。したがって、複数の条件を比べるべきだ。", reading: "Convenience is important. However, safety as well as cost must be considered. Therefore, multiple conditions should be compared.", note: "しかし turns the argument; だけでなく adds another criterion; したがって states the conclusion." },
    notice: { japanese: "主張　→　しかし　→　追加の理由　→　したがって", reading: "claim → however → additional reason → therefore", note: "Map relationships before evaluating vocabulary details." },
    retrieve: { prompt: "What conclusion does the passage reach?", answer: "複数の条件を比べるべきだ", distractors: ["費用だけを考える", "便利さは不要だ"] },
    produce: { prompt: "Summarize the claim and conclusion in plain Japanese", modelAnswer: "便利さだけでは決められません。安全や費用も比べたほうがいいという内容です。" },
    reflect: { japanese: "結論を支える理由は、本文のどこにありますか。", reading: "Where in the text is the reason supporting the conclusion?", note: "Cite the relationship, not only a matching keyword." },
  }),
  b1Lesson({
    id: "b1-n3-listening-intent", curriculumNodeId: nodeId, durationMinutes: 25,
    skillIds: ["listening", "interaction", "grammar", "vocabulary"], title: "Infer intent in a listening item", canDo: "Use hesitation, contrast, and final proposal to identify what a speaker wants the listener to do.",
    input: { japanese: "明日の会議なんですが、資料がまだそろっていなくて…。できれば、午後に変更できないでしょうか。", reading: "About tomorrow’s meeting—the materials are not ready yet… If possible, could we change it to the afternoon?", note: "The hesitation gives background, but the final request carries the intended action." },
    notice: { japanese: "〜なんですが　｜　〜なくて…　｜　できれば…", reading: "about… | not ready, so… | if possible…", note: "Listen through the unfinished background to the action proposal." },
    retrieve: { prompt: "What does the speaker want?", answer: "会議を午後に変更したい", distractors: ["資料を捨てたい", "会議を中止したと決めた"] },
    produce: { prompt: "Restate the request clearly", modelAnswer: "資料がまだそろっていないので、会議を午後に変えたいということですね。" },
    reflect: { japanese: "理由とお願いを分けて聞き取ります。", reading: "I listen separately for the reason and the request.", note: "Intent questions often depend on the final proposed action, not the first topic noun." },
  }),
  b1Lesson({
    id: "b1-n3-error-transfer", curriculumNodeId: nodeId, durationMinutes: 25,
    skillIds: ["reading", "listening", "writing", "interaction"], title: "Turn N3 errors into usable language", canDo: "Classify an intermediate test error and design a recognition-to-interaction remediation loop.",
    input: { japanese: "文法の選択ミス → 意味関係を比較 → 短文で確認 → 会話で使う", reading: "grammar-choice error → compare meaning relation → check in short sentences → use in conversation", note: "The remediation targets why the distractor looked plausible, then proves the distinction in use." },
    notice: { japanese: "知識不足　｜　処理時間　｜　読み違い　｜　選択肢の比較ミス", reading: "knowledge gap | processing time | misreading | distractor comparison error", note: "Each failure type needs a different next activity." },
    retrieve: { prompt: "What should follow a grammar distractor error?", answer: "二つの文型の意味関係を比較し、短文と会話で使う", distractors: ["正解の番号だけ覚える", "同じ問題をすぐ十回解く"] },
    produce: { prompt: "Create a transfer task for a missed なら conditional", modelAnswer: "相手が言った条件を聞いて、それならを使って助言する。" },
    reflect: { japanese: "試験で分かることと、実際に使えることを両方確認します。", reading: "I check both what I can recognize on the test and what I can use.", note: "The bridge adds N3 evidence without replacing spoken interaction." },
  }),
];

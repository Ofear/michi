import { defineCommunicationLesson, type CommunicationLessonSeed } from "@/content/lessons/define-communication-lesson";

const a2Lesson = (seed: Omit<CommunicationLessonSeed, "stageId">) => defineCommunicationLesson({ ...seed, stageId: "a2" });

const nodeId = "a2-module-elective-n4-bridge";

export const a2N4BridgeLessons = [
  a2Lesson({
    id: "a2-n4-grammar-evidence", curriculumNodeId: nodeId, durationMinutes: 25,
    skillIds: ["grammar", "reading", "writing", "interaction"], title: "Map grammar to communicative evidence", canDo: "Recognize an A2 grammar pattern and connect it to the task it performs.",
    input: { japanese: "てもいいですか　｜　なければなりません　｜　たことがあります", reading: "may I? | must | have experienced", note: "Study each pattern with its practical function: permission, obligation, or experience—not only its English label." },
    notice: { japanese: "ここで まっても いいですか。", reading: "May I wait here?", note: "The surrounding noun, particle, and verb determine what the grammar accomplishes in context." },
    retrieve: { prompt: "Which pattern asks permission?", answer: "ても いいですか", distractors: ["たことが あります", "なければ なりません"] },
    produce: { prompt: "Use an obligation pattern to say that a reservation is necessary", modelAnswer: "よやくしなければ なりません。" },
    reflect: { japanese: "この ぶんけいは、なにを するためですか。", reading: "What task is this pattern used to perform?", note: "If recognition is strong but use is weak, return the pattern to a spoken request or explanation." },
  }),
  a2Lesson({
    id: "a2-n4-vocabulary-networks", curriculumNodeId: nodeId, durationMinutes: 25,
    skillIds: ["vocabulary", "reading", "writing", "listening"], title: "Build vocabulary networks", canDo: "Organize high-frequency words by situation, relation, and contrast for faster retrieval.",
    input: { japanese: "予約・変更・確認・取消", reading: "reservation | change | confirmation | cancellation", note: "A practical network links actions that occur in the same workflow instead of storing unrelated translation pairs." },
    notice: { japanese: "増える ↔ 減る　｜　上がる ↔ 下がる", reading: "increase ↔ decrease | rise ↔ fall", note: "Contrasts make meaning and inflection easier to distinguish in reading and listening." },
    retrieve: { prompt: "Which word belongs to the reservation workflow and means change?", answer: "変更", distractors: ["運転", "食後"] },
    produce: { prompt: "Write a four-word network for transport disruption", modelAnswer: "遅れ・運休・乗り換え・再開" },
    reflect: { japanese: "この ことばは、どんな ばめんで つかいますか。", reading: "In what situation is this word used?", note: "Attach each test word to a sentence or notice you could encounter outside the test." },
  }),
  a2Lesson({
    id: "a2-n4-kanji-components", curriculumNodeId: nodeId, durationMinutes: 25,
    skillIds: ["kanji", "reading", "writing", "vocabulary"], title: "Use kanji components and compounds", canDo: "Use recurring components and compound families to infer and verify useful written meaning.",
    input: { japanese: "入・出　→　入口・出口・入場・出発", reading: "enter / exit → entrance / exit / admission / departure", note: "A familiar component narrows the meaning, while the full compound and context decide the reading." },
    notice: { japanese: "休 → 休日・休館・休止", reading: "rest → holiday / facility closed / suspended", note: "Compound families create a reusable reading strategy for signs and notices." },
    retrieve: { prompt: "Which compound means a facility is closed?", answer: "休館", distractors: ["入場", "出発"] },
    produce: { prompt: "Write the pair for entrance and exit", modelAnswer: "入口・出口" },
    reflect: { japanese: "よみかたが わからなくても、いみを かくにんします。", reading: "Even if I do not know the reading, I verify the meaning.", note: "In real interaction, use the visible text for pointing or search while continuing to learn the reading." },
  }),
  a2Lesson({
    id: "a2-n4-reading-timed", curriculumNodeId: nodeId, durationMinutes: 25,
    skillIds: ["reading", "kanji", "vocabulary", "grammar"], title: "Read a short text under time pressure", canDo: "Locate the purpose, key condition, and required action in a short timed text.",
    input: { japanese: "図書館は工事のため、8月1日から5日まで休館します。返却ポストは利用できます。", reading: "The library is closed Aug 1–5 for construction. The return box remains available.", note: "First identify facility and status, then dates, reason, and the exception that changes the required action." },
    notice: { japanese: "ため　｜　まで　｜　は利用できます", reading: "because of | until | remains available", note: "Function words organize the relationship among facts and often determine the correct answer." },
    retrieve: { prompt: "What remains available during the closure?", answer: "返却ポスト", distractors: ["図書館", "工事"] },
    produce: { prompt: "Summarize the notice in one actionable sentence", modelAnswer: "8がつ1にちから5にちまで としょかんは やすみですが、へんきゃくポストは つかえます。" },
    reflect: { japanese: "こたえの こんきょは、どこに ありますか。", reading: "Where is the evidence for the answer?", note: "Point to the exact phrase that supports the choice instead of relying on topic familiarity." },
  }),
  a2Lesson({
    id: "a2-n4-listening-structure", curriculumNodeId: nodeId, durationMinutes: 25,
    skillIds: ["listening", "vocabulary", "grammar", "interaction"], title: "Track a short listening task", canDo: "Identify the situation, decision point, and final choice in a short listening item.",
    input: { japanese: "3じは むずかしいので、4じに へんこうしましょう。", reading: "Three is difficult, so let’s change it to four.", note: "The first option may be rejected. Listen through the reason and change marker to find the final decision." },
    notice: { japanese: "でも　｜　それでは　｜　やっぱり", reading: "but | in that case | after all", note: "Discourse markers signal that the answer may change after the opening information." },
    retrieve: { prompt: "What is the final meeting time?", answer: "4じ", distractors: ["3じ", "まだ きまっていません"] },
    produce: { prompt: "Repeat the final decision and reason", modelAnswer: "3じは むずかしいので、4じですね。" },
    reflect: { japanese: "さいごに きまった ことは なんですか。", reading: "What was finally decided?", note: "This question links test listening to the confirmation skill needed in a real conversation." },
  }),
  a2Lesson({
    id: "a2-n4-transfer-plan", curriculumNodeId: nodeId, durationMinutes: 25,
    skillIds: ["reading", "writing", "listening", "interaction"], title: "Transfer test evidence into use", canDo: "Turn a weak test item into a targeted review and a real-world production task.",
    input: { japanese: "まちがい：助詞　→　例文　→　音読　→　会話で使用", reading: "error: particle → example → read aloud → use in conversation", note: "Classify why the answer failed, then practice the same distinction through recognition and production." },
    notice: { japanese: "知らない　｜　思い出せない　｜　読み違い　｜　聞き違い", reading: "unknown | could not recall | misread | misheard", note: "Different failure types need different remediation; repeating the same multiple-choice item is not enough." },
    retrieve: { prompt: "Which remediation follows a listening misperception?", answer: "みじかい おんせいで ききわけて、いって かくにんする", distractors: ["こたえだけ おぼえる", "かんじを 100かい かく"] },
    produce: { prompt: "Create a transfer task for a missed permission pattern", modelAnswer: "てもいいですかを つかって、しゃしんの きょかを きく。" },
    reflect: { japanese: "テストの ためだけでなく、つかえるように します。", reading: "I make it usable, not only for the test.", note: "The bridge preserves interaction practice while adding timed recognition and coverage evidence." },
  }),
];

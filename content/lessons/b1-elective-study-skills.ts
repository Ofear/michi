import { defineCommunicationLesson, type CommunicationLessonSeed } from "@/content/lessons/define-communication-lesson";

const b1Lesson = (seed: Omit<CommunicationLessonSeed, "stageId">) => defineCommunicationLesson({ ...seed, stageId: "b1" });
const nodeId = "b1-module-elective-study-skills";

export const b1StudySkillLessons = [
  b1Lesson({
    id: "b1-study-lecture-map", curriculumNodeId: nodeId, durationMinutes: 25,
    skillIds: ["listening", "reading", "writing", "vocabulary"], title: "Map a short lecture", canDo: "Identify topic, structure, key claim, and one supporting example in an accessible lecture.",
    input: { japanese: "今日は三つの点を説明します。まず背景、次に現在の課題、最後に今後の可能性です。", reading: "Today I will explain three points: first the background, next current issues, and finally future possibilities.", note: "Structure signals create a note-taking frame before details arrive." },
    notice: { japanese: "まず　｜　次に　｜　最後に　｜　重要なのは", reading: "first | next | finally | what is important is", note: "Use headings and keywords instead of transcribing every sentence." },
    retrieve: { prompt: "What is the second section?", answer: "現在の課題", distractors: ["背景", "今後の可能性"] },
    produce: { prompt: "Write a three-heading note frame", modelAnswer: "1 背景　2 現在の課題　3 今後の可能性" },
    reflect: { japanese: "例と主張を分けてメモします。", reading: "I note examples separately from claims.", note: "A memorable example may not be the lecture’s main conclusion." },
  }),
  b1Lesson({
    id: "b1-study-question", curriculumNodeId: nodeId, durationMinutes: 25,
    skillIds: ["listening", "speaking", "interaction", "register"], title: "Ask an academic clarification question", canDo: "State what was understood and ask a focused question about a term, relationship, or example.",
    input: { japanese: "二つの立場があることは分かりましたが、主な違いをもう一度説明していただけますか。", reading: "I understood that there are two positions, but could you explain the main difference again?", note: "A focused question demonstrates the understood frame and isolates the missing relationship." },
    notice: { japanese: "〜は分かりましたが　＋　〜を説明していただけますか", reading: "I understood…, but could you explain…", note: "Avoid a broad 分かりません when the gap can be named." },
    retrieve: { prompt: "What gap does the question target?", answer: "二つの立場の主な違い", distractors: ["立場が二つあること", "講義の時間"] },
    produce: { prompt: "Ask how the example supports the conclusion", modelAnswer: "この例が結論とどう関係するか、説明していただけますか。" },
    reflect: { japanese: "授業のあとで質問したほうがよければ、そうします。", reading: "If it is better to ask after class, I will do so.", note: "Use the course’s question channel and time norms." },
  }),
  b1Lesson({
    id: "b1-study-seminar", curriculumNodeId: nodeId, durationMinutes: 25,
    skillIds: ["listening", "speaking", "interaction", "pragmatics"], title: "Participate in a seminar exchange", canDo: "Refer to a prior point, add one reason or example, and invite a response.",
    input: { japanese: "先ほどの意見に関連して、利用者の立場も考える必要があると思います。例えば…。", reading: "Related to the earlier point, I think we also need to consider the user’s perspective. For example…", note: "Link the contribution to the discussion before adding a new angle." },
    notice: { japanese: "先ほどの〜に関連して　｜　別の見方として　｜　どう思いますか", reading: "related to the earlier | from another perspective | what do you think", note: "A seminar turn should be relevant, bounded, and open to response." },
    retrieve: { prompt: "Which phrase links to an earlier contribution?", answer: "先ほどの意見に関連して", distractors: ["話は変わりますが", "関係ありませんが"] },
    produce: { prompt: "Add a counterexample and invite discussion", modelAnswer: "別の見方として、この場合はうまくいかない例もあります。皆さんはどう思いますか。" },
    reflect: { japanese: "相手の意見を要約してから、自分の考えを加えます。", reading: "I summarize the other view before adding mine.", note: "Accurate uptake matters more than speaking length." },
  }),
  b1Lesson({
    id: "b1-study-source-summary", curriculumNodeId: nodeId, durationMinutes: 25,
    skillIds: ["reading", "writing", "speaking", "kanji"], title: "Summarize a source without flattening it", canDo: "State a source’s topic, main claim, support, and limitation in plain Japanese.",
    input: { japanese: "この文章は地域交通について述べ、利用者の減少が課題だと主張しています。ただし、調査地域は一つだけです。", reading: "This text discusses regional transport and argues that declining ridership is a problem. However, it studies only one area.", note: "The summary attributes the claim and preserves a visible limitation." },
    notice: { japanese: "テーマ　｜　筆者の主張　｜　根拠　｜　限界", reading: "topic | author’s claim | support | limitation", note: "Do not present the author’s claim as your own established fact." },
    retrieve: { prompt: "What limitation is identified?", answer: "調査地域が一つだけ", distractors: ["交通の話ではない", "利用者が増えている"] },
    produce: { prompt: "Summarize a source and one limitation", modelAnswer: "記事はオンライン学習の便利さを説明していますが、対象者が少ない点に注意が必要です。" },
    reflect: { japanese: "これは筆者の主張ですか、データの結果ですか。", reading: "Is this the author’s claim or a data result?", note: "Distinguish interpretation from reported evidence." },
  }),
  b1Lesson({
    id: "b1-study-assignment", curriculumNodeId: nodeId, durationMinutes: 25,
    skillIds: ["listening", "reading", "writing", "interaction"], title: "Clarify an assignment", canDo: "Confirm purpose, scope, format, deadline, and collaboration rules for an assignment.",
    input: { japanese: "レポートは2000字で、二つの資料を比較し、金曜日までにオンラインで提出するという理解で合っていますか。", reading: "Do I understand correctly that the report is 2,000 characters, compares two sources, and is submitted online by Friday?", note: "The repeat-back combines scope, method, format, channel, and deadline." },
    notice: { japanese: "目的　｜　分量　｜　使用資料　｜　提出方法　｜　期限", reading: "purpose | length | sources | submission method | deadline", note: "Ask about collaboration or tool use rather than assuming it is allowed." },
    retrieve: { prompt: "How many sources must be compared?", answer: "二つ", distractors: ["一つ", "指定されていない"] },
    produce: { prompt: "Ask whether dictionaries and translation tools are allowed", modelAnswer: "辞書や翻訳ツールを使ってもいいですか。使える範囲を教えてください。" },
    reflect: { japanese: "評価基準はどこで確認できますか。", reading: "Where can I check the assessment criteria?", note: "Use the published rubric to plan the work." },
  }),
  b1Lesson({
    id: "b1-study-support", curriculumNodeId: nodeId, durationMinutes: 25,
    skillIds: ["listening", "speaking", "interaction", "pragmatics"], title: "Request learning support", canDo: "Explain a specific learning barrier, what has been tried, and what support would help next.",
    input: { japanese: "講義の内容は読めば分かりますが、聞きながらメモを取るのが難しいです。資料を先にいただけますか。", reading: "I understand the lecture content when reading, but taking notes while listening is difficult. Could I receive the materials in advance?", note: "The request identifies the barrier, current strength, and a concrete support." },
    notice: { japanese: "困っている場面　｜　試したこと　｜　必要な支援", reading: "problem situation | what was tried | needed support", note: "Specific support requests are easier to evaluate and provide." },
    retrieve: { prompt: "What support is requested?", answer: "資料を先にもらう", distractors: ["授業をやめる", "試験を受けない"] },
    produce: { prompt: "Request captions because fast audio is hard to process", modelAnswer: "速い音声だけでは理解が難しいので、字幕を利用できますか。" },
    reflect: { japanese: "利用できる学習支援の窓口を教えてください。", reading: "Please tell me the available learning-support contact.", note: "Use the institution’s formal support process for accommodations." },
  }),
];

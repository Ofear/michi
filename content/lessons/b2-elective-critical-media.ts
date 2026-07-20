import { defineCommunicationLesson, type CommunicationLessonSeed } from "@/content/lessons/define-communication-lesson";

const b2Lesson = (seed: Omit<CommunicationLessonSeed, "stageId">) => defineCommunicationLesson({ ...seed, stageId: "b2" });
const nodeId = "b2-module-elective-critical-media";

export const b2CriticalMediaLessons = [
  b2Lesson({
    id: "b2-media-frame", curriculumNodeId: nodeId, durationMinutes: 25,
    skillIds: ["listening", "reading", "vocabulary", "pragmatics"], title: "Identify a media frame", canDo: "Compare what a report foregrounds, labels, attributes, and leaves outside its frame.",
    input: { japanese: "同じ出来事を、一方は『混乱』、もう一方は『抗議』と表現している。", reading: "One outlet calls the same event ‘disorder’; another calls it ‘protest.’", note: "Word choice directs attention to different interpretations without changing the underlying event." },
    notice: { japanese: "見出し　｜　呼び方　｜　原因の説明　｜　引用する人　｜　省略", reading: "headline | labels | causal account | quoted voices | omission", note: "A frame is detected through comparison and evidence, not disagreement with the conclusion." },
    retrieve: { prompt: "What differs between the reports?", answer: "出来事の呼び方と解釈の焦点", distractors: ["出来事が二回起きた", "日本語の文字数だけ"] },
    produce: { prompt: "Compare two labels without declaring either neutral", modelAnswer: "A紙は『負担』、B紙は『投資』と呼び、費用の意味づけが異なります。" },
    reflect: { japanese: "自分が好む枠組みも、同じ基準で調べます。", reading: "I examine my preferred frame by the same criteria.", note: "Critical reading is symmetrical." },
  }),
  b2Lesson({
    id: "b2-media-source", curriculumNodeId: nodeId, durationMinutes: 25,
    skillIds: ["reading", "kanji", "vocabulary", "pragmatics"], title: "Trace a claim to its source", canDo: "Distinguish firsthand evidence, attributed reporting, commentary, and unsupported repetition.",
    input: { japanese: "記事は『関係者によると』と述べていますが、資料へのリンクも、発言者の立場も示していません。", reading: "The article says ‘according to a person involved’ but gives neither a source document nor the speaker’s position.", note: "The attribution exists but its independence, access, and verifiability remain unclear." },
    notice: { japanese: "一次資料　｜　現場取材　｜　匿名情報　｜　論評　｜　転載", reading: "primary source | field reporting | anonymous source | commentary | repost", note: "A claim repeated by many pages may still originate from one unverified source." },
    retrieve: { prompt: "What is missing from the attribution?", answer: "資料と発言者の立場", distractors: ["記事の文字", "関係者という語"] },
    produce: { prompt: "State that many posts trace back to one report", modelAnswer: "複数の投稿がありますが、情報源をたどると同じ一件の記事に基づいています。" },
    reflect: { japanese: "共有する前に、主張がどこから来たかを確認します。", reading: "Before sharing, I check where the claim originated.", note: "Source quality and claim strength should match." },
  }),
  b2Lesson({
    id: "b2-media-editing", curriculumNodeId: nodeId, durationMinutes: 25,
    skillIds: ["listening", "reading", "interaction", "pragmatics"], title: "Notice editing and context loss", canDo: "Compare a clip or quotation with surrounding material and state what context changes the interpretation.",
    input: { japanese: "短い動画では賛成に見えますが、直前には『条件が満たされれば』と言っています。", reading: "The short clip appears supportive, but immediately before it the speaker says ‘if the conditions are met.’", note: "Removing the condition changes qualified support into unconditional support." },
    notice: { japanese: "切り取りの開始点　｜　終了点　｜　省かれた条件　｜　編集順序", reading: "clip start | end | omitted condition | edit order", note: "Editing always selects; the question is whether selection materially distorts meaning." },
    retrieve: { prompt: "What changes the interpretation?", answer: "直前の条件付き表現", distractors: ["動画が短いことだけ", "賛成という漢字"] },
    produce: { prompt: "Explain how an omitted sentence changes a quote", modelAnswer: "引用だけでは反対に見えますが、次の文では代替案を支持しています。" },
    reflect: { japanese: "元の長い資料で、前後を確認します。", reading: "I check the surrounding material in the longer source.", note: "Describe the change precisely rather than alleging intent without evidence." },
  }),
  b2Lesson({
    id: "b2-media-humor", curriculumNodeId: nodeId, durationMinutes: 25,
    skillIds: ["listening", "interaction", "vocabulary", "pragmatics"], title: "Interpret humor and reference cautiously", canDo: "Use tone, shared reference, audience response, and explicit context to test an interpretation of humor.",
    input: { japanese: "この『また伝説を作った』は本当に褒めていますか。それとも、前の失敗を踏まえた皮肉ですか。", reading: "Does ‘made history again’ genuinely praise them, or is it irony referring to a previous failure?", note: "The phrase alone permits both readings; shared history and audience response help disambiguate." },
    notice: { japanese: "表面の意味　｜　共有された出来事　｜　声の調子　｜　相手の反応", reading: "literal meaning | shared event | tone | audience response", note: "Do not treat every mismatch between words and context as sarcasm." },
    retrieve: { prompt: "What evidence can distinguish praise from irony?", answer: "前の出来事・調子・相手の反応", distractors: ["文の長さだけ", "伝説という単語だけ"] },
    produce: { prompt: "Ask whether a reference is affectionate teasing", modelAnswer: "今の言い方は、前の出来事を使った親しい冗談ですか。" },
    reflect: { japanese: "分からない冗談に、分かったふりをしません。", reading: "I do not pretend to understand an unclear joke.", note: "A light clarification is safer than repeating a potentially harmful reference." },
  }),
  b2Lesson({
    id: "b2-media-community", curriculumNodeId: nodeId, durationMinutes: 25,
    skillIds: ["reading", "writing", "interaction", "register"], title: "Enter a fan community with context", canDo: "Recognize community-specific shorthand, disagreement norms, and spoiler or attribution expectations.",
    input: { japanese: "このタグでは最新話の内容を扱います。未視聴の方のため、本文の前に注意書きを入れてください。", reading: "This tag discusses the newest episode. Add a warning before the text for people who have not watched it.", note: "Participation requires understanding local information boundaries, not only vocabulary." },
    notice: { japanese: "タグの用途　｜　ネタバレ範囲　｜　引用元　｜　異論の出し方", reading: "tag purpose | spoiler boundary | attribution | disagreement norm", note: "Community norms are local and change; observe current pinned guidance." },
    retrieve: { prompt: "What should appear before the post?", answer: "最新話のネタバレ注意", distractors: ["結末を見出しに書く", "引用元を消す"] },
    produce: { prompt: "Disagree with an interpretation and cite the scene", modelAnswer: "私は少し違う読み方をしました。第三話の最後の発言から、本人はまだ迷っていると思います。" },
    reflect: { japanese: "作品の批評と、参加者への攻撃を分けます。", reading: "I distinguish critique of the work from attacks on participants.", note: "Follow platform and community safety rules." },
  }),
  b2Lesson({
    id: "b2-media-participate", curriculumNodeId: nodeId, durationMinutes: 25,
    skillIds: ["speaking", "writing", "interaction", "pragmatics"], title: "Contribute a calibrated public response", canDo: "Summarize a claim fairly, identify evidence status, add a bounded view, and invite correction.",
    input: { japanese: "記事は制度の効果を主張していますが、示されているのは三都市の短期データです。この範囲では有望ですが、全国への一般化には追加調査が必要だと思います。", reading: "The article claims effectiveness, but presents short-term data from three cities. It is promising within that scope; nationwide generalization needs more study.", note: "The response preserves the original claim, evidence boundary, and its own qualified conclusion." },
    notice: { japanese: "相手の主張　＋　証拠の状態　＋　自分の見解　＋　修正可能性", reading: "their claim + evidence status + your view + openness to correction", note: "Do not amplify an uncertain claim in the act of criticizing it." },
    retrieve: { prompt: "What limits the conclusion?", answer: "三都市の短期データ", distractors: ["制度という言葉", "記事が日本語であること"] },
    produce: { prompt: "Write a fair response to a preliminary result", modelAnswer: "初期結果は改善を示しています。ただし対象が少ないため、効果が確定したとはまだ言えません。" },
    reflect: { japanese: "誤りが分かったら、元の投稿も訂正します。", reading: "If I learn it is wrong, I correct the original post too.", note: "Responsible participation includes visible correction." },
  }),
];

import { defineCommunicationLesson, type CommunicationLessonSeed } from "@/content/lessons/define-communication-lesson";

const b1Lesson = (seed: Omit<CommunicationLessonSeed, "stageId">) => defineCommunicationLesson({ ...seed, stageId: "b1" });
const nodeId = "b1-module-elective-genre-listening";

export const b1GenreListeningLessons = [
  b1Lesson({
    id: "b1-genre-drama", curriculumNodeId: nodeId, durationMinutes: 25,
    skillIds: ["listening", "interaction", "vocabulary", "pragmatics"], title: "Follow a drama scene", canDo: "Use relationship, setting, and reaction to follow the main conflict in a short drama scene.",
    input: { japanese: "約束したよね。— したけど、こんなに遅くなるとは思わなかったんだ。", reading: "You promised, right? — I did, but I did not expect it to become this late.", note: "Pronouns and subjects may be omitted; the relationship and emotional reaction carry much of the scene." },
    notice: { japanese: "〜よね　｜　〜けど　｜　〜とは思わなかった", reading: "you know/right | but | did not expect that", note: "Track what expectation was violated before trying to identify every word." },
    retrieve: { prompt: "What is the conflict about?", answer: "a promise and unexpected lateness", distractors: ["the price of a ticket", "a restaurant order"] },
    produce: { prompt: "Summarize the scene neutrally", modelAnswer: "一人は約束が守られなかったと感じています。もう一人は、遅くなると思わなかったと説明しています。" },
    reflect: { japanese: "二人の関係は、話し方からどう見えますか。", reading: "What does their speech suggest about their relationship?", note: "Treat relationship inference as evidence-based, not certain fact." },
  }),
  b1Lesson({
    id: "b1-genre-variety", curriculumNodeId: nodeId, durationMinutes: 25,
    skillIds: ["listening", "interaction", "vocabulary", "pragmatics"], title: "Navigate variety-show overlap", canDo: "Identify the central action and reaction despite overlapping speech, captions, and exaggerated delivery.",
    input: { japanese: "え、本当に？　ちょっと待って、それは聞いてない！", reading: "What, really? Wait—that is news to me!", note: "Fast reactions can be formulaic and exaggerated for entertainment. Visual captions may highlight a punchline rather than provide a full transcript." },
    notice: { japanese: "驚き　｜　つっこみ　｜　繰り返し　｜　テロップ", reading: "surprise | corrective/comic retort | repetition | on-screen caption", note: "First identify who did what and why the reaction occurred." },
    retrieve: { prompt: "What attitude does それは聞いてない express?", answer: "surprise that information was not shared", distractors: ["formal agreement", "a weather forecast"] },
    produce: { prompt: "Explain the reaction in plain Japanese", modelAnswer: "予想していない情報を聞いて、驚いています。" },
    reflect: { japanese: "字幕は、話した内容の全部ですか。", reading: "Are the captions everything that was said?", note: "Do not assume entertainment captions are complete or neutral." },
  }),
  b1Lesson({
    id: "b1-genre-documentary", curriculumNodeId: nodeId, durationMinutes: 25,
    skillIds: ["listening", "reading", "vocabulary", "kanji"], title: "Follow documentary exposition", canDo: "Track topic, time change, cause, and example in an accessible documentary segment.",
    input: { japanese: "かつてこの町では漁業が中心でした。しかし、人口の減少に伴い、産業の形も変わってきました。", reading: "Fishing once centered this town. However, as the population declined, the form of industry also changed.", note: "かつて sets the past frame; しかし marks contrast; に伴い presents a linked change." },
    notice: { japanese: "かつて　｜　現在では　｜　〜に伴い　｜　その例として", reading: "formerly | currently | along with | as an example", note: "Documentary narration often compresses long change into a few relationship markers." },
    retrieve: { prompt: "What changed along with population decline?", answer: "産業の形", distractors: ["町の名前", "海の場所"] },
    produce: { prompt: "Summarize the historical change", modelAnswer: "以前は漁業が中心でしたが、人口が減る中で産業も変化しました。" },
    reflect: { japanese: "映像は、説明の根拠ですか、それとも例ですか。", reading: "Is the image evidence for the explanation, or an example?", note: "Visual sequencing can suggest relationships that narration does not explicitly claim." },
  }),
  b1Lesson({
    id: "b1-genre-interview", curriculumNodeId: nodeId, durationMinutes: 25,
    skillIds: ["listening", "speaking", "interaction", "pragmatics"], title: "Track an interview answer", canDo: "Distinguish the interviewer’s question, the answer’s main claim, supporting experience, and qualification.",
    input: { japanese: "成功の理由は何ですか。— 一つではありませんが、特に大きかったのは地域との協力だと思います。", reading: "What caused the success? — There was not one reason, but I think collaboration with the community was especially important.", note: "The answer rejects a single cause, then highlights one factor with a personal-evaluation marker." },
    notice: { japanese: "一つではない　｜　特に　｜　〜と思います", reading: "not one | especially | I think", note: "Preserve the qualification when summarizing the highlighted factor." },
    retrieve: { prompt: "Does the speaker claim one single cause?", answer: "いいえ、複数あるが地域との協力を重視している", distractors: ["はい、協力だけが原因", "理由は分からない"] },
    produce: { prompt: "Summarize the qualified answer", modelAnswer: "理由は一つではないものの、地域との協力が特に重要だったと話しています。" },
    reflect: { japanese: "質問に直接答えた部分はどこですか。", reading: "Where is the part that directly answers the question?", note: "Interview answers may delay the direct response with context." },
  }),
  b1Lesson({
    id: "b1-genre-podcast", curriculumNodeId: nodeId, durationMinutes: 25,
    skillIds: ["listening", "interaction", "vocabulary", "grammar"], title: "Follow conversational audio", canDo: "Track topic shifts, anecdotes, and the host’s return to the main point without visual support.",
    input: { japanese: "話が少しそれましたが、戻ると、今日のポイントは準備を早めに始めることです。", reading: "We drifted a little, but returning to the topic, today’s point is to start preparing early.", note: "Explicit return markers help recover after an anecdote or side topic." },
    notice: { japanese: "そういえば　｜　話がそれましたが　｜　話を戻すと　｜　要するに", reading: "speaking of which | we digressed | returning | in short", note: "Use markers to decide what belongs in notes and what was a side story." },
    retrieve: { prompt: "What is the main point after the return?", answer: "準備を早めに始める", distractors: ["話を続けない", "今日の予定を変える"] },
    produce: { prompt: "Summarize a return to the main point", modelAnswer: "途中で別の話もありましたが、主なポイントは早めの準備です。" },
    reflect: { japanese: "聞き逃したところより、話の流れを取り戻します。", reading: "I recover the flow instead of chasing every missed part.", note: "In long audio, strategic recovery can preserve more meaning than repeatedly pausing." },
  }),
  b1Lesson({
    id: "b1-genre-strategy-transfer", curriculumNodeId: nodeId, durationMinutes: 25,
    skillIds: ["listening", "speaking", "interaction", "pragmatics"], title: "Choose a genre listening strategy", canDo: "Select a listening goal and verification method based on genre and purpose.",
    input: { japanese: "ニュースは事実と出典、ドラマは関係と意図、講義は構造と主張を中心に聞きます。", reading: "For news I focus on facts and sources; for drama, relationships and intent; for lectures, structure and claims.", note: "Different genres reward different first-pass questions, even though detailed language remains important." },
    notice: { japanese: "目的　→　最初に探す情報　→　確認方法", reading: "purpose → first-pass target → verification method", note: "Choose a strategy before listening and revise it when the genre behaves differently." },
    retrieve: { prompt: "What is a useful first target in news?", answer: "事実と出典", distractors: ["登場人物の恋愛関係", "冗談のタイミングだけ"] },
    produce: { prompt: "Plan a first and second pass for an interview", modelAnswer: "一回目は主な答えを聞き、二回目は理由と限定表現を確認します。" },
    reflect: { japanese: "理解できた内容を、自分の言葉で短く確認します。", reading: "I briefly confirm what I understood in my own words.", note: "A summary exposes whether the listening goal was actually met." },
  }),
];

import { defineCommunicationLesson, type CommunicationLessonSeed } from "@/content/lessons/define-communication-lesson";

const a2Lesson = (seed: Omit<CommunicationLessonSeed, "stageId">) => defineCommunicationLesson({ ...seed, stageId: "a2" });

const nodeId = "a2-module-elective-neighborhood";

export const a2NeighborhoodLessons = [
  a2Lesson({
    id: "a2-neighborhood-introduction", curriculumNodeId: nodeId, durationMinutes: 25,
    skillIds: ["listening", "speaking", "interaction", "pragmatics"], title: "Introduce yourself to a neighbor", canDo: "Give a brief neighbor introduction and respond to a conventional welcome.",
    input: { japanese: "となりに ひっこしてきた リーです。よろしく おねがいします。", reading: "I am Lee, who just moved in next door. Nice to meet you.", note: "State the relationship to the location and keep the introduction short unless the other person continues." },
    notice: { japanese: "ひっこしてきました　｜　となりの 205ごうしつです", reading: "I have moved here | I am in room 205 next door", note: "A room or building detail can disambiguate who you are without sharing unnecessary personal information." },
    retrieve: { prompt: "Which turn introduces a new next-door neighbor?", answer: "となりに ひっこしてきた リーです", distractors: ["となりへ いきたいです", "リーを ひっこしました"] },
    produce: { prompt: "Say you moved into room 305", modelAnswer: "305ごうしつに ひっこしてきた キムです。よろしく おねがいします。" },
    reflect: { japanese: "なにか あったら、おしえてください。", reading: "Please tell me if anything comes up.", note: "Offer a simple channel for practical coordination without promising unlimited availability." },
  }),
  a2Lesson({
    id: "a2-neighborhood-delivery", curriculumNodeId: nodeId, durationMinutes: 25,
    skillIds: ["listening", "reading", "interaction", "writing"], title: "Resolve a missed delivery", canDo: "Read a delivery notice and arrange a new time or collection method.",
    input: { japanese: "ご不在連絡票　再配達受付", reading: "Missed-delivery notice | redelivery request", note: "Find the tracking number, carrier, storage deadline, and available redelivery methods." },
    notice: { japanese: "午前中　｜　14時〜16時　｜　置き配", reading: "morning | 14:00–16:00 | leave-at-door delivery", note: "Choose only an option that is available and secure for the address." },
    retrieve: { prompt: "Which label means redelivery?", answer: "再配達", distractors: ["配達済み", "受取拒否"] },
    produce: { prompt: "Request redelivery tomorrow between two and four", modelAnswer: "あしたの 14じから16じに、さいはいたつを おねがいします。" },
    reflect: { japanese: "ほかの ばしょで うけとれますか。", reading: "Can I collect it at another location?", note: "Confirm identification and deadline requirements before choosing depot or convenience-store collection." },
  }),
  a2Lesson({
    id: "a2-neighborhood-local-service", curriculumNodeId: nodeId, durationMinutes: 25,
    skillIds: ["listening", "speaking", "interaction", "reading"], title: "Use a local repair service", canDo: "Describe a household problem, arrange a visit window, and confirm the expected charge.",
    input: { japanese: "みずが とまりません。しゅうりに きて いただけますか。", reading: "The water will not stop. Could you come to repair it?", note: "Describe the observable problem and whether immediate damage or danger is present." },
    notice: { japanese: "しゅっちょうりょう　｜　みつもり　｜　ぶひんだい", reading: "call-out fee | estimate | parts cost", note: "Ask which costs are estimates and which are fixed before authorizing non-urgent work." },
    retrieve: { prompt: "Which request asks someone to come repair it?", answer: "しゅうりに きて いただけますか", distractors: ["しゅうりを いきますか", "きてを しゅうりです"] },
    produce: { prompt: "Arrange a visit after six", modelAnswer: "6じ いこうに きて いただけますか。" },
    reflect: { japanese: "ぜんぶで いくらぐらいに なりますか。", reading: "About how much will it be in total?", note: "Confirm scope, price, and who authorized the service before payment." },
  }),
  a2Lesson({
    id: "a2-neighborhood-noise", curriculumNodeId: nodeId, durationMinutes: 25,
    skillIds: ["listening", "speaking", "interaction", "pragmatics"], title: "Handle a neighborhood disturbance", canDo: "Raise or receive a simple noise concern and agree on an actionable change.",
    input: { japanese: "すみません。よるは おとを もうすこし ちいさく して いただけますか。", reading: "Excuse me. At night, could you make the sound a little quieter?", note: "Name the time and behavior and request a specific change without making assumptions about intent." },
    notice: { japanese: "ごめいわくを かけて、すみません。きをつけます。", reading: "I am sorry for causing trouble. I will be careful.", note: "When receiving a reasonable concern, acknowledge it and state what will change." },
    retrieve: { prompt: "Which response accepts the concern and commits to care?", answer: "すみません。きをつけます", distractors: ["だいじょうぶです。つづけます", "どうして ききませんか"] },
    produce: { prompt: "Ask for quieter sound after ten", modelAnswer: "10じ いこうは、おとを ちいさく して いただけますか。" },
    reflect: { japanese: "かんりがいしゃに そうだんします。", reading: "I will consult the management company.", note: "Use building management or local support when direct contact is unsafe or the problem continues." },
  }),
  a2Lesson({
    id: "a2-neighborhood-municipal-counter", curriculumNodeId: nodeId, durationMinutes: 25,
    skillIds: ["listening", "reading", "interaction", "writing"], title: "Ask at a municipal counter", canDo: "State the administrative task and identify the documents, counter, and next step required.",
    input: { japanese: "じゅうしょの てつづきについて ききたいです。どの まどぐちですか。", reading: "I want to ask about an address procedure. Which counter is it?", note: "Lead with the task category and ask for routing before trying to explain every detail." },
    notice: { japanese: "必要書類　｜　本人確認　｜　受付番号", reading: "required documents | identity verification | reception number", note: "Separate what to bring from what to complete on site." },
    retrieve: { prompt: "How do you ask which documents are required?", answer: "ひつような しょるいは なんですか", distractors: ["しょるいは どこへ いきますか", "なんまいを ひつようですか"] },
    produce: { prompt: "Ask where to get a reception number", modelAnswer: "うけつけばんごうは どこで とりますか。" },
    reflect: { japanese: "この てつづきは、きょう できますか。", reading: "Can this procedure be completed today?", note: "Confirm appointment, deadline, payment, and language-support requirements from the responsible office." },
  }),
  a2Lesson({
    id: "a2-neighborhood-community-notice", curriculumNodeId: nodeId, durationMinutes: 25,
    skillIds: ["listening", "reading", "interaction", "pragmatics"], title: "Respond to a community notice", canDo: "Extract participation details from a neighborhood notice and ask whether action is required.",
    input: { japanese: "町内清掃　日曜日 8時　公園集合　雨天中止", reading: "Neighborhood cleanup. Sunday 8:00. Meet at the park. Cancelled if raining.", note: "Identify event, date, meeting place, cancellation condition, and whether participation is required or optional." },
    notice: { japanese: "参加自由　｜　要申込　｜　雨天中止", reading: "participation optional | registration required | cancelled if raining", note: "These labels determine whether you must register, attend, or check an update." },
    retrieve: { prompt: "Which label means registration is required?", answer: "要申込", distractors: ["参加自由", "雨天中止"] },
    produce: { prompt: "Ask whether you need to register", modelAnswer: "もうしこみが ひつようですか。" },
    reflect: { japanese: "さんかできない ばあい、れんらくが ひつようですか。", reading: "If I cannot participate, do I need to contact someone?", note: "Ask about obligation rather than inferring it from a polite-looking invitation." },
  }),
];

import { defineCommunicationLesson, type CommunicationLessonSeed } from "@/content/lessons/define-communication-lesson";

const a2Lesson = (seed: Omit<CommunicationLessonSeed, "stageId">) => defineCommunicationLesson({ ...seed, stageId: "a2" });

export const a2CapstoneLessons = [
  a2Lesson({
    id: "a2-guided-arrival-problem", curriculumNodeId: "a2-guided-interaction", durationMinutes: 10,
    skillIds: ["listening", "speaking", "interaction", "pragmatics"], title: "Rehearse a disrupted arrival", canDo: "Explain a delay, preserve a lodging reservation, and confirm a revised arrival plan.",
    input: { japanese: "でんしゃが おくれていて、8じごろ つく よていです。よやくは だいじょうぶですか。", reading: "The train is delayed, and I expect to arrive around eight. Is my reservation okay?", note: "Give the booking context, delay, revised time, and the decision you need from the property." },
    notice: { japanese: "8じまでに れんらくすれば、だいじょうぶです。", reading: "It is fine if you contact us by eight.", note: "Listen for the condition and deadline, then repeat them back." },
    retrieve: { prompt: "Which response confirms the actionable condition?", answer: "8じまでに れんらくすれば、よやくは だいじょうぶですね", distractors: ["8じに でんしゃを よやくします", "ホテルは 8じから たかいです"] },
    produce: { prompt: "Complete the call with booking name and revised arrival", modelAnswer: "リーで よやくしています。でんしゃが おくれて、8じごろ つきます。だいじょうぶですか。" },
    reflect: { japanese: "おくれる ばあいは、また でんわします。", reading: "If I am delayed further, I will call again.", note: "Close with the next communication trigger so both parties know what happens if conditions change." },
  }),
  a2Lesson({
    id: "a2-guided-health-service", curriculumNodeId: "a2-guided-interaction", durationMinutes: 10,
    skillIds: ["listening", "speaking", "interaction", "reading"], title: "Rehearse a pharmacy exchange", canDo: "Describe symptoms and constraints, verify instructions, and ask when professional medical care is needed.",
    input: { japanese: "きのうから せきが でます。ほかの くすりも のんでいます。", reading: "I have had a cough since yesterday. I also take another medicine.", note: "Lead with onset and relevant medicine use so the pharmacist can ask the right follow-up questions." },
    notice: { japanese: "1にち2かい、しょくごです。", reading: "Twice a day, after meals.", note: "Separate frequency from meal timing and repeat both before leaving." },
    retrieve: { prompt: "Which repeat-back verifies the instruction?", answer: "1にち2かい、しょくごですね", distractors: ["2にち1かい、しょくまえですね", "くすりは 2じですね"] },
    produce: { prompt: "Build the symptom, constraint, and instruction-confirmation turns", modelAnswer: "のどが いたくて、せきが でます。アレルギーが あります。1にち2かい、しょくごですね。" },
    reflect: { japanese: "よく ならない ばあいは、びょういんへ いきますか。", reading: "If it does not improve, should I go to a clinic or hospital?", note: "Ask the professional for escalation guidance; the lesson itself does not provide medical advice." },
  }),
  a2Lesson({
    id: "a2-checkpoint-receptive", curriculumNodeId: "a2-checkpoint", durationMinutes: 10,
    skillIds: ["listening", "reading", "grammar", "kanji"], title: "Checkpoint: reconstruct the practical message", canDo: "Extract reason, status, condition, and required action from unfamiliar A2 input.",
    input: { japanese: "大雪のため運休です。明日の朝、運転状況を確認してください。", reading: "Service is cancelled due to heavy snow. Check the operating status tomorrow morning.", note: "A complete reading identifies what happened, why, when to check again, and who must act." },
    notice: { japanese: "ため → りゆう　｜　運休 → じょうたい　｜　確認してください → こうどう", reading: "reason | status | required action", note: "Label the function of each phrase instead of collecting disconnected keywords." },
    retrieve: { prompt: "What action is required?", answer: "あしたの あさ、うんてんじょうきょうを かくにんする", distractors: ["いま バスに のる", "おおゆきを よやくする"] },
    produce: { prompt: "Summarize the message as an action plan", modelAnswer: "きょうは うんきゅうです。あしたの あさ、もういちど かくにんします。" },
    reflect: { japanese: "わからない ところは、どこですか。", reading: "Which part is unclear?", note: "Name the unresolved category—reason, status, time, or action—before requesting help." },
  }),
  a2Lesson({
    id: "a2-checkpoint-productive", curriculumNodeId: "a2-checkpoint", durationMinutes: 10,
    skillIds: ["speaking", "writing", "interaction", "pragmatics"], title: "Checkpoint: resolve a routine complication", canDo: "Explain a routine problem, give relevant context, negotiate one solution, and verify it.",
    input: { japanese: "よやくした へやと ちがいます。できれば、かくにんして いただけますか。", reading: "This is different from the room I reserved. Could you check it if possible?", note: "State the mismatch without accusing a person, then request a check and wait for the available options." },
    notice: { japanese: "もともとの よやく　｜　いまの じょうたい　｜　きぼうする かいけつ", reading: "original booking | current state | desired resolution", note: "A problem-resolution turn needs all three, plus room for the other person’s constraints." },
    retrieve: { prompt: "Which sequence clearly frames the problem and request?", answer: "よやくと ちがいます。かくにんして いただけますか", distractors: ["へやが ちがうから だめです", "よやくを へやに います"] },
    produce: { prompt: "Resolve a wrong date on a booking", modelAnswer: "よやくは 20にちですが、ここには 19にちと あります。かくにんして いただけますか。" },
    reflect: { japanese: "では、20にちに へんこうして、りょうきんは おなじですね。", reading: "Then it will be changed to the 20th and the price is the same, correct?", note: "End with the solution, cost, and changed detail in one repeat-back." },
  }),
  a2Lesson({
    id: "a2-remediation-targeted-rebuild", curriculumNodeId: "a2-remediation", durationMinutes: 12,
    skillIds: ["listening", "speaking", "interaction", "grammar"], title: "Rebuild the failed A2 link", canDo: "Identify whether form, detail, sequence, or repair caused a task failure and retry with focused support.",
    input: { japanese: "りゆう → じょうたい → きぼう → かくにん", reading: "reason → current state → desired outcome → confirmation", note: "Use this four-part frame when an explanation contains facts but does not produce a shared next step." },
    notice: { japanese: "ながすぎる → みじかくする　｜　ききとれない → かいてもらう", reading: "too long → shorten | cannot hear → ask for writing", note: "Change the strategy that failed instead of repeating the same turn louder." },
    retrieve: { prompt: "Which strategy repairs a missed number after repetition failed?", answer: "すうじを かいて もらう", distractors: ["おなじ ぶんを はやく いう", "りゆうを けす"] },
    produce: { prompt: "Rebuild a room problem with the four-part frame", modelAnswer: "エアコンが うごかないので、へやが あついです。みて いただけますか。いつ できますか。" },
    reflect: { japanese: "これで、どうしたら いいか わかりました。", reading: "Now I understand what to do.", note: "Remediation succeeds when the learner and listener share a next action, not when every sentence is perfect." },
  }),
];

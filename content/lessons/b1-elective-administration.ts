import { defineCommunicationLesson, type CommunicationLessonSeed } from "@/content/lessons/define-communication-lesson";

const b1Lesson = (seed: Omit<CommunicationLessonSeed, "stageId">) => defineCommunicationLesson({ ...seed, stageId: "b1" });
const nodeId = "b1-module-elective-administration";

export const b1AdministrationLessons = [
  b1Lesson({
    id: "b1-admin-appointment", curriculumNodeId: nodeId, durationMinutes: 25,
    skillIds: ["listening", "speaking", "interaction", "reading"], title: "Arrange an administrative appointment", canDo: "State the procedure, confirm whether an appointment is required, and gather the correct documents.",
    input: { japanese: "住所変更の手続きをしたいんですが、予約は必要ですか。必要書類も教えてください。", reading: "I want to complete an address-change procedure. Is an appointment required? Please also tell me the required documents.", note: "Name the procedure before asking about booking and documentation." },
    notice: { japanese: "予約の要否　｜　必要書類　｜　受付時間　｜　手数料", reading: "appointment requirement | documents | reception hours | fee", note: "Confirm all four before visiting when the procedure has a deadline." },
    retrieve: { prompt: "Which question checks whether booking is required?", answer: "予約は必要ですか", distractors: ["住所はどこですか", "書類を予約しますか"] },
    produce: { prompt: "Ask whether a passport copy is sufficient", modelAnswer: "パスポートはコピーでも大丈夫ですか。" },
    reflect: { japanese: "公式サイトのどのページで確認できますか。", reading: "On which official page can I confirm?", note: "Use the responsible authority’s current instructions for legal or administrative requirements." },
  }),
  b1Lesson({
    id: "b1-admin-utility", curriculumNodeId: nodeId, durationMinutes: 25,
    skillIds: ["listening", "speaking", "interaction", "writing"], title: "Start or stop a utility", canDo: "Arrange a utility start or stop date and verify meter, access, and final-bill conditions.",
    input: { japanese: "電気を30日で止めたいです。立ち会いは必要ですか。最終料金はどのように支払いますか。", reading: "I want to stop electricity on the 30th. Is attendance required? How do I pay the final bill?", note: "Give the service address and effective date through the provider’s verified process." },
    notice: { japanese: "使用開始　｜　使用停止　｜　立ち会い　｜　最終請求", reading: "start service | stop service | attendance | final bill", note: "A cancellation request is incomplete until the effective date and final payment route are confirmed." },
    retrieve: { prompt: "What does 立ち会い ask about?", answer: "whether someone must be present", distractors: ["whether the bill is free", "whether the address changes"] },
    produce: { prompt: "Start gas service next Monday and ask about attendance", modelAnswer: "来週の月曜日からガスを使いたいです。立ち会いは必要ですか。" },
    reflect: { japanese: "受付番号を教えていただけますか。", reading: "Could you give me the reception number?", note: "Keep a reference number for a change that takes effect later." },
  }),
  b1Lesson({
    id: "b1-admin-form-correction", curriculumNodeId: nodeId, durationMinutes: 25,
    skillIds: ["reading", "writing", "interaction", "pragmatics"], title: "Correct an application form", canDo: "Ask what is incomplete or inconsistent on a form and correct only the required field.",
    input: { japanese: "どの項目に不備がありますか。ここだけ書き直せばいいですか。", reading: "Which item is incomplete? Is it enough to rewrite only this part?", note: "不備 can mean missing, inconsistent, or improperly completed information. Ask for the exact field and remedy." },
    notice: { japanese: "未記入　｜　記入漏れ　｜　訂正　｜　再提出", reading: "blank | omission | correction | resubmission", note: "The correction method may require initials, a new form, or an online resubmission." },
    retrieve: { prompt: "Which word means resubmission?", answer: "再提出", distractors: ["受付", "閲覧"] },
    produce: { prompt: "Ask whether a new form is required", modelAnswer: "新しい用紙に全部書き直す必要がありますか。" },
    reflect: { japanese: "変更した内容を確認してから提出します。", reading: "I will check the changed information before submitting.", note: "Verify names, dates, and identifiers after correction." },
  }),
  b1Lesson({
    id: "b1-admin-delivery-dispute", curriculumNodeId: nodeId, durationMinutes: 25,
    skillIds: ["listening", "speaking", "interaction", "reading"], title: "Trace an unresolved delivery", canDo: "Explain a delivery mismatch, provide traceable evidence, and agree on investigation or replacement steps.",
    input: { japanese: "配達済みになっていますが、荷物は届いていません。写真の場所も私の玄関ではありません。", reading: "It is marked delivered, but the package has not arrived. The photo is not my entrance either.", note: "State the tracking status, observed mismatch, and available evidence without claiming who caused it." },
    notice: { japanese: "追跡番号　｜　配達写真　｜　調査依頼　｜　補償", reading: "tracking number | delivery photo | investigation request | compensation", note: "Ask which party opens the investigation and when an update is due." },
    retrieve: { prompt: "What evidence shows a location mismatch?", answer: "写真の場所が自分の玄関ではない", distractors: ["荷物が重い", "配達が早い"] },
    produce: { prompt: "Request an investigation and expected response time", modelAnswer: "調査をお願いしたいです。結果はいつごろ分かりますか。" },
    reflect: { japanese: "受付番号と担当窓口を確認します。", reading: "I will confirm the case number and responsible contact.", note: "Keep the investigation reference until the case is resolved." },
  }),
  b1Lesson({
    id: "b1-admin-fee-deadline", curriculumNodeId: nodeId, durationMinutes: 25,
    skillIds: ["reading", "listening", "interaction", "vocabulary"], title: "Understand a fee and deadline notice", canDo: "Identify amount, basis, due date, payment route, and inquiry process in a routine notice.",
    input: { japanese: "納付期限は8月31日です。期限を過ぎた場合、延滞金が発生することがあります。", reading: "The payment deadline is August 31. If the deadline passes, a late charge may occur.", note: "Separate the current amount from a possible late consequence and verify whether the notice applies to you." },
    notice: { japanese: "納付額　｜　納付期限　｜　延滞金　｜　減免申請", reading: "amount due | deadline | late charge | reduction/exemption application", note: "Eligibility and deadlines for reductions require current official guidance." },
    retrieve: { prompt: "When is the payment due?", answer: "8月31日", distractors: ["通知を読んだ日", "期限はない"] },
    produce: { prompt: "Ask why the fee applies to your case", modelAnswer: "この料金が私に必要な理由を説明していただけますか。" },
    reflect: { japanese: "支払う前に、公式の窓口で内容を確認します。", reading: "Before paying, I will verify the details with the official office.", note: "Verify unexpected fees through an independent official route." },
  }),
  b1Lesson({
    id: "b1-admin-resolution-record", curriculumNodeId: nodeId, durationMinutes: 25,
    skillIds: ["listening", "speaking", "interaction", "writing"], title: "Record an administrative resolution", canDo: "Confirm the accepted action, reference number, deadline, and proof that should be retained.",
    input: { japanese: "では、申請は受理され、受付番号はA123、結果は二週間以内に郵送されるんですね。", reading: "So the application was accepted, the reference is A123, and the result will be mailed within two weeks, correct?", note: "A final administrative repeat-back maps status, identifier, delivery method, and expected timing." },
    notice: { japanese: "受理　｜　受付番号　｜　結果通知　｜　保管する書類", reading: "accepted | reference number | result notification | documents to retain", note: "Submission is not the same as approval; preserve the status wording accurately." },
    retrieve: { prompt: "Has the application been approved?", answer: "いいえ、受理されて結果待ち", distractors: ["はい、すでに承認された", "申請は拒否された"] },
    produce: { prompt: "Confirm that a corrected form was received and review takes one week", modelAnswer: "訂正した書類は受理され、確認に一週間かかるんですね。" },
    reflect: { japanese: "連絡が来ない場合は、いつ問い合わせればいいですか。", reading: "If no notice arrives, when should I inquire?", note: "Agree on a follow-up trigger before leaving the process." },
  }),
];

import { defineCommunicationLesson, type CommunicationLessonSeed } from "@/content/lessons/define-communication-lesson";

const b1Lesson = (seed: Omit<CommunicationLessonSeed, "stageId">) => defineCommunicationLesson({ ...seed, stageId: "b1" });
const nodeId = "b1-module-elective-extended-stay";

export const b1ExtendedStayLessons = [
  b1Lesson({
    id: "b1-stay-local-routine", curriculumNodeId: nodeId, durationMinutes: 25,
    skillIds: ["listening", "speaking", "interaction", "vocabulary"], title: "Establish an extended-stay routine", canDo: "Ask a local person for practical options and explain the constraints of a longer stay.",
    input: { japanese: "一か月滞在するので、観光客向けではなく、普段使える店やサービスを知りたいです。", reading: "I am staying for a month, so I want to know shops and services for everyday use rather than tourist-oriented ones.", note: "State stay length and the kind of practical fit you need before asking for recommendations." },
    notice: { japanese: "普段使える　｜　長期向け　｜　地元の人が利用する", reading: "usable day to day | for longer stays | used by local people", note: "A recommendation becomes useful when it matches frequency, budget, access, and language needs." },
    retrieve: { prompt: "What kind of option is requested?", answer: "普段使える店やサービス", distractors: ["一日だけの観光ツアー", "高い土産店だけ"] },
    produce: { prompt: "Ask for an affordable grocery store used by local residents", modelAnswer: "地元の人がよく使う、手頃なスーパーを教えてもらえますか。" },
    reflect: { japanese: "定休日や支払い方法も確認したほうがいいですか。", reading: "Should I also check closing days and payment methods?", note: "Follow up on conditions that affect repeated use." },
  }),
  b1Lesson({
    id: "b1-stay-subscription", curriculumNodeId: nodeId, durationMinutes: 25,
    skillIds: ["listening", "reading", "interaction", "pragmatics"], title: "Understand a short-term service contract", canDo: "Clarify term, cancellation, identity, and payment conditions before accepting a temporary service.",
    input: { japanese: "最低利用期間はありますか。途中で解約した場合、追加料金がかかりますか。", reading: "Is there a minimum use period? If I cancel partway through, is there an extra charge?", note: "A monthly-looking price may still have a minimum term, setup cost, or cancellation condition." },
    notice: { japanese: "最低利用期間　｜　初期費用　｜　自動更新　｜　解約料", reading: "minimum term | setup fee | automatic renewal | cancellation fee", note: "Read the full cost and exit conditions, not only the headline monthly amount." },
    retrieve: { prompt: "Which label warns that the service renews automatically?", answer: "自動更新", distractors: ["初回無料", "本人確認"] },
    produce: { prompt: "Ask whether the plan can end after one month without a fee", modelAnswer: "一か月で、解約料なしで終了できますか。" },
    reflect: { japanese: "契約内容を英語か、やさしい日本語で確認できますか。", reading: "Can I confirm the contract in English or plain Japanese?", note: "Do not accept terms you cannot understand; request an accessible explanation or independent help." },
  }),
  b1Lesson({
    id: "b1-stay-health-access", curriculumNodeId: nodeId, durationMinutes: 25,
    skillIds: ["listening", "speaking", "interaction", "reading"], title: "Arrange non-emergency care", canDo: "Explain the type of care needed and confirm appointment, payment, and language-support conditions.",
    input: { japanese: "緊急ではありませんが、数日前から症状が続いています。外国人でも予約できますか。", reading: "It is not an emergency, but the symptoms have continued for several days. Can a foreign visitor make an appointment?", note: "State urgency honestly and ask about the facility’s process rather than seeking diagnosis from reception." },
    notice: { japanese: "予約制　｜　保険証　｜　自費診療　｜　通訳対応", reading: "appointment only | insurance card | self-pay care | interpretation support", note: "Confirm documentation and estimated payment before arrival when possible." },
    retrieve: { prompt: "Which phrase states that the situation is not an emergency?", answer: "緊急ではありません", distractors: ["すぐ救急車をお願いします", "症状はありません"] },
    produce: { prompt: "Ask whether interpretation is available for tomorrow’s appointment", modelAnswer: "明日の予約で、通訳の対応は可能ですか。" },
    reflect: { japanese: "悪くなった場合は、どこに連絡すればいいですか。", reading: "If it gets worse, where should I contact?", note: "Get escalation instructions from a qualified provider." },
  }),
  b1Lesson({
    id: "b1-stay-community-relationship", curriculumNodeId: nodeId, durationMinutes: 25,
    skillIds: ["listening", "speaking", "interaction", "pragmatics"], title: "Build a local relationship gradually", canDo: "Join a recurring local activity, ask about expectations, and respect limits on participation.",
    input: { japanese: "毎週の活動に興味があります。短期滞在でも参加できますか。必要な準備があれば教えてください。", reading: "I am interested in the weekly activity. Can a short-term resident participate? Please tell me if preparation is required.", note: "Ask about eligibility and contribution before assuming an open event creates ongoing membership." },
    notice: { japanese: "参加条件　｜　持ち物　｜　役割　｜　連絡方法", reading: "participation conditions | things to bring | role | contact method", note: "Recurring groups may have norms not visible in a public notice." },
    retrieve: { prompt: "Which question checks whether a short-term resident can join?", answer: "短期滞在でも参加できますか", distractors: ["毎週必ず参加します", "役割は必要ありません"] },
    produce: { prompt: "Ask how you can help at a community event", modelAnswer: "初めて参加しますが、何か手伝えることはありますか。" },
    reflect: { japanese: "今回は見学だけでも大丈夫ですか。", reading: "Would it be okay just to observe this time?", note: "Offer a lower-commitment first step when expectations are not yet clear." },
  }),
  b1Lesson({
    id: "b1-stay-unexpected-document", curriculumNodeId: nodeId, durationMinutes: 25,
    skillIds: ["reading", "writing", "interaction", "pragmatics"], title: "Respond to an unfamiliar official-looking notice", canDo: "Identify sender, deadline, requested action, and verification route before responding to a notice.",
    input: { japanese: "差出人、対象、期限、問い合わせ先を確認してから、対応します。", reading: "I will respond after confirming the sender, subject, deadline, and contact point.", note: "An urgent-looking document can be legitimate, mistaken, or fraudulent. Verify it through an official channel." },
    notice: { japanese: "差出人　｜　納付期限　｜　要回答　｜　問い合わせ番号", reading: "sender | payment deadline | response required | inquiry number", note: "Do not use contact details from a suspicious message without comparing them to an official source." },
    retrieve: { prompt: "Which detail identifies when action is due?", answer: "期限", distractors: ["差出人", "対象"] },
    produce: { prompt: "Ask an official counter to verify whether a notice is genuine", modelAnswer: "この通知が本物か、内容を確認していただけますか。" },
    reflect: { japanese: "個人情報を送る前に、公式の連絡先を調べます。", reading: "Before sending personal information, I will find the official contact route.", note: "Verification comes before disclosure or payment." },
  }),
  b1Lesson({
    id: "b1-stay-departure", curriculumNodeId: nodeId, durationMinutes: 25,
    skillIds: ["listening", "speaking", "interaction", "writing"], title: "Close an extended stay responsibly", canDo: "Confirm service endings, return obligations, final charges, and relationship closures before departure.",
    input: { japanese: "退去前に、鍵の返却、最終料金、契約の終了日を確認したいです。", reading: "Before moving out, I want to confirm key return, final charges, and the contract end date.", note: "End each temporary service explicitly; departure alone may not stop billing or close obligations." },
    notice: { japanese: "返却　｜　最終精算　｜　解約確認　｜　転送先", reading: "return | final settlement | cancellation confirmation | forwarding address", note: "Request written confirmation for contracts or deposits." },
    retrieve: { prompt: "Which detail proves a service has ended?", answer: "解約確認", distractors: ["最初の領収書", "地域の地図"] },
    produce: { prompt: "Ask for written confirmation that the account will close on the 30th", modelAnswer: "30日で契約が終了することを、書面で確認していただけますか。" },
    reflect: { japanese: "お世話になった方に、短くお礼を伝えます。", reading: "I will briefly thank the people who supported me.", note: "Close practical obligations and personal relationships with the appropriate level of formality." },
  }),
];

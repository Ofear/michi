import { defineCommunicationLesson, type CommunicationLessonSeed } from "@/content/lessons/define-communication-lesson";

const c1Lesson = (seed: Omit<CommunicationLessonSeed, "stageId">) => defineCommunicationLesson({ ...seed, stageId: "c1" });
const nodeId = "c1-module-elective-research-production";

export const c1ResearchProductionLessons = [
  c1Lesson({
    id: "c1-research-production-design", curriculumNodeId: nodeId, durationMinutes: 25,
    skillIds: ["reading", "writing", "speaking", "kanji"], title: "Defend a research design", canDo: "Explain why a design fits the question, what alternatives were rejected, and which threats remain.",
    input: { japanese: "因果推論より実施過程の理解が目的なので、比較実験ではなく複数事例研究を選びました。一般化には限界があります。", reading: "Because the goal is to understand implementation rather than estimate causality, we chose a multiple-case study over an experiment; generalization is limited.", note: "The design is justified against the actual inferential goal and names its tradeoff." },
    notice: { japanese: "研究目的　｜　必要な推論　｜　設計選択　｜　代替案　｜　残る脅威", reading: "purpose | needed inference | design | alternatives | remaining threats", note: "No method is strong in every dimension." },
    retrieve: { prompt: "Why use case studies?", answer: "実施過程を理解するため", distractors: ["因果効果だけを測るため", "一般化を保証するため"] },
    produce: { prompt: "Justify interviews for mechanism discovery", modelAnswer: "頻度ではなく意思決定の過程を調べるため、調査票に加えて半構造化面接を使います。" },
    reflect: { japanese: "選んだ方法だけでなく、捨てた能力も説明します。", reading: "I explain what capability the design gives up as well as what it gains.", note: "Tie every claim to an allowed inference." },
  }),
  c1Lesson({
    id: "c1-research-production-ethics", curriculumNodeId: nodeId, durationMinutes: 25,
    skillIds: ["speaking", "writing", "interaction", "pragmatics"], title: "Explain ethical safeguards", canDo: "Describe consent, data minimization, power imbalance, withdrawal, confidentiality limits, and responsible reporting.",
    input: { japanese: "上司を通じて募集しますが、参加の可否は上司に伝えません。撤回しても不利益がないことを本人に直接説明します。", reading: "Recruitment goes through supervisors, but participation status is not shared with them; participants are told directly that withdrawal carries no disadvantage.", note: "The safeguard addresses coercion risk created by organizational hierarchy." },
    notice: { japanese: "同意　｜　権力差　｜　撤回　｜　最小限のデータ　｜　匿名化の限界", reading: "consent | power imbalance | withdrawal | minimization | limits of anonymity", note: "Use the applicable ethics and legal review process." },
    retrieve: { prompt: "What protects against supervisor pressure?", answer: "参加状況を上司に伝えず撤回の自由を説明する", distractors: ["上司が参加を決める", "撤回を禁止する"] },
    produce: { prompt: "Explain a confidentiality limit in a small sample", modelAnswer: "氏名は削除しますが、少人数の部署なので発言者を推測される可能性があります。この限界を事前に説明します。" },
    reflect: { japanese: "参加者に分かる言葉で、残るリスクも伝えます。", reading: "I communicate remaining risks in language participants can understand.", note: "Ethics approval is not a substitute for ongoing judgment." },
  }),
  c1Lesson({
    id: "c1-research-production-present", curriculumNodeId: nodeId, durationMinutes: 25,
    skillIds: ["speaking", "listening", "register", "vocabulary"], title: "Present research as a defensible claim", canDo: "Connect question, method, result, interpretation, limitation, and contribution in a concise scholarly presentation.",
    input: { japanese: "本研究は、修復行動が増える条件を問いました。三事例の比較から、頻度より相手の応答設計が重要だと示唆されます。", reading: "This study asked when repair behavior increases. Comparing three cases suggests response design matters more than frequency.", note: "The claim uses 示唆されます to match comparative case evidence." },
    notice: { japanese: "問い　→　方法　→　結果　→　解釈　→　限界　→　貢献", reading: "question → method → result → interpretation → limit → contribution", note: "The contribution should follow from the result, not from ambition alone." },
    retrieve: { prompt: "What factor appears more important?", answer: "相手の応答設計", distractors: ["練習頻度だけ", "事例の数"] },
    produce: { prompt: "Give a cautious one-sentence contribution", modelAnswer: "本研究は、参加率の差が内容より募集経路に関連する可能性を示し、今後の比較仮説を提案します。" },
    reflect: { japanese: "学術的な価値を、データが支える範囲で述べます。", reading: "I state scholarly value within the range supported by the data.", note: "Prepare a transparent answer to likely validity questions." },
  }),
  c1Lesson({
    id: "c1-research-production-critique", curriculumNodeId: nodeId, durationMinutes: 25,
    skillIds: ["reading", "speaking", "interaction", "pragmatics"], title: "Deliver a constructive scholarly critique", canDo: "Distinguish fatal, limiting, and improvable issues while preserving the work’s actual contribution.",
    input: { japanese: "問いは重要で、データも豊富です。ただし、結論が比較設計の範囲を超えています。因果表現を弱めれば、記述的貢献は残ります。", reading: "The question matters and data are rich, but the conclusion exceeds the comparative design. Weaker causal language preserves the descriptive contribution.", note: "The critique identifies the exact mismatch and a revision path." },
    notice: { japanese: "貢献　｜　問題の位置　｜　深刻度　｜　根拠　｜　修正可能性", reading: "contribution | issue location | severity | evidence | repair", note: "Critique the claim-method relation, not the researcher’s character." },
    retrieve: { prompt: "What revision preserves the contribution?", answer: "因果表現を弱める", distractors: ["データを全部捨てる", "問いを隠す"] },
    produce: { prompt: "Critique an unrepresentative sample proportionately", modelAnswer: "この標本では全国推定は難しいですが、対象集団内のパターンを示す探索研究として位置づけられます。" },
    reflect: { japanese: "好みではなく、明示した評価基準で批評します。", reading: "I critique by explicit criteria rather than preference.", note: "Invite the author’s correction of your reading." },
  }),
  c1Lesson({
    id: "c1-research-production-revise", curriculumNodeId: nodeId, durationMinutes: 25,
    skillIds: ["reading", "writing", "interaction", "kanji"], title: "Respond to review and revise", canDo: "Classify reviewer comments, decide revisions with reasons, and write a traceable response without performative agreement.",
    input: { japanese: "ご指摘に基づき、因果表現を修正し、代替説明を追加しました。一方、対象期間の延長はデータ収集終了後のため実施できません。", reading: "Following the comment, we revised causal wording and added alternatives. Extending the period is not possible because collection has ended.", note: "The response identifies changes and gives a factual reason for a declined request." },
    notice: { japanese: "理解した指摘　｜　変更箇所　｜　変更しない理由　｜　証拠　｜　残る限界", reading: "understood comment | change | reason not changed | evidence | residual limit", note: "Agreement language without a corresponding change obscures the revision record." },
    retrieve: { prompt: "Which request could not be implemented?", answer: "対象期間の延長", distractors: ["因果表現の修正", "代替説明の追加"] },
    produce: { prompt: "Decline a reviewer request that changes the research question", modelAnswer: "重要な観点ですが、本稿の問いを超えるため分析は追加せず、今後の研究課題として明記しました。" },
    reflect: { japanese: "批評への敬意と、研究上の判断を両立させます。", reading: "I combine respect for review with accountable scholarly judgment.", note: "Make every response locatable in the revised artifact." },
  }),
  c1Lesson({
    id: "c1-research-production-transfer", curriculumNodeId: nodeId, durationMinutes: 25,
    skillIds: ["speaking", "writing", "interaction", "pragmatics"], title: "Translate research for practice", canDo: "Separate finding, local fit, implementation choice, monitoring, and stop conditions when advising practitioners.",
    input: { japanese: "研究では平均的な改善が見られましたが、対象は大規模組織です。小規模な現場では試験導入し、離脱率を監視するのが妥当です。", reading: "Research shows average improvement in large organizations. In a small setting, a pilot with dropout monitoring is appropriate.", note: "The recommendation treats contextual transfer as a new decision, not automatic application." },
    notice: { japanese: "研究結果　｜　現場との違い　｜　適用方法　｜　監視指標　｜　中止条件", reading: "finding | context difference | application | monitor | stop condition", note: "Evidence-informed practice combines research with local constraints and values." },
    retrieve: { prompt: "Why use a pilot?", answer: "研究対象と現場規模が違うから", distractors: ["研究に結果がないから", "監視を避けるため"] },
    produce: { prompt: "Recommend local testing of a promising intervention", modelAnswer: "結果は有望ですが、対象年齢が異なります。まず一学期試し、継続率と負担を見て判断しましょう。" },
    reflect: { japanese: "研究の権威で現場の判断を置き換えません。", reading: "I do not use research authority to replace local judgment.", note: "Document assumptions and update with implementation evidence." },
  }),
];

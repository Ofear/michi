import { productConfig } from "@/config/product";
import type { AssessmentDefinition, AssessmentLocalization } from "@/domain/assessment";
import type { LocaleId } from "@/domain/types";

export const a0StageAssessment: AssessmentDefinition = {
  id: "a0-first-interaction-v1",
  stageId: "a0",
  certification: "a0-stage-completion",
  reviewStatus: "draft",
  threshold: 0.65,
  minimumDimensionScore: 0.5,
  requiresHumanReview: true,
  skillIds: ["listening", "speaking", "interaction", "reading", "writing", "pronunciation", "pragmatics"],
  rubricDimensions: ["comprehensibility", "interaction", "repair", "appropriateness", "task-completion"],
  tasks: [
    { id: "a0-sound-script", category: "sound-and-script", requiredEvidence: ["transcript", "audio", "human-rubric"] },
    { id: "a0-first-meeting", category: "social", requiredEvidence: ["transcript", "audio", "human-rubric"] },
    { id: "a0-time-repair", category: "repair", requiredEvidence: ["transcript", "audio", "human-rubric"] },
  ],
  localizations: createA0Localizations(),
};

export const japanInteractionReadyAssessment: AssessmentDefinition = {
  id: "japan-interaction-ready-v1",
  stageId: "b1",
  certification: "japan-interaction-ready",
  reviewStatus: "draft",
  threshold: 0.72,
  minimumDimensionScore: 0.6,
  requiresHumanReview: true,
  skillIds: ["listening", "speaking", "interaction", "reading", "writing", "grammar", "register", "pragmatics"],
  rubricDimensions: ["comprehensibility", "interaction", "repair", "appropriateness", "task-completion"],
  tasks: [
    { id: "jir-food", category: "food", requiredEvidence: ["transcript", "audio", "human-rubric"] },
    { id: "jir-transport", category: "transport", requiredEvidence: ["transcript", "audio", "human-rubric"] },
    { id: "jir-social", category: "social", requiredEvidence: ["transcript", "audio", "human-rubric"] },
    { id: "jir-problem", category: "problem-resolution", requiredEvidence: ["transcript", "audio", "human-rubric"] },
  ],
  localizations: createJirLocalizations(),
};

export const a1StageAssessment: AssessmentDefinition = {
  id: "assessment-a1",
  stageId: "a1",
  certification: "a1-stage-completion",
  reviewStatus: "draft",
  threshold: 0.68,
  minimumDimensionScore: 0.55,
  requiresHumanReview: true,
  skillIds: ["listening", "speaking", "interaction", "reading", "writing", "grammar", "pragmatics"],
  rubricDimensions: ["comprehensibility", "interaction", "repair", "appropriateness", "task-completion"],
  tasks: [
    { id: "a1-purchase", category: "service-purchase", requiredEvidence: ["transcript", "audio", "human-rubric"] },
    { id: "a1-route", category: "transport", requiredEvidence: ["transcript", "audio", "human-rubric"] },
    { id: "a1-coordination", category: "social-coordination", requiredEvidence: ["transcript", "audio", "human-rubric"] },
    { id: "a1-message", category: "functional-literacy", requiredEvidence: ["transcript", "audio", "human-rubric"] },
  ],
  localizations: createA1Localizations(),
};

export const a2StageAssessment: AssessmentDefinition = {
  id: "assessment-a2",
  stageId: "a2",
  certification: "a2-stage-completion",
  reviewStatus: "draft",
  threshold: 0.7,
  minimumDimensionScore: 0.58,
  requiresHumanReview: true,
  skillIds: ["listening", "speaking", "interaction", "reading", "writing", "grammar", "kanji", "pragmatics"],
  rubricDimensions: ["comprehensibility", "interaction", "repair", "appropriateness", "task-completion"],
  tasks: [
    { id: "a2-disrupted-arrival", category: "transport-and-lodging", requiredEvidence: ["transcript", "audio", "human-rubric"] },
    { id: "a2-health-instructions", category: "health-communication", requiredEvidence: ["transcript", "audio", "human-rubric"] },
    { id: "a2-public-notice", category: "public-information", requiredEvidence: ["transcript", "audio", "human-rubric"] },
    { id: "a2-plan-change", category: "social-coordination", requiredEvidence: ["transcript", "audio", "human-rubric"] },
  ],
  localizations: createA2Localizations(),
};

export const b2StageAssessment: AssessmentDefinition = {
  id: "assessment-b2",
  stageId: "b2",
  certification: "b2-stage-completion",
  reviewStatus: "draft",
  threshold: 0.75,
  minimumDimensionScore: 0.62,
  requiresHumanReview: true,
  skillIds: ["listening", "speaking", "interaction", "reading", "writing", "grammar", "kanji", "register", "pragmatics"],
  rubricDimensions: ["comprehensibility", "interaction", "repair", "appropriateness", "task-completion"],
  tasks: [
    { id: "b2-register-repair", category: "register-and-repair", requiredEvidence: ["transcript", "audio", "human-rubric"] },
    { id: "b2-collaborative-decision", category: "collaborative-decision", requiredEvidence: ["transcript", "audio", "human-rubric"] },
    { id: "b2-critical-reading", category: "critical-reading", requiredEvidence: ["transcript", "audio", "human-rubric"] },
    { id: "b2-formal-position", category: "formal-writing", requiredEvidence: ["transcript", "audio", "human-rubric"] },
  ],
  localizations: createB2Localizations(),
};

export const c1StageAssessment: AssessmentDefinition = {
  id: "assessment-c1",
  stageId: "c1",
  certification: "c1-stage-completion",
  reviewStatus: "draft",
  threshold: 0.78,
  minimumDimensionScore: 0.65,
  requiresHumanReview: true,
  skillIds: ["listening", "speaking", "interaction", "reading", "writing", "grammar", "kanji", "register", "pragmatics"],
  rubricDimensions: ["comprehensibility", "interaction", "repair", "appropriateness", "task-completion"],
  tasks: [
    { id: "c1-implicit-alignment", category: "implicit-meaning", requiredEvidence: ["transcript", "audio", "human-rubric"] },
    { id: "c1-expert-briefing", category: "expert-briefing", requiredEvidence: ["transcript", "audio", "human-rubric"] },
    { id: "c1-group-facilitation", category: "group-facilitation", requiredEvidence: ["transcript", "audio", "human-rubric"] },
    { id: "c1-analytical-record", category: "analytical-writing", requiredEvidence: ["transcript", "audio", "human-rubric"] },
  ],
  localizations: createC1Localizations(),
};

export const c2StageAssessment: AssessmentDefinition = {
  id: "assessment-c2",
  stageId: "c2",
  certification: "c2-stage-completion",
  reviewStatus: "draft",
  threshold: 0.8,
  minimumDimensionScore: 0.68,
  requiresHumanReview: true,
  skillIds: ["listening", "speaking", "interaction", "reading", "writing", "vocabulary", "grammar", "kanji", "register", "pragmatics"],
  rubricDimensions: ["comprehensibility", "interaction", "repair", "appropriateness", "task-completion"],
  tasks: [
    { id: "c2-semantic-consequence", category: "semantic-precision", requiredEvidence: ["transcript", "audio", "human-rubric"] },
    { id: "c2-specialist-transfer", category: "specialist-transfer", requiredEvidence: ["transcript", "audio", "human-rubric"] },
    { id: "c2-risk-mediation", category: "risk-mediation", requiredEvidence: ["transcript", "audio", "human-rubric"] },
    { id: "c2-critical-interpretation", category: "critical-interpretation", requiredEvidence: ["transcript", "audio", "human-rubric"] },
  ],
  localizations: createC2Localizations(),
};

export const assessments: AssessmentDefinition[] = [
  a0StageAssessment,
  a1StageAssessment,
  a2StageAssessment,
  japanInteractionReadyAssessment,
  b2StageAssessment,
  c1StageAssessment,
  c2StageAssessment,
];

export function getAssessmentById(assessmentId: string, definitions: readonly AssessmentDefinition[] = assessments): AssessmentDefinition | undefined {
  return definitions.find((assessment) => assessment.id === assessmentId);
}

export function getAssessmentLocalization(
  assessment: AssessmentDefinition,
  locale: LocaleId,
  fallbackLocale: LocaleId = productConfig.defaultLocale,
): AssessmentLocalization {
  return assessment.localizations[locale] ?? assessment.localizations[fallbackLocale] ?? Object.values(assessment.localizations)[0];
}

function createA0Localizations(): AssessmentDefinition["localizations"] {
  return {
    en: {
      title: "A0 First Interaction Check",
      description: "Demonstrate clear sound timing, basic kana recognition, and a short first exchange with repair.",
      tasks: {
        "a0-sound-script": { categoryLabel: "Sound and script", scenario: "Read a short hiragana and katakana set, preserving long vowels, small kana, and ん." },
        "a0-first-meeting": { categoryLabel: "First meeting", scenario: "Open, introduce yourself, ask one question, acknowledge the answer, and close." },
        "a0-time-repair": { categoryLabel: "Repair", scenario: "Request a slower repetition, confirm one time or price, and acknowledge understanding." },
      },
    },
    ja: {
      title: "A0 はじめてのやり取りチェック",
      description: "音の長さ、基本的な仮名の読み、聞き返しを含む短い初対面のやり取りを実演します。",
      tasks: {
        "a0-sound-script": { categoryLabel: "音と文字", scenario: "長音、小さい仮名、んの長さを保ちながら、短いひらがな・カタカナの組を読みます。" },
        "a0-first-meeting": { categoryLabel: "初対面", scenario: "あいさつし、自己紹介し、質問を一つして、相手の答えを受け止め、会話を終えます。" },
        "a0-time-repair": { categoryLabel: "聞き返し", scenario: "ゆっくり繰り返してもらい、時間または値段を確認して、理解したことを伝えます。" },
      },
    },
    he: {
      title: "בדיקת אינטראקציה ראשונה A0",
      description: "הדגמת תזמון צלילים ברור, זיהוי קאנה בסיסי ושיחה ראשונה קצרה הכוללת תיקון אי-הבנה.",
      tasks: {
        "a0-sound-script": { categoryLabel: "צליל וכתב", scenario: "קריאת מקבץ קצר של היראגאנה וקטקאנה תוך שמירה על תנועות ארוכות, קאנה קטנה ו־ん." },
        "a0-first-meeting": { categoryLabel: "מפגש ראשון", scenario: "פתיחת שיחה, הצגה עצמית, שאלה אחת, התייחסות לתשובה וסיום." },
        "a0-time-repair": { categoryLabel: "תיקון", scenario: "בקשה לחזרה איטית יותר, אישור שעה או מחיר והבעת הבנה." },
      },
    },
    ar: {
      title: "اختبار التفاعل الأول A0",
      description: "أظهر وضوح توقيت الأصوات، والتعرّف الأساسي على الكانا، وتبادلاً أولاً قصيراً يتضمن إصلاح سوء الفهم.",
      tasks: {
        "a0-sound-script": { categoryLabel: "الصوت والكتابة", scenario: "اقرأ مجموعة قصيرة من الهيراغانا والكاتاكانا مع الحفاظ على الحركات الطويلة والكانا الصغيرة وん." },
        "a0-first-meeting": { categoryLabel: "اللقاء الأول", scenario: "ابدأ الحديث وعرّف بنفسك واسأل سؤالاً واحداً وتفاعل مع الإجابة ثم اختم." },
        "a0-time-repair": { categoryLabel: "إصلاح الفهم", scenario: "اطلب التكرار ببطء، وأكّد وقتاً أو سعراً، ثم عبّر عن فهمك." },
      },
    },
  };
}

function createJirLocalizations(): AssessmentDefinition["localizations"] {
  return {
    en: {
      title: "Japan Interaction Ready",
      description: "Complete unscripted practical situations with audio, transcript, and a trained human decision.",
      tasks: {
        "jir-food": { categoryLabel: "Food", scenario: "Order, clarify an ingredient, and resolve an incorrect dish politely." },
        "jir-transport": { categoryLabel: "Transport", scenario: "Recover from a missed connection and confirm the revised route." },
        "jir-social": { categoryLabel: "Social", scenario: "Join a small social exchange, respond to an invitation, and close naturally." },
        "jir-problem": { categoryLabel: "Problem resolution", scenario: "Explain a service problem, negotiate a practical solution, and verify it." },
      },
    },
    ja: {
      title: "日本でのやり取り準備完了",
      description: "台本のない実用場面を行い、音声と文字起こしを提出して、訓練を受けた評価者の判定を受けます。",
      tasks: {
        "jir-food": { categoryLabel: "食事", scenario: "注文し、材料を確認し、間違った料理について丁寧に解決します。" },
        "jir-transport": { categoryLabel: "交通", scenario: "乗り継ぎに遅れた状況から立て直し、変更後の経路を確認します。" },
        "jir-social": { categoryLabel: "交流", scenario: "短い交流に加わり、誘いに応じ、自然に会話を終えます。" },
        "jir-problem": { categoryLabel: "問題解決", scenario: "サービス上の問題を説明し、現実的な解決策を相談して確認します。" },
      },
    },
    he: {
      title: "מוכנות לאינטראקציה ביפן",
      description: "ביצוע מצבים מעשיים ללא תסריט, עם שמע, תמלול והחלטה של מעריך אנושי מיומן.",
      tasks: {
        "jir-food": { categoryLabel: "אוכל", scenario: "הזמנה, בירור מרכיב ופתרון מנומס של מנה שגויה." },
        "jir-transport": { categoryLabel: "תחבורה", scenario: "התאוששות מהחמצת קישור ואישור המסלול המעודכן." },
        "jir-social": { categoryLabel: "חברה", scenario: "הצטרפות לשיחה קצרה, תגובה להזמנה וסיום טבעי." },
        "jir-problem": { categoryLabel: "פתרון בעיות", scenario: "הסבר בעיית שירות, גיבוש פתרון מעשי ואישורו." },
      },
    },
    ar: {
      title: "الاستعداد للتفاعل في اليابان",
      description: "أنجز مواقف عملية غير مكتوبة مع تسجيل صوتي ونص وقرار من مقيّم بشري مدرّب.",
      tasks: {
        "jir-food": { categoryLabel: "الطعام", scenario: "اطلب الطعام واستوضح أحد المكونات وعالج تقديم طبق غير صحيح بأدب." },
        "jir-transport": { categoryLabel: "النقل", scenario: "تعامل مع فوات وسيلة ربط وأكّد المسار المعدّل." },
        "jir-social": { categoryLabel: "التواصل الاجتماعي", scenario: "انضم إلى تبادل اجتماعي قصير واستجب لدعوة واختتم بصورة طبيعية." },
        "jir-problem": { categoryLabel: "حل المشكلات", scenario: "اشرح مشكلة في خدمة وتفاوض على حل عملي ثم تحقّق منه." },
      },
    },
  };
}

function createA1Localizations(): AssessmentDefinition["localizations"] {
  return {
    en: {
      title: "A1 Essential Encounters Check",
      description: "Complete routine shopping, transport, coordination, and reading tasks with focused repair and confirmation.",
      tasks: {
        "a1-purchase": { categoryLabel: "Service purchase", scenario: "Identify an item, request a quantity, confirm the total, choose payment, and close." },
        "a1-route": { categoryLabel: "Transport", scenario: "State a destination, find the platform and time, repair one missed detail, and repeat the route back." },
        "a1-coordination": { categoryLabel: "Social coordination", scenario: "Invite or respond, settle a time and place, and handle an unavailable option appropriately." },
        "a1-message": { categoryLabel: "Functional literacy", scenario: "Read a short notice or message, extract the task details, and write a useful response." },
      },
    },
    ja: {
      title: "A1 基本的な場面のチェック",
      description: "買い物、交通、予定調整、読み取りの課題を行い、必要な聞き返しと確認を実演します。",
      tasks: {
        "a1-purchase": { categoryLabel: "買い物", scenario: "商品を示し、数量を頼み、合計を確認し、支払方法を選んで、やり取りを終えます。" },
        "a1-route": { categoryLabel: "交通", scenario: "目的地を伝え、ホームと時刻を確認し、聞き取れなかった点を聞き返して、経路を復唱します。" },
        "a1-coordination": { categoryLabel: "予定調整", scenario: "誘うか返事をし、時間と場所を決め、都合が合わない案に適切に対応します。" },
        "a1-message": { categoryLabel: "実用的な読み書き", scenario: "短い案内やメッセージから必要事項を読み取り、役に立つ返事を書きます。" },
      },
    },
    he: {
      title: "בדיקת מפגשים חיוניים A1",
      description: "ביצוע משימות קנייה, תחבורה, תיאום וקריאה תוך תיקון ממוקד ואישור פרטים.",
      tasks: {
        "a1-purchase": { categoryLabel: "רכישה בשירות", scenario: "זיהוי פריט, בקשת כמות, אישור הסכום, בחירת תשלום וסיום." },
        "a1-route": { categoryLabel: "תחבורה", scenario: "ציון יעד, איתור רציף ושעה, תיקון פרט שלא נשמע וחזרה על המסלול." },
        "a1-coordination": { categoryLabel: "תיאום חברתי", scenario: "הזמנה או מענה, קביעת זמן ומקום וטיפול מכבד באפשרות שאינה מתאימה." },
        "a1-message": { categoryLabel: "אוריינות שימושית", scenario: "קריאת הודעה קצרה, חילוץ פרטי המשימה וכתיבת תשובה מועילה." },
      },
    },
    ar: {
      title: "اختبار المواقف الأساسية A1",
      description: "أنجز مهام التسوق والنقل والتنسيق والقراءة مع الإصلاح المركّز وتأكيد التفاصيل.",
      tasks: {
        "a1-purchase": { categoryLabel: "شراء خدمي", scenario: "حدّد السلعة واطلب الكمية وأكّد المجموع واختر طريقة الدفع ثم اختم." },
        "a1-route": { categoryLabel: "النقل", scenario: "اذكر الوجهة واعرف الرصيف والوقت وأصلح تفصيلاً فائتاً ثم أعد المسار للتأكيد." },
        "a1-coordination": { categoryLabel: "تنسيق اجتماعي", scenario: "قدّم دعوة أو أجب عنها وحدد وقتاً ومكاناً وتعامل بلطف مع خيار غير مناسب." },
        "a1-message": { categoryLabel: "قراءة وكتابة وظيفية", scenario: "اقرأ إشعاراً أو رسالة قصيرة واستخرج تفاصيل المهمة واكتب رداً مفيداً." },
      },
    },
  };
}

function createA2Localizations(): AssessmentDefinition["localizations"] {
  return {
    en: {
      title: "A2 Everyday Survival Check",
      description: "Resolve routine complications across travel, lodging, health communication, public information, and changing plans.",
      tasks: {
        "a2-disrupted-arrival": { categoryLabel: "Transport and lodging", scenario: "Explain a transport disruption to a lodging provider, repair one missed condition, choose an alternative, and confirm the revised arrival." },
        "a2-health-instructions": { categoryLabel: "Health communication", scenario: "Describe a symptom and relevant constraint, then accurately repeat back a pharmacist’s timing and escalation instructions." },
        "a2-public-notice": { categoryLabel: "Public information", scenario: "Read and hear a disruption notice, identify the reason, status, exception, and required next action, then ask one focused question." },
        "a2-plan-change": { categoryLabel: "Social coordination", scenario: "Change a plan by phone or message, explain the reason briefly, settle a new time and place, and send a correct written recap." },
      },
    },
    ja: {
      title: "A2 日常生活対応チェック",
      description: "移動、宿泊、健康に関するやり取り、公共情報、予定変更の場面で、日常的な問題に対応します。",
      tasks: {
        "a2-disrupted-arrival": { categoryLabel: "移動と宿泊", scenario: "交通の乱れを宿泊施設に説明し、聞き取れなかった条件を確認して、代替案を選び、到着予定を再確認します。" },
        "a2-health-instructions": { categoryLabel: "健康に関するやり取り", scenario: "症状と重要な条件を伝え、薬剤師から聞いた服用時刻と受診に関する案内を正確に復唱します。" },
        "a2-public-notice": { categoryLabel: "公共情報", scenario: "運行などの案内を読んで聞き、理由、状況、例外、次に必要な行動を特定し、焦点を絞った質問を一つします。" },
        "a2-plan-change": { categoryLabel: "予定調整", scenario: "電話またはメッセージで予定を変更し、理由を簡潔に説明し、新しい時間と場所を決め、正確な確認文を送ります。" },
      },
    },
    he: {
      title: "בדיקת התנהלות יומיומית A2",
      description: "פתרון תקלות שגרתיות בתחבורה, לינה, תקשורת בריאותית, מידע ציבורי ושינוי תוכניות.",
      tasks: {
        "a2-disrupted-arrival": { categoryLabel: "תחבורה ולינה", scenario: "הסבר שיבוש תחבורה למקום הלינה, תיקון תנאי שלא נשמע, בחירת חלופה ואישור זמן ההגעה המעודכן." },
        "a2-health-instructions": { categoryLabel: "תקשורת בריאותית", scenario: "תיאור תסמין ומגבלה רלוונטית, ולאחר מכן חזרה מדויקת על הוראות הרוקח לגבי תזמון ופנייה לטיפול." },
        "a2-public-notice": { categoryLabel: "מידע ציבורי", scenario: "קריאה והאזנה להודעת שיבוש, זיהוי הסיבה, המצב, החריג והפעולה הבאה, ושאלה ממוקדת אחת." },
        "a2-plan-change": { categoryLabel: "תיאום חברתי", scenario: "שינוי תוכנית בטלפון או בהודעה, הסבר קצר, קביעת זמן ומקום חדשים ושליחת סיכום כתוב נכון." },
      },
    },
    ar: {
      title: "اختبار التعامل اليومي A2",
      description: "عالج مشكلات روتينية في النقل والسكن والتواصل الصحي والمعلومات العامة وتغيير الخطط.",
      tasks: {
        "a2-disrupted-arrival": { categoryLabel: "النقل والسكن", scenario: "اشرح تعطل النقل لمكان الإقامة، واستوضح شرطاً لم تسمعه، واختر بديلاً، وأكّد موعد الوصول المعدّل." },
        "a2-health-instructions": { categoryLabel: "التواصل الصحي", scenario: "صف عرضاً صحياً وقيداً مهماً، ثم أعد بدقة تعليمات الصيدلي حول التوقيت ومتى تطلب الرعاية." },
        "a2-public-notice": { categoryLabel: "المعلومات العامة", scenario: "اقرأ واستمع إلى إشعار تعطل، وحدد السبب والحالة والاستثناء والخطوة المطلوبة، ثم اطرح سؤالاً مركزاً واحداً." },
        "a2-plan-change": { categoryLabel: "التنسيق الاجتماعي", scenario: "غيّر خطة عبر الهاتف أو رسالة، واشرح السبب باختصار، وحدد وقتاً ومكاناً جديدين، وأرسل ملخصاً كتابياً صحيحاً." },
      },
    },
  };
}

function createB2Localizations(): AssessmentDefinition["localizations"] {
  return {
    en: {
      title: "B2 Nuanced Participation Check",
      description: "Demonstrate calibrated stance, register control, collaborative decision-making, detailed reading, and formal writing for trained human review.",
      tasks: {
        "b2-register-repair": { categoryLabel: "Register and repair", scenario: "Deliver the same bounded request to a peer and a formal contact, then repair an interpretation that changes the commitment." },
        "b2-collaborative-decision": { categoryLabel: "Collaborative decision", scenario: "Frame a decision, compare evidence and constraints, challenge one assumption respectfully, and close with owners and a review trigger." },
        "b2-critical-reading": { categoryLabel: "Critical reading", scenario: "Read a detailed public text, identify its claim and evidence boundary, distinguish implication from fact, and give a balanced synthesis." },
        "b2-formal-position": { categoryLabel: "Formal writing", scenario: "Write a decision-ready recommendation for a defined reader, with evidence, one counterpoint, scope, and requested next action." },
      },
    },
    ja: {
      title: "B2 ニュアンスを含む参加力チェック",
      description: "立場の強さ、場面に合う言葉遣い、共同意思決定、詳しい読解、正式な文章作成を実演し、訓練を受けた評価者の判定を受けます。",
      tasks: {
        "b2-register-repair": { categoryLabel: "言葉遣いと修復", scenario: "同じ範囲の依頼を同僚と正式な相手に伝え、約束の内容が変わる誤解を修正します。" },
        "b2-collaborative-decision": { categoryLabel: "共同意思決定", scenario: "判断課題を示し、根拠と制約を比較し、前提を丁寧に問い直し、担当と見直し条件を確認します。" },
        "b2-critical-reading": { categoryLabel: "批判的読解", scenario: "詳しい一般向け文章を読み、主張と根拠の範囲を特定し、示唆と事実を分けて、バランスよく要約します。" },
        "b2-formal-position": { categoryLabel: "正式な文章", scenario: "特定の読者に向けて、根拠、反対材料、適用範囲、求める次の行動を含む提案を書きます。" },
      },
    },
    he: {
      title: "בדיקת השתתפות מדויקת B2",
      description: "הדגמת עמדה מדודה, התאמת משלב, קבלת החלטות משותפת, קריאה מפורטת וכתיבה רשמית לבדיקת מעריך אנושי מיומן.",
      tasks: {
        "b2-register-repair": { categoryLabel: "משלב ותיקון", scenario: "הצגת אותה בקשה מוגדרת לעמית ולאיש קשר רשמי, ותיקון פרשנות שמשנה את ההתחייבות." },
        "b2-collaborative-decision": { categoryLabel: "החלטה משותפת", scenario: "מסגור החלטה, השוואת ראיות ומגבלות, ערעור מכבד על הנחה וסיום עם אחראים ותנאי בדיקה מחדש." },
        "b2-critical-reading": { categoryLabel: "קריאה ביקורתית", scenario: "קריאת טקסט ציבורי מפורט, זיהוי הטענה וגבולות הראיות, הבחנה בין משמעות משתמעת לעובדה וסיכום מאוזן." },
        "b2-formal-position": { categoryLabel: "כתיבה רשמית", scenario: "כתיבת המלצה מוכנה להחלטה לקורא מוגדר, עם ראיות, טענת נגד, היקף והפעולה הבאה המבוקשת." },
      },
    },
    ar: {
      title: "اختبار المشاركة الدقيقة B2",
      description: "أظهر موقفاً متدرجاً وتحكماً في الأسلوب واتخاذ قرار تعاونياً وقراءة مفصلة وكتابة رسمية لمراجعة مقيّم بشري مدرّب.",
      tasks: {
        "b2-register-repair": { categoryLabel: "الأسلوب وإصلاح الفهم", scenario: "قدّم الطلب المحدد نفسه لزميل ولجهة رسمية، ثم أصلح تفسيراً يغيّر نطاق الالتزام." },
        "b2-collaborative-decision": { categoryLabel: "قرار تعاوني", scenario: "حدّد القرار وقارن الأدلة والقيود وراجع افتراضاً باحترام واختم بتحديد المسؤولين وشرط المراجعة." },
        "b2-critical-reading": { categoryLabel: "قراءة نقدية", scenario: "اقرأ نصاً عاماً مفصلاً وحدد ادعاءه وحدود أدلته وافصل الاستنتاج عن الحقيقة وقدّم خلاصة متوازنة." },
        "b2-formal-position": { categoryLabel: "كتابة رسمية", scenario: "اكتب توصية جاهزة للقرار لقارئ محدد تتضمن دليلاً وحجة مقابلة ونطاقاً والخطوة التالية المطلوبة." },
      },
    },
  };
}

function createC1Localizations(): AssessmentDefinition["localizations"] {
  return {
    en: {
      title: "C1 Professional Range Check",
      description: "Demonstrate implicit-meaning control, expert briefing, complex facilitation, and accountable analytical writing for trained human review.",
      tasks: {
        "c1-implicit-alignment": { categoryLabel: "Implicit alignment", scenario: "Interpret qualified agreement in a consequential exchange, state your inference, verify its scope, and repair a mistaken commitment." },
        "c1-expert-briefing": { categoryLabel: "Expert briefing", scenario: "Present a bounded recommendation with evidence and limitations, then answer a difficult multi-part challenge without overstating the claim." },
        "c1-group-facilitation": { categoryLabel: "Group facilitation", scenario: "Frame authority, balance relevant perspectives, reframe conflict, test convergence, and preserve dissent in a conditional recommendation." },
        "c1-analytical-record": { categoryLabel: "Analytical writing", scenario: "Produce a concise decision record or brief linking claim, evidence status, alternatives, dissent, conditions, owners, and review triggers." },
      },
    },
    ja: {
      title: "C1 専門的な運用力チェック",
      description: "含意の調整、専門的な説明、複雑な進行、責任ある分析文書を実演し、訓練を受けた評価者の判定を受けます。",
      tasks: {
        "c1-implicit-alignment": { categoryLabel: "含意と認識合わせ", scenario: "重要なやり取りで条件付きの賛同を解釈し、推論を示して範囲を確認し、誤った約束の記録を修正します。" },
        "c1-expert-briefing": { categoryLabel: "専門的な説明", scenario: "根拠と限界を伴う範囲の明確な提案を行い、複数部分からなる難しい質問に、主張を強めすぎず答えます。" },
        "c1-group-facilitation": { categoryLabel: "集団の進行", scenario: "権限を明示し、必要な視点を整え、対立を捉え直し、合意可能性を確認して、異論を条件付き推奨に残します。" },
        "c1-analytical-record": { categoryLabel: "分析文書", scenario: "主張、根拠の状態、代替案、異論、条件、担当、見直し条件を結ぶ簡潔な意思決定記録または分析文書を作成します。" },
      },
    },
    he: {
      title: "בדיקת טווח מקצועי C1",
      description: "הדגמת שליטה במשמעות משתמעת, תדרוך מומחים, הנחיה מורכבת וכתיבה אנליטית אחראית לבדיקת מעריך אנושי מיומן.",
      tasks: {
        "c1-implicit-alignment": { categoryLabel: "תיאום משתמע", scenario: "פירוש הסכמה מסויגת בשיחה משמעותית, הצגת ההסקה, בדיקת היקפה ותיקון התחייבות שגויה." },
        "c1-expert-briefing": { categoryLabel: "תדרוך מומחים", scenario: "הצגת המלצה תחומה עם ראיות ומגבלות ומענה לאתגר רב־חלקי בלי להפריז בטענה." },
        "c1-group-facilitation": { categoryLabel: "הנחיית קבוצה", scenario: "מסגור סמכות, איזון נקודות מבט, ניסוח מחדש של עימות, בדיקת התכנסות ושימור הסתייגות בהמלצה מותנית." },
        "c1-analytical-record": { categoryLabel: "כתיבה אנליטית", scenario: "יצירת רישום החלטה תמציתי המקשר טענה, מצב ראיות, חלופות, הסתייגות, תנאים, אחראים ותנאי בחינה מחדש." },
      },
    },
    ar: {
      title: "اختبار النطاق المهني C1",
      description: "أظهر التحكم في المعنى الضمني والإحاطة الخبيرة وتيسير المجموعة المعقد والكتابة التحليلية المسؤولة لمراجعة مقيّم بشري مدرّب.",
      tasks: {
        "c1-implicit-alignment": { categoryLabel: "المواءمة الضمنية", scenario: "فسّر موافقة مشروطة في حوار مؤثر، واذكر استنتاجك، وتحقق من نطاقه، وأصلح التزاماً فُهم خطأ." },
        "c1-expert-briefing": { categoryLabel: "إحاطة خبيرة", scenario: "قدّم توصية محددة مع الأدلة والحدود، ثم أجب عن تحدٍ صعب متعدد الأجزاء من دون المبالغة في الادعاء." },
        "c1-group-facilitation": { categoryLabel: "تيسير المجموعة", scenario: "حدّد الصلاحية ووازن وجهات النظر وأعد صياغة الخلاف واختبر التقارب واحفظ الاعتراض في توصية مشروطة." },
        "c1-analytical-record": { categoryLabel: "كتابة تحليلية", scenario: "أنشئ سجل قرار موجزاً يربط الادعاء وحالة الأدلة والبدائل والاعتراض والشروط والمسؤولين ومحفزات المراجعة." },
      },
    },
  };
}

function createC2Localizations(): AssessmentDefinition["localizations"] {
  return {
    en: {
      title: "C2 Expert Flexibility Check",
      description: "Demonstrate consequence-aware semantic precision, rapid specialist transfer, non-flattening mediation, and revisable critical interpretation for trained human review.",
      tasks: {
        "c2-semantic-consequence": { categoryLabel: "Semantic precision", scenario: "Resolve and repair a fine lexical or grammatical distinction whose interpretation changes institutional action or responsibility." },
        "c2-specialist-transfer": { categoryLabel: "Specialist transfer", scenario: "Enter an unfamiliar specialist exchange, verify authoritative terminology, preserve an evidence limit, and explain it accurately to a non-specialist audience." },
        "c2-risk-mediation": { categoryLabel: "Risk mediation", scenario: "Mediate expert, institutional, and affected-party perspectives in an evolving risk situation, issue public action, and visibly correct an overclaim." },
        "c2-critical-interpretation": { categoryLabel: "Critical interpretation", scenario: "Develop a text or cultural interpretation with evidence, ambiguity, positional limits, alternative models, and explicit conditions for revision." },
      },
    },
    ja: {
      title: "C2 専門的な柔軟性チェック",
      description: "結果に責任を持つ意味の精密さ、新しい専門領域への移行、単純化しない仲介、修正可能な批判的解釈を実演し、訓練を受けた評価者の判定を受けます。",
      tasks: {
        "c2-semantic-consequence": { categoryLabel: "意味の精密さ", scenario: "解釈によって制度上の行動や責任が変わる、細かな語彙・文法上の区別を判断し、誤りを修正します。" },
        "c2-specialist-transfer": { categoryLabel: "専門領域への移行", scenario: "未知の専門的なやり取りに参加し、権威ある用語を確認し、証拠の限界を保って、非専門家に正確に説明します。" },
        "c2-risk-mediation": { categoryLabel: "リスクの仲介", scenario: "変化するリスク場面で専門家、制度、影響を受ける側の視点を仲介し、一般向けの行動を示して、過大な主張を見える形で訂正します。" },
        "c2-critical-interpretation": { categoryLabel: "批判的解釈", scenario: "文章または文化について、根拠、曖昧さ、自分の位置による限界、代替モデル、修正条件を含む解釈を構築します。" },
      },
    },
    he: {
      title: "בדיקת גמישות מומחה C2",
      description: "הדגמת דיוק סמנטי מודע להשלכות, מעבר מהיר לשיח מומחים, תיווך שאינו משטח ופרשנות ביקורתית הניתנת לעדכון לבדיקת מעריך אנושי מיומן.",
      tasks: {
        "c2-semantic-consequence": { categoryLabel: "דיוק סמנטי", scenario: "פתרון ותיקון הבחנה מילונית או דקדוקית עדינה שפירושה משנה פעולה מוסדית או אחריות." },
        "c2-specialist-transfer": { categoryLabel: "מעבר לתחום מומחה", scenario: "כניסה לשיח מומחה לא מוכר, אימות מינוח מוסמך, שמירת גבול ראייתי והסבר מדויק לקהל שאינו מומחה." },
        "c2-risk-mediation": { categoryLabel: "תיווך סיכון", scenario: "תיווך נקודות מבט של מומחים, מוסדות ונפגעים במצב סיכון מתפתח, הנחיית פעולה לציבור ותיקון גלוי של טענה מוגזמת." },
        "c2-critical-interpretation": { categoryLabel: "פרשנות ביקורתית", scenario: "פיתוח פרשנות טקסטואלית או תרבותית עם ראיות, עמימות, גבולות עמדה, מודלים חלופיים ותנאים מפורשים לעדכון." },
      },
    },
    ar: {
      title: "اختبار مرونة الخبير C2",
      description: "أظهر دقة دلالية تراعي العواقب وانتقالاً سريعاً إلى خطاب متخصص ووساطة لا تختزل المعنى وتفسيراً نقدياً قابلاً للمراجعة أمام مقيّم بشري مدرّب.",
      tasks: {
        "c2-semantic-consequence": { categoryLabel: "الدقة الدلالية", scenario: "حلّ وأصلح فرقاً معجمياً أو نحوياً دقيقاً يغيّر تفسيره الإجراء المؤسسي أو المسؤولية." },
        "c2-specialist-transfer": { categoryLabel: "الانتقال إلى تخصص", scenario: "ادخل حواراً تخصصياً غير مألوف وتحقق من المصطلح المعتمد واحفظ حدّ الدليل واشرحه بدقة لغير المختصين." },
        "c2-risk-mediation": { categoryLabel: "وساطة المخاطر", scenario: "توسط بين وجهات نظر الخبراء والمؤسسات والمتأثرين في خطر متغير، وأصدر إجراءً عاماً، وصحّح الادعاء المبالغ فيه علناً." },
        "c2-critical-interpretation": { categoryLabel: "التفسير النقدي", scenario: "طوّر تفسيراً نصياً أو ثقافياً يتضمن الأدلة والغموض وحدود الموقع ونماذج بديلة وشروطاً صريحة للمراجعة." },
      },
    },
  };
}

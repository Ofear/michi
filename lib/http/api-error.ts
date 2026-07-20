import { NextResponse } from "next/server";
import { productConfig } from "@/config/product";
import type { LocaleId } from "@/domain/types";

export type ApiErrorMessage = "auth" | "invalid" | "forbidden" | "notFound" | "conflict" | "validation" | "consent" | "unsupported" | "tooLarge" | "server";

const errorMessages: Record<LocaleId, Record<ApiErrorMessage, string>> = {
  en: {
    auth: "Sign in and try again.",
    invalid: "Check the submitted fields and try again.",
    forbidden: "Your account does not have permission for this action.",
    notFound: "The requested record was not found. Refresh and try again.",
    conflict: "This record is no longer in the required state. Refresh before retrying.",
    validation: "Resolve the listed validation issues before continuing.",
    consent: "Accept the current voice consent notice before uploading audio.",
    unsupported: "Use one of the supported audio formats and try again.",
    tooLarge: "Use a smaller, non-empty audio recording and try again.",
    server: "The operation could not be completed. Keep your local work and retry.",
  },
  ja: {
    auth: "サインインして、もう一度お試しください。",
    invalid: "入力内容を確認して、もう一度お試しください。",
    forbidden: "この操作を行う権限がありません。",
    notFound: "対象が見つかりません。更新して、もう一度お試しください。",
    conflict: "対象の状態が変わりました。更新してから再試行してください。",
    validation: "表示された検証エラーを修正してから続けてください。",
    consent: "音声を送信する前に、現在の同意内容を確認してください。",
    unsupported: "対応している音声形式を使用してください。",
    tooLarge: "空でない、より小さい音声を使用してください。",
    server: "操作を完了できませんでした。端末の内容を保持したまま再試行してください。",
  },
  he: {
    auth: "יש להתחבר ולנסות שוב.",
    invalid: "יש לבדוק את השדות שנשלחו ולנסות שוב.",
    forbidden: "לחשבון אין הרשאה לפעולה זו.",
    notFound: "הרשומה המבוקשת לא נמצאה. יש לרענן ולנסות שוב.",
    conflict: "מצב הרשומה השתנה. יש לרענן לפני ניסיון נוסף.",
    validation: "יש לתקן את בעיות האימות המוצגות לפני שממשיכים.",
    consent: "יש לאשר את הודעת ההסכמה הקולית העדכנית לפני העלאת שמע.",
    unsupported: "יש להשתמש בפורמט שמע נתמך ולנסות שוב.",
    tooLarge: "יש להשתמש בהקלטה קטנה יותר שאינה ריקה.",
    server: "לא ניתן להשלים את הפעולה. העבודה המקומית נשמרת וניתן לנסות שוב.",
  },
  ar: {
    auth: "سجّل الدخول ثم أعد المحاولة.",
    invalid: "راجع الحقول المرسلة ثم أعد المحاولة.",
    forbidden: "لا يملك حسابك صلاحية تنفيذ هذا الإجراء.",
    notFound: "لم يتم العثور على السجل المطلوب. حدّث الصفحة ثم أعد المحاولة.",
    conflict: "تغيّرت حالة السجل. حدّث الصفحة قبل إعادة المحاولة.",
    validation: "عالج مشكلات التحقق المعروضة قبل المتابعة.",
    consent: "وافق على إشعار معالجة الصوت الحالي قبل رفع التسجيل.",
    unsupported: "استخدم تنسيق صوت مدعوماً ثم أعد المحاولة.",
    tooLarge: "استخدم تسجيلاً أصغر وغير فارغ ثم أعد المحاولة.",
    server: "تعذر إكمال العملية. احتفظ بعملك المحلي ثم أعد المحاولة.",
  },
};

export function apiError(
  request: Request,
  code: string,
  message: ApiErrorMessage,
  status: number,
  details: Record<string, unknown> = {},
) {
  const locale = resolveRequestLocale(request.headers.get("accept-language"));
  return NextResponse.json({ code, kind: message, error: errorMessages[locale][message], ...details }, { status });
}

export function resolveRequestLocale(acceptLanguage: string | null): LocaleId {
  const supported = new Set(productConfig.locales.map((locale) => locale.id));
  for (const candidate of acceptLanguage?.split(",") ?? []) {
    const tag = candidate.split(";")[0]?.trim().toLowerCase();
    const base = tag?.split("-")[0];
    if (base && supported.has(base as LocaleId)) return base as LocaleId;
  }
  return productConfig.defaultLocale;
}

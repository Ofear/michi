import { describe, expect, it } from "vitest";
import { resolveRequestLocale } from "@/lib/http/api-error";

describe("localized API errors", () => {
  it("resolves BCP 47 language ranges with a safe fallback", () => {
    expect(resolveRequestLocale("he-IL,he;q=0.9,en;q=0.8")).toBe("he");
    expect(resolveRequestLocale("ja-JP")).toBe("ja");
    expect(resolveRequestLocale("fr-FR")).toBe("en");
  });
});

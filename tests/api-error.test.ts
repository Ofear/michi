import { describe, expect, it } from "vitest";
import { apiError, resolveRequestLocale } from "@/lib/http/api-error";
import { readApiErrorKey } from "@/lib/http/client-error";

describe("localized API errors", () => {
  it("resolves BCP 47 language ranges with a safe fallback", () => {
    expect(resolveRequestLocale("he-IL,he;q=0.9,en;q=0.8")).toBe("he");
    expect(resolveRequestLocale("ja-JP")).toBe("ja");
    expect(resolveRequestLocale("fr-FR")).toBe("en");
  });

  it("returns a stable error kind alongside localized actionable copy", async () => {
    const response = apiError(
      new Request("https://michi.test/api/learner", { headers: { "accept-language": "he-IL" } }),
      "AUTHENTICATION_REQUIRED",
      "auth",
      401,
    );

    await expect(response.json()).resolves.toMatchObject({
      code: "AUTHENTICATION_REQUIRED",
      kind: "auth",
      error: expect.stringMatching(/יש להתחבר/),
    });
  });

  it("maps a structured API failure to a learner translation key", async () => {
    const response = Response.json({ code: "VOICE_CONSENT_REQUIRED", kind: "consent", error: "localized" }, { status: 412 });
    await expect(readApiErrorKey(response, "errors.server")).resolves.toBe("errors.consent");
  });
});

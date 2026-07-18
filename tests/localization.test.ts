import { createInstance } from "i18next";
import { describe, expect, it } from "vitest";
import { productConfig } from "@/config/product";
import { messages } from "@/content/messages";

describe("localization configuration", () => {
  it("defines all supported catalogs and RTL directions", () => {
    expect(productConfig.locales.map((locale) => locale.id)).toEqual(["en", "ja", "he", "ar"]);
    expect(productConfig.locales.filter((locale) => locale.direction === "rtl").map((locale) => locale.id)).toEqual(["he", "ar"]);
    for (const locale of productConfig.locales) expect(messages[locale.id]).toBeDefined();
  });

  it("falls back to reviewed English when a draft catalog lacks a key", async () => {
    const instance = createInstance();
    await instance.init({
      resources: Object.fromEntries(Object.entries(messages).map(([id, translation]) => [id, { translation }])),
      lng: "ar",
      fallbackLng: productConfig.defaultLocale,
      initAsync: false,
    });
    expect(instance.t("lesson.title")).toBe("Hear the rhythm before the words");
    expect(instance.t("nav.today")).toBe("اليوم");
  });
});


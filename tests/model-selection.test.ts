import { describe, expect, it } from "vitest";
import { modelRegistry } from "@/config/model-registry";
import { canPromoteModel, selectModel } from "@/lib/voice/model-selection";

describe("voice model governance", () => {
  it("blocks unmeasured Japanese candidates from promotion", () => {
    const candidate = modelRegistry.find((entry) => entry.state === "candidate");
    expect(candidate).toBeDefined();
    expect(canPromoteModel(candidate!).allowed).toBe(false);
  });

  it("selects the deterministic fallback when no evaluated champion exists", () => {
    expect(selectModel(modelRegistry, "tutor", ["device"])?.id).toBe("conversation-script-fallback-v1");
  });
});


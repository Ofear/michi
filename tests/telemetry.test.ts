import { describe, expect, it } from "vitest";
import { safeTelemetryAttributes } from "@/lib/observability/telemetry";

describe("telemetry redaction", () => {
  it("keeps operational dimensions and drops raw speech, secrets, and arbitrary payloads", () => {
    expect(safeTelemetryAttributes({
      "correlation.id": "corr-1",
      "voice.stage": "first-audio",
      "latency.ms": 420,
      transcript: "raw learner speech",
      audio: new Uint8Array([1, 2, 3]),
      secret: "provider-secret",
    })).toEqual({
      "correlation.id": "corr-1",
      "voice.stage": "first-audio",
      "latency.ms": 420,
    });
  });
});


import { describe, expect, it, vi } from "vitest";
import { instrumentSttAdapter, instrumentTutorAdapter } from "@/lib/voice/instrumentation";

describe("voice adapter instrumentation", () => {
  it("wraps STT and tutor stages without changing their contracts", async () => {
    const transcribe = vi.fn(async () => ({ text: "こんにちは", confidence: 0.9 }));
    const respond = vi.fn(async () => ({ responseText: "こんにちは", transcript: "こんにちは", feedback: { evidence: [] } }));
    const stt = instrumentSttAdapter({ transcribe }, { modelId: "stt-champion", provider: "self-hosted" });
    const tutor = instrumentTutorAdapter({ respond }, { modelId: "tutor-champion", provider: "regional" });
    await expect(stt.transcribe(new ArrayBuffer(1), "ja-JP")).resolves.toEqual({ text: "こんにちは", confidence: 0.9 });
    await expect(tutor.respond({ transcript: "こんにちは", scenarioId: "greeting", turnId: "one" })).resolves.toEqual(expect.objectContaining({ responseText: "こんにちは" }));
    expect(transcribe).toHaveBeenCalledOnce();
    expect(respond).toHaveBeenCalledOnce();
  });
});

import type { PronunciationAdapter, SttAdapter, TtsAdapter, TutorAdapter } from "@/domain/voice";
import { traceOperation } from "@/lib/observability/telemetry";

type AdapterTelemetry = { modelId: string; provider: string };

function attributes(stage: string, telemetry: AdapterTelemetry) {
  return { "voice.stage": stage, "model.id": telemetry.modelId, provider: telemetry.provider };
}

export function instrumentSttAdapter(adapter: SttAdapter, telemetry: AdapterTelemetry): SttAdapter {
  return {
    transcribe: (audio, locale, signal) => traceOperation("voice.stt", attributes("stt", telemetry), () => adapter.transcribe(audio, locale, signal)),
  };
}

export function instrumentTutorAdapter(adapter: TutorAdapter, telemetry: AdapterTelemetry): TutorAdapter {
  return {
    respond: (input, signal) => traceOperation("voice.tutor", attributes("tutor", telemetry), () => adapter.respond(input, signal)),
  };
}

export function instrumentTtsAdapter(adapter: TtsAdapter, telemetry: AdapterTelemetry): TtsAdapter {
  return {
    synthesize: (content, locale, signal) => traceOperation("voice.tts", attributes("tts", telemetry), () => adapter.synthesize(content, locale, signal)),
  };
}

export function instrumentPronunciationAdapter(adapter: PronunciationAdapter, telemetry: AdapterTelemetry): PronunciationAdapter {
  return {
    evaluate: (input) => traceOperation("voice.pronunciation", attributes("pronunciation", telemetry), () => adapter.evaluate(input)),
  };
}

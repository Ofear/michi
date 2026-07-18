import { z } from "zod";

export const modelCapabilities = ["transport", "vad", "turn-detection", "stt", "tutor", "tts", "pronunciation", "assessment"] as const;
export const modelStates = ["candidate", "champion", "fallback", "retired"] as const;

export const modelRegistryEntrySchema = z.object({
  id: z.string().min(1),
  capability: z.enum(modelCapabilities),
  provider: z.string().min(1),
  modelVersion: z.string().min(1),
  language: z.string().min(2),
  state: z.enum(modelStates),
  qualityScore: z.number().min(0).max(100),
  latencyP95Ms: z.number().int().nonnegative(),
  costMicros: z.number().int().nonnegative(),
  license: z.string().min(1),
  privacyClass: z.enum(["device", "regional-private", "provider-processed"]),
  region: z.string().min(1),
  rollbackModelId: z.string().min(1).optional(),
  passedEvaluationCases: z.array(z.string().min(1)),
});

export const requiredJapaneseEvaluationCases = [
  "native-casual-speech",
  "adult-learner-accents",
  "counters-and-numbers",
  "japanese-english-code-switching",
  "mora-and-long-vowel-prosody",
  "polite-casual-register",
  "first-audio-latency",
  "interruption-recovery",
  "unsafe-request-handling",
] as const;

export type ModelCapability = (typeof modelCapabilities)[number];
export type ModelState = (typeof modelStates)[number];
export type ModelRegistryEntry = z.infer<typeof modelRegistryEntrySchema>;

export type VoiceSessionDescriptor =
  | { mode: "livekit"; url: string; token: string; roomName: string; correlationId: string }
  | { mode: "deterministic-fallback"; reason: string; correlationId: string };

export type TutorTurn = {
  transcript: string;
  responseText: string;
  audioUrl?: string;
  feedback: { repairKey?: string; evidence: Array<{ skillId: string; score: number }> };
};

export interface SttAdapter {
  transcribe(audio: ArrayBuffer, locale: string, signal?: AbortSignal): Promise<{ text: string; confidence: number }>;
}

export interface TutorAdapter {
  respond(input: { transcript: string; scenarioId: string; turnId: string }, signal?: AbortSignal): Promise<TutorTurn>;
}

export interface TtsAdapter {
  synthesize(text: string, locale: string, signal?: AbortSignal): Promise<ReadableStream<Uint8Array>>;
}

export interface PronunciationAdapter {
  evaluate(input: { expected: string; transcript: string; audio?: ArrayBuffer }): Promise<{ score: number; evidence: string[] }>;
}


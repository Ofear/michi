# Voice and model operations

## Realtime path

```text
Browser microphone
  → explicit session consent
  → LiveKit room and TURN
  → Silero VAD
  → Japanese-aware turn detection
  → STT adapter
  → curriculum-scoped tutor adapter
  → TTS adapter
  → streamed LiveKit audio
```

The web application owns no provider-specific learner workflow. STT, tutor, TTS, pronunciation, and assessment are interfaces. The registry selects an allowed champion, then fallback, by capability and privacy class.

## Promotion gate

A candidate cannot become champion until measured quality and p95 latency are present and the Japanese suite passes native casual speech, adult learner accents, counters and numbers, Japanese-English code switching, mora and long-vowel prosody, polite/casual register, first-audio latency, interruption recovery, and unsafe-request handling.

Each entry records provider, immutable model version, language, state, quality, latency, cost, license, privacy class, region, evaluation cases, and rollback id. A failed deployment moves traffic to an evaluated fallback; it does not silently promote an unevaluated candidate.

## Failure behavior

- Missing authentication or LiveKit configuration returns the deterministic scenario engine.
- Connection failure preserves the same local guided conversation.
- A provider error never discards the learner event or completed step.
- Raw audio is not logged.
- Correlation ids connect the browser request, token, room metadata, provider turns, and assessment evidence.

## Audio

The microphone is never enabled before explicit consent. Uploads enforce current consent version, content type, byte limit, ownership, checksum, and retention. Deletion removes the original and listed derived R2 objects, updates metadata, and writes an audit event.


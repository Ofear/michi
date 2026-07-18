# Product Requirements

## Audience and outcome

The primary learner is an adult beginning Japanese from zero. The product uses practical, respectful, non-childish instruction. The first major completion certificate is Japan Interaction Ready; the full pathway continues to expert functional proficiency.

## Learning system

1. Provide a complete pathway covering A0, A1, A2, B1, B2, C1, and C2.
2. Organize progress around communicative Can-do outcomes, supported by grammar, vocabulary, kanji, pronunciation, listening, reading, writing, culture, pragmatics, and register.
3. Treat JLPT N5–N1 preparation as an optional overlay, not the definition of communicative ability.
4. Track mastery separately for recognition, recall, comprehension, production, interaction, pronunciation, and appropriateness.
5. Use FSRS for item-level review scheduling; do not use flashcard retention as the sole proficiency measure.
6. Require demonstrated task performance before advancing through certification gates.
7. Support placement, alternative paths, remediation, skip-if-mastered rules, and explicit prerequisites.
8. Keep published curricula immutable and migrate learners through explicit version rules.

## Japan Interaction Ready

Certification requires a human-reviewed, unrehearsed interaction plus scenario tasks covering at minimum food, transport, everyday social interaction, and problem resolution. The rubric measures comprehensibility, listening, response appropriateness, repair strategies, politeness, and task completion. Automated feedback can support practice but cannot be the sole final certifier.

## Multilingual behavior

1. Keep `uiLocale`, `explanationLocale`, and target language independent.
2. Use BCP 47 locale identifiers and locale fallbacks.
3. Support left-to-right and right-to-left presentation.
4. Keep Japanese examples canonical while localizing explanations, hints, culture notes, and assessment instructions.
5. Treat kana-only, furigana, kanji, and romaji as display preferences, not separate content languages.
6. Ship an initial English interface and architecture-ready Japanese, Hebrew, and Arabic catalogs.

## Learner experience

1. Onboarding captures goals, available study time, prior knowledge, interface language, explanation language, and Japanese display preference.
2. The Today experience presents one clear next action, due reviews, progress, and an optional conversation task.
3. Lessons support explanation, modeling, controlled practice, retrieval, production, feedback, and reflection.
4. Conversation practice supports listening, speaking, interruption, replay, slower audio, transcript, furigana, and level-appropriate help.
5. Progress views explain what the learner can do, not only points or streaks.
6. Gamification is optional and must not use shame or loss-aversion pressure.

## Curriculum studio

Authorized authors can create, clone, edit, validate, preview, publish, and retire curriculum versions. They can edit localized content, connect graph nodes, configure rules through forms, inspect coverage, and simulate learner paths. Publishing fails when graph or content validation fails.

## Voice and AI

1. Use LiveKit as the realtime transport and session foundation.
2. Keep STT, LLM, TTS, pronunciation analysis, and assessment behind typed adapters.
3. Maintain champion, fallback, candidate, and retired model states in a model registry.
4. Evaluate models on native and non-native Japanese, latency, numbers and counters, code-switching, prosody, register, cost, privacy, and license.
5. Provide a deterministic text/audio fallback when realtime AI is unavailable.
6. Never generate unsupervised certification decisions from an LLM alone.

## Responsive web and offline behavior

Use one responsive installable PWA for desktop, tablet, and mobile. Cache eligible lesson content and queue progress events while offline. Voice sessions require connectivity and provide a recorded push-to-talk fallback when live transport is unavailable.

## Privacy and security

Use server-side authorization, least privilege, secure headers, rate limiting, audit logs for authoring actions, explicit consent for audio, configurable retention, and secrets only through runtime configuration. Do not expose provider credentials to browsers.

## Quality

Meet WCAG 2.2 AA, support reduced motion and keyboard-only use, pass responsive tests, achieve good Core Web Vitals, provide observable errors and latency, and maintain rollback paths for curriculum and model changes.


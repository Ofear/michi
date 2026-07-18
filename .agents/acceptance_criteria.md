# Acceptance Criteria

---

## Complete adult Japanese learning platform — 2026-07-19

### Context

These criteria define completion for the open-source-first, multilingual Japanese-learning web platform. The platform must take an adult from no Japanese through a configurable A0–C2 pathway, with Japan Interaction Ready as the first major communication certification. The user delegated routine product and implementation decisions and requested dynamic behavior without hard-coded business values.

### Criteria

#### Functional

- [ ] A new learner can complete onboarding, choose languages and goals, receive a placement result, and start an appropriate first lesson.
- [ ] The application exposes a complete, validated A0–C2 curriculum graph with explicit prerequisites, stage outcomes, skills, scenarios, assessments, and remediation paths.
- [ ] Curriculum order, levels, locales, navigation, mastery thresholds, scenarios, and product metadata are loaded from typed configuration or persistent records rather than embedded in UI branches.
- [ ] A learner can complete lessons containing explanation, examples, controlled practice, retrieval, production, feedback, and completion evidence.
- [ ] The system tracks mastery independently across listening, speaking, interaction, reading, writing, vocabulary, grammar, kanji, pronunciation, register, and pragmatics.
- [ ] FSRS schedules review items from recorded results and produces a deterministic due-review queue.
- [ ] The next-activity selector respects prerequisites, due reviews, remediation, placement evidence, goal-path priorities, and curriculum version.
- [ ] A learner can complete text and voice conversation scenarios with transcript, replay, slower audio, help, interruption, and recoverable failure behavior.
- [ ] Japan Interaction Ready assessment covers food, transport, social interaction, and problem resolution and requires human-reviewed spoken evidence.
- [ ] Progress views describe demonstrated Can-do outcomes and skill evidence rather than relying only on points, streaks, or completed screens.
- [ ] Authorized curriculum authors can draft, edit, validate, preview, publish, clone, retire, and migrate versioned learning paths without code changes.
- [ ] Publishing rejects invalid graphs, missing required localization, incomplete assessment coverage, and unsafe migration targets.
- [ ] The platform includes shared-foundation paths for travel, daily life, JLPT, business, academic, and media goals without duplicating shared concepts.

#### Multilingual and responsive

- [ ] Interface and explanation locales are independent from Japanese target content, use BCP 47 identifiers, and have defined fallback behavior.
- [ ] English, Japanese, Hebrew, and Arabic catalogs render through the localization layer; Hebrew and Arabic switch the document and layout to RTL.
- [ ] Kana-only, furigana, kanji, and romaji preferences change Japanese presentation without duplicating lesson records.
- [ ] Core learner and author flows work at 320, 375, 768, 1024, and 1440 pixel viewport widths without hidden required actions or horizontal page overflow.
- [ ] The web app is installable as a PWA, caches eligible learning content, and safely synchronizes queued progress after reconnecting.

#### Voice and model quality

- [ ] Voice transport and session orchestration use LiveKit interfaces; STT, LLM, TTS, pronunciation, and evaluation remain replaceable adapters.
- [ ] The model registry supports candidate, champion, fallback, and retired states with version, language, quality, latency, cost, license, privacy, and rollback metadata.
- [ ] Provider failure automatically selects an allowed fallback or a deterministic non-AI experience without losing learner progress.
- [ ] Model promotion is blocked until the Japanese evaluation suite passes native speech, learner accents, counters, numbers, code-switching, prosody, register, latency, and safety checks.
- [ ] Automated scores cannot independently award the final Japan Interaction Ready certification.

#### Error handling and data integrity

- [ ] Invalid user input produces localized, actionable errors without corrupting progress or curriculum state.
- [ ] Learning-event writes and offline synchronization are idempotent and duplicate submissions do not duplicate mastery or reviews.
- [ ] A learner pinned to a published curriculum version is not silently moved when authors publish a new version.
- [ ] Missing or unavailable optional AI, media, translation, or analytics services do not prevent access to core lessons and reviews.
- [ ] Author actions, curriculum publication, migrations, assessment decisions, and audio deletion requests create auditable records.

#### Security, privacy, and accessibility

- [ ] All protected reads and writes enforce server-side identity and authorization; client state is never the authorization source.
- [ ] Provider secrets are server-only, logs redact sensitive values, and dependency/container scans report no unresolved critical vulnerabilities at release.
- [ ] Audio recording requires explicit consent, follows configurable retention, and can be deleted with its derived artifacts and metadata.
- [ ] All core flows pass WCAG 2.2 AA checks, keyboard-only operation, visible focus, accessible names, contrast, screen-reader status announcements, and reduced-motion behavior.
- [ ] Locale direction, font loading, captions, transcripts, and audio alternatives remain accessible on mobile and desktop.

#### Performance and observability

- [ ] Public and core learner routes meet good Core Web Vitals targets in supported mobile and desktop test profiles.
- [ ] Voice telemetry measures connection, turn detection, transcript, model, first-audio, interruption, and failure latency without logging raw audio.
- [ ] Correlation ids connect browser, API, worker, and voice events; operators can identify failed curriculum decisions and provider calls.
- [ ] Backup, restore, curriculum rollback, model rollback, and deployment rollback procedures are documented and tested.

#### Validation

- [ ] Production build completes successfully — verified by: `npm run build`.
- [ ] Static analysis completes successfully — verified by: `npm run lint`.
- [ ] Unit and integration tests complete successfully — verified by: `npm test`.
- [ ] End-to-end learner, author, localization, offline, and voice-fallback suites pass against the running application.
- [ ] Curriculum validation passes for every published version and every required node is reachable from an allowed placement state.
- [ ] A trained Japanese reviewer signs off the canonical curriculum, learner-facing Japanese, production voice, and Japan Interaction Ready rubric.

#### Out of Scope

- Native iOS or Android binaries; the deliverable is a responsive installable web application.
- A guarantee of native-speaker identity or accent at C2.
- Republishing copyrighted textbooks, audio, dictionary data, or model weights without compatible licenses.
- Payment processing until entitlement rules and a payment provider are separately authorized.

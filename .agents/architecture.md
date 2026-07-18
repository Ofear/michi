# Reference Architecture

## Architectural style

Use a modular monolith for the product core and separate only workloads with materially different execution needs: realtime voice, background processing, and durable infrastructure. This minimizes distributed-system code while keeping clean extraction boundaries.

## Deployable surfaces

1. **Web platform** — responsive learner app, public site, API routes, server rendering, curriculum studio, localization, and identity-aware pages.
2. **Worker** — imports, media processing, reporting, notifications, graph validation, review generation, and model evaluation jobs.
3. **Voice agent** — LiveKit session orchestration, turn handling, model adapters, tutor policy, transcripts, and conversation telemetry.
4. **LiveKit server** — WebRTC, rooms, TURN, media routing, and browser SDK connectivity.

The current Sites implementation is a Cloudflare-compatible vertical slice. Domain contracts remain storage- and host-independent so the same product can use D1 during hosted prototyping and PostgreSQL/Payload in the full platform deployment.

## Web baseline — July 19, 2026

- Node.js 24 LTS for production.
- Next.js 16.2 stable and React 19.2 security-patched releases.
- TypeScript 6.0 for ecosystem compatibility; TypeScript 7 stays in an evaluation branch until toolchain support is complete.
- Tailwind CSS 4.3, Base UI 1.x, Motion, Storybook 10.4.
- Serwist for service workers and Dexie for device-local offline queues.
- i18next for interface catalogs and Weblate for translation workflow.

## Data architecture

### Content and curriculum

- Curriculum, curriculum version, path, node, edge, concept, localized content, lesson template, scenario, Can-do, assessment, rubric, and publication validation.
- Content records use stable ids and explicit locale records.
- Published versions are immutable.

### Learner state

- Profile, preferences, enrollment, mastery evidence, attempts, sessions, FSRS cards, review logs, scenario evidence, assessment evidence, and certification decisions.
- Append-only learning events feed derived mastery summaries.
- Idempotency keys protect offline retries and provider callbacks.

### Media

- Object storage contains audio, images, exports, and derived assets.
- Relational storage contains ownership, consent, retention, status, checksum, and content metadata.

## Core modules

- Identity and profile
- Localization
- Curriculum graph and versioning
- Lesson orchestration
- Mastery and FSRS
- Assessment and rubrics
- Conversation sessions
- Model registry and evaluation
- Media and consent
- Notifications
- Analytics and observability
- Entitlements

## Dynamic curriculum model

Node types: concept, lesson, exercise, review, scenario, checkpoint, assessment, human evaluation, remediation, branch, and certification.

Edge types: requires, unlocks, recommended-after, remediates, alternative, and skips-if-mastered.

The authoring lifecycle is draft → validate → simulate → preview → publish → assign → measure → clone next version. Validation prevents unreachable required nodes, forbidden prerequisite cycles, missing assessment coverage, missing required locales, and invalid migration targets.

## Voice pipeline

Browser audio → LiveKit → noise control → Silero VAD → Japanese-aware turn detection → selected STT → tutor policy and curriculum tools → selected LLM → selected Japanese TTS → streamed reply.

Model selection is data-driven. A registry stores capability, provider, model version, language, quality, latency, cost, license, privacy class, region, and state. Candidate promotion requires Japanese evaluation and rollback metadata.

## Frontend architecture

- Server-rendered route shells and minimal client islands.
- A route-independent application shell driven by navigation configuration.
- Product copy from translation catalogs.
- Curriculum and dashboard content from typed repositories, never component literals.
- CSS design tokens and logical properties.
- Motion only for meaningful state or spatial transitions.
- Accessible primitives from established libraries.

## Observability

Trace lesson starts, answer attempts, curriculum decisions, voice pipeline stages, provider calls, assessment evidence, and background jobs using correlation ids. Collect latency, failure, quality, and learning-outcome metrics without placing raw learner speech or secrets in logs.


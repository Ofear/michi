# Michi Japanese

Michi is an open-source-first, multilingual Japanese learning platform for adults. The current technical preview combines a responsive learner application, configurable A0–C2 curriculum graph, server-derived mastery, persisted FSRS review, offline progress, protected curriculum lifecycle APIs, human-reviewed assessment rules, and replaceable LiveKit voice infrastructure.

The platform is under active development. A0 through C2 have complete planned draft lesson minutes, runnable scenarios, and executable human-review assessment definitions. The release validator reports zero missing lesson, scenario, or assessment coverage, but blocks publication until all 365 lessons, 7 scenarios, and 7 assessments receive qualified review.

The first major destination is **Japan Interaction Ready** at B1: the learner can handle food, transport, social interaction, and problem resolution with a trained human reviewer making the final certification decision.

## Technology baseline

- Next.js 16.2, React 19.2, TypeScript 6, Vinext, and Cloudflare Workers
- Tailwind CSS 4 design tokens, Base UI, Motion, and Lucide
- i18next with English fallback plus Japanese, Hebrew, and Arabic catalogs
- Drizzle ORM with D1, R2 media storage, and immutable SQL migrations
- Dexie offline outbox, Serwist service worker, and ts-fsrs scheduling
- LiveKit client/server SDKs with adapter contracts and deterministic fallback
- Zod boundaries, Vitest, Node integration tests, ESLint, and TypeScript checks

Every dependency is version-pinned in `package.json`. Business values live in typed configuration, curriculum content, or persistent records rather than presentation branches.

## Run locally

Use Node.js 24 LTS.

```bash
npm install
npm run db:migrate:local
npm run dev
```

The local Cloudflare environment creates project-local D1 and R2 bindings from `.openai/hosting.json`. No provider key is required for the deterministic lesson, review, or conversation paths.

Optional live voice configuration is server-only:

```text
LIVEKIT_URL=wss://your-livekit-host
LIVEKIT_API_KEY=...
LIVEKIT_API_SECRET=...
```

Without all three values, `/api/voice/session` returns the deterministic conversation fallback and learner progress remains available.

## Quality commands

```bash
npm run typecheck
npm run lint
npm test
npm run build
npm audit --omit=dev
```

`npm test` runs domain tests, builds the Cloudflare application, and validates emitted server, PWA, hosting, and migration artifacts.

The Worker runs the configured audio-retention cleanup at 03:00 UTC through a Cloudflare Cron Trigger. Local cron behavior can be exercised against a running dev server at `/cdn-cgi/handler/scheduled?format=json` after local migrations are applied.

## Product surfaces

- `/` — responsive learner app, onboarding, path, practice, progress, preferences, and assessment destination
- `/studio` — identity- and role-protected curriculum studio
- `/assessments` — assessor-only evidence queue and complete human rubric workspace
- `/api/learner` — server-authoritative plan, mastery, review queue, and adaptive next activity
- `/api/learning-events` — idempotent append-only learner evidence
- `/api/curriculum` — validate, clone, publish, retire, dry-run, and execute bounded curriculum migrations
- `/api/voice/session` — authenticated LiveKit session or deterministic fallback
- `/api/media/audio` — consented audio upload and ownership-checked deletion
- `/api/assessment` — task evidence, review submission, assessor queue, and assessor-only decisions

## Configuration and content

- `config/product.ts` — locales, policy thresholds, privacy, PWA, and feature flags
- `config/model-registry.ts` — capability, provider, version, state, quality, latency, license, privacy, region, and rollback
- `content/syllabus.ts` — shared A0–C2 syllabus and goal-path electives
- `content/curriculum-graph.ts` — draft version, nodes, edges, paths, and migration map
- `content/assessments.ts` — Japan Interaction Ready tasks and human rubric
- `content/messages.ts` — interface localization catalogs with explicit English fallback

## Documentation

- `docs/architecture.md` — runtime and data architecture
- `docs/research-and-product-brief.md` — LexiTeach comparison and July 2026 technology rationale
- `docs/curriculum-governance.md` — graph, validation, publication, and migration
- `docs/voice-and-models.md` — realtime flow, adapters, consent, evaluation, and fallback
- `docs/operations.md` — deploy, backup, restore, rollback, and incident checks
- `docs/security-and-privacy.md` — authorization, data handling, audio retention, and audit boundaries

The original goal, complete requirements, research decisions, delivery plan, and acceptance criteria are preserved under `.agents/`.

Current completion evidence is in `docs/completion-audit-2026-07-19.md` and `.agents/acceptance-validations/michi-platform-validation.md`. Do not treat a structurally valid graph or passing build as a complete course.

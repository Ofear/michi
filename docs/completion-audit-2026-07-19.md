# Michi Japanese baseline completion audit — 2026-07-19

## Verdict

**Not complete.** This document records the baseline audit that triggered the current remediation loop. The canonical current verdict is maintained in `.agents/acceptance-validations/michi-platform-validation.md`.

- Baseline implementation-plan completion: **57%** — one of seven phases complete, six partially complete.
- Baseline acceptance evidence: **24 pass, 16 partial, 3 unverified** (weighted score **74%**).
- Baseline runnable content: **2 lessons, 1 review item, 1 conversation scenario** for a syllabus of **56 shared modules plus 12 electives**.
- Release status: private technical preview, not a completed learning product.
- Current remediation: server-authoritative plans/mastery/selection, persisted FSRS, stage-bound assessment evidence, and passed-assessment stage exit are connected. The repository contains 365 draft lessons, 7 reviews, 7 scenarios, and 7 executable assessments. A0 has all 536 planned lesson minutes, A1 all 776, A2 all 1,361, B1 all 2,041, B2 all 1,686, C1 all 1,856, and C2 all 1,886; publication remains blocked by 379 qualified-review issues, with zero missing lesson/scenario/assessment coverage.

## Method

The audit cross-referenced `.agents/goal.md`, `.agents/requirements.md`, `.agents/plans/japanese-learning-platform.md`, `.agents/acceptance_criteria.md`, source, tests, database migrations, and the previous acceptance report. A feature counts as complete only when the learner or authorized operator can use it through the running product and authoritative state is preserved. An isolated domain function or structural test is not treated as complete product wiring.

## Implementation plan

| Phase | Status | Evidence and gap |
|---|---|---|
| 1. Foundation and first learner experience | Done | Responsive shell, localized navigation, seven-step onboarding, lesson/practice/progress/preferences, tests, and accessibility foundations exist. |
| 2. Learning engine | Partial | Stored events drive independent mastery, persisted FSRS, multi-lesson node roll-up, adaptive next activity, and a stable terminal C2 state. A0–C2 are runnable drafts; production measurement remains incomplete. |
| 3. Persistence and identity | Done | D1 profiles/plans/events/review cards, SSR learner snapshots, identity-aware APIs, R2, and the idempotent Dexie outbox form the authoritative runtime. Browser storage is limited to offline/cache/device preference roles. |
| 4. Conversation and assessment | Partial | LiveKit contracts, deterministic conversation fallback, consented R2 audio, localized stage assessments, learner evidence submission, a protected human review queue, complete rubric input, and assessor-only decisions exist. A deployed voice agent and captured fallback speech remain absent. |
| 5. Curriculum studio | Partial | Protected schema-backed node/localization forms, learner-style draft preview, validator-derived coverage, ordered path simulation, advanced JSON, and validate/clone/publish/retire/migrate operations exist. Lesson-body forms and direct edge/path-membership controls remain incomplete. |
| 6. Full content system | Partial | A0–C2 module metadata and six shared goal paths exist. Every stage has exact planned draft lesson coverage, a runnable scenario, and an executable assessment; no authored stage is Japanese-review approved. |
| 7. Production hardening | Partial | PWA build, offline queue, security headers, complete action auditing, telemetry, scheduled retention, isolated D1/R2/model rollback evidence, and 320–1440 responsive learner evidence exist. Core Web Vitals, hosted identity/voice journeys, and Japanese reviewer approval remain open. |

## Historical baseline acceptance criteria audit

The table below preserves the initial audit findings that motivated remediation. It is not the current evidence report; current per-criterion verdicts and test counts are maintained in `.agents/acceptance-validations/michi-platform-validation.md`.

| # | Status | Evidence-backed finding |
|---:|:---:|---|
| 1 | Partial | Onboarding selects UI locale, goal, self-reported A0/A1 experience, and pace. It does not capture explanation/display preferences, run a placement assessment, persist to the server, or place beyond A1. |
| 2 | Pass | `content/curriculum-graph.ts` defines a validated 100+ node A0–C2 graph with stages, prerequisites, scenarios, assessments, remediation, paths, and required localization. This passes graph structure only; it does not prove full lesson content. |
| 3 | Pass | Product policy, navigation, locales, stages, graph data, and scenario records live outside presentation components and are boundary-validated. |
| 4 | Pass | The A0/A1 lesson runner supports explanation, controlled retrieval, production, feedback, reflection, and event evidence. Coverage across the course is addressed separately as a critical goal gap. |
| 5 | Partial | `deriveMasterySummary` models eleven independent skills, but no repository derives or persists learner mastery from real events; the progress UI reads `demoLearner` scores. |
| 6 | Partial | `ts-fsrs` scheduling and due ordering are tested, but the UI creates a new empty card for every rating, does not use the `review_cards` table, and displays a seeded due count. |
| 7 | Partial | `selectNextActivity` is tested for path, placement, prerequisites, and due priority, but no learner route calls it and no authoritative evidence snapshot supplies it. |
| 8 | Partial | Deterministic transcript/help, browser TTS replay/slow mode, speech cancellation, LiveKit connection, and fallback exist. The learner button advances fixed turns; there is no captured fallback speech, active voice agent, or proven barge-in flow. |
| 9 | Partial | The rubric and protected assessment API cover all required scenarios and human decisions. The learner UI only lists tasks and cannot record/submit the required evidence; no reviewer queue is exposed. |
| 10 | Partial | The progress view shows skill bars and destination stages, but values and completed Can-do counts are seeded demo data and specific demonstrated Can-do evidence is not shown. |
| 11 | Partial | Protected JSON authoring supports lifecycle APIs, but draft preview, graph editing, localization forms, coverage reporting, and path simulation are absent. |
| 12 | Pass | Publication and migration validation reject invalid schema, reachability, localization, scenario/assessment coverage, paths, and unsafe targets. |
| 13 | Pass | Six paths share the canonical foundation and add goal-specific electives. |
| 14 | Pass | Interface and explanation locales are independent providers with English fallback and configured BCP 47-compatible identifiers. |
| 15 | Pass | English, Japanese, Hebrew, and Arabic catalogs are routed through i18next; RTL direction is configured for Hebrew and Arabic. |
| 16 | Pass | Kana, furigana, kanji, and romaji display modes render from shared Japanese content. |
| 17 | Unverified | Responsive CSS exists, but the five required viewport widths have not yet been exercised in browser QA. |
| 18 | Pass | Manifest, icons, Serwist worker, cache policy, Dexie outbox, reconnect sync, and artifact tests exist. |
| 19 | Pass | LiveKit owns transport/session boundaries and STT, tutor, TTS, and pronunciation remain typed adapters. |
| 20 | Pass | Registry schema and records include all lifecycle states and required operational metadata. |
| 21 | Pass | Missing authentication/configuration or connection failure returns deterministic practice, while progress uses an independent offline queue. |
| 22 | Pass | Promotion rejects missing Japanese evaluation cases and invalid measurement data. |
| 23 | Pass | Final certification requires reviewer identity/time and assessor authorization. |
| 24 | Partial | Persistent APIs return localized structured errors, but learner/studio components do not consistently render localized actionable detail and several client failures are silently swallowed. |
| 25 | Partial | Event insertion and retry keys are idempotent. Mastery/review projections do not yet exist, so duplicate protection for those projections is not implemented end-to-end. |
| 26 | Pass | Profiles pin `curriculumVersionId`; publishing does not mutate pins and migrations are explicit. |
| 27 | Pass | Core lesson/review surfaces retain deterministic behavior when optional services are unavailable. |
| 28 | Partial | Publication, migration, assessment, and audio deletion are audited. Validation returns before audit insertion, so not every author action is auditable. |
| 29 | Pass | Persistent routes enforce platform identity and server-side roles/ownership. |
| 30 | Pass | Secrets are server-only, telemetry attributes are allowlisted, and the last production audit reported no high or critical vulnerabilities. |
| 31 | Partial | Upload consent, size/type validation, retention timestamps, ownership, R2 deletion, metadata state, and auditing exist. No scheduled retention-enforcement job is implemented. |
| 32 | Partial | Axe structural tests, semantic controls, focus styles, reduced motion, and status regions exist. Full keyboard, contrast, screen-reader, and responsive WCAG validation has not run in a real browser. |
| 33 | Pass | Direction, Japanese font use, deterministic text alternatives, help, replay, slow audio, and LiveKit captions are implemented. |
| 34 | Unverified | No mobile/desktop Core Web Vitals measurement artifact exists. |
| 35 | Partial | Safe spans cover session, transport, microphone, and replaceable adapters. Turn detection, first audio, and interruption are not measured in a deployed voice agent. |
| 36 | Pass | Correlation ids propagate through browser queue, worker/API, event spans, and LiveKit metadata. |
| 37 | Partial | Procedures are documented; no isolated D1/R2 restore or model rollback drill artifact exists. |
| 38 | Pass | The last recorded `npm run build` completed successfully. |
| 39 | Pass | The last recorded lint and typecheck completed successfully. |
| 40 | Pass | The repository contains 12 Vitest files / 25 tests plus artifact and running-app tests; the previous report's 7/16 count is stale. |
| 41 | Partial | HTTP boundaries and jsdom journeys run, but authenticated hosted author/assessor flows, real offline-browser behavior, and live voice E2E are not proven. |
| 42 | Pass | Published graph validation and reachability mutation tests pass. |
| 43 | Unverified | No trained Japanese reviewer approval artifact exists. |

## Critical gaps

1. **Qualified content review is absent.** All 365 lessons, seven scenarios, and seven assessments remain draft-blocked; structurally complete authored coverage is not a linguistic, pedagogical, or assessment-quality approval claim.
2. **Voice remains a transport/fallback slice.** LiveKit transport exists, but a deployed Japanese voice agent, captured fallback speech, barge-in evidence, and measured Japanese speech quality do not.
3. **The author experience is not yet complete for every content type.** Structured graph, typed-edge, ordered-path, and localized lesson-body editing now persists and reloads one versioned package; scenario and assessment bodies still depend on bundled source data.
4. **Hosted role validation is incomplete.** The assessor workspace passes component/accessibility tests and the protected route redirects anonymous users, but hosted author and assessor identities have not completed browser E2E.
5. **Production evidence is incomplete.** Hosted role E2E and Core Web Vitals remain open. Stage-aligned splitting keeps every client JavaScript chunk below 500 KiB and the 694,457-byte static learner shell excludes the full lesson corpus. The 1,907,056-byte total payload still needs production measurement; retention and isolated restore/rollback pass.

## Next implementation order

1. Obtain qualified Japanese and assessment review for every A0–C2 lesson, scenario, and assessment.
2. Exercise the assessor workspace with hosted assessor identity and qualified review data.
3. Deploy and evaluate the Japanese voice agent, including non-native speech, interruption, latency, and deterministic fallback capture.
4. Extend versioned Studio packages to structured scenario and assessment bodies.
5. Add hosted role E2E, production Core Web Vitals, deeper initial-load optimization, and the remaining non-retention background jobs.

## Completion rule

Do not restore the previous “implementation complete” verdict until the critical gaps are closed and every criterion in `.agents/acceptance_criteria.md` has current evidence.

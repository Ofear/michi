# Acceptance Criteria Validation Report

**Feature / Request:** Open-source-first multilingual adult Japanese learning platform
**Criteria Source:** `.agents/acceptance_criteria.md`
**Validated:** 2026-07-19
**Verdict:** **NOT COMPLETE — ACTIVE DEVELOPMENT**

## Results

| # | Verdict | Current evidence |
|---:|:---:|---|
| 1 | PASS | Seven-step onboarding captures interface/explanation languages, Japanese display, goal, A0–C2 experience placement, and pace; the authenticated plan is server-persisted and SSR-seeded. Browser QA also proved that editing preserves the existing path, placement, and pace. |
| 2 | PASS | The structural A0–C2 graph has 110 nodes, explicit edges, outcomes, skills, scenarios, assessments, remediation, and six paths; structural validation passes. Full teachable content is separately blocked below. |
| 3 | PASS | Product policy, locale, navigation, graph, path, scenario, and model values live in typed configuration/content or persistent records. Authenticated learner responses now carry the validated pinned curriculum graph, so path labels, node outcomes, counts, onboarding choices, and progress do not fall back to the deployed canonical graph. |
| 4 | PASS | A0 through C2 contain their complete planned runnable draft lesson minutes. Lessons include explanation, controlled retrieval, production, feedback, reflection, and event evidence. All authored instructional content remains review-gated. |
| 5 | PASS | Server learner snapshots derive eleven independent skill scores from idempotent stored answer evidence. |
| 6 | PASS | `ts-fsrs` cards are persisted in D1, returned as a due queue, reused for the next rating, and tested deterministically. |
| 7 | PASS | The server snapshot calls the next-activity selector with persisted completion, mastery, reviews, placement, path, and pinned curriculum package. The validated response carries that graph to the learner UI. A passed stage assessment authoritatively advances the path instead of reopening remediation; missing activities are surfaced as unavailable. |
| 8 | PARTIAL | A0–C2 deterministic scenarios have transcript/help, replay, slow audio, turn advance, cancellation, LiveKit transport, and fallback. A deployed voice agent, captured fallback speech, and proven barge-in remain absent. |
| 9 | PASS | Japan Interaction Ready covers food, transport, social interaction, and problem resolution with consented audio/transcript evidence. The protected assessor queue exposes the complete configured rubric and the server alone applies human pass/not-yet decisions. |
| 10 | PASS | Today shows the selected node's Can-do outcome, while the server snapshot returns stable completed Can-do node IDs and Progress lists each localized completed outcome alongside independently derived skill evidence. |
| 11 | PASS | Authorized authors can use schema-backed graph/node/localization, typed-edge, ordered-path, and structured lesson-body controls; add/reorder/remove lesson steps; preview learner copy; save/reopen graph-plus-lesson packages; and invoke protected validate/publish/clone/retire/migrate operations without shipping code. Content edits automatically return lessons to draft review. |
| 12 | PASS | Structural, migration, localization, lesson-reference/stage/step-identity, Japanese-review, and release-coverage validation reject invalid or incomplete publication. The canonical draft currently reports 379 review blockers and zero missing lesson, scenario, or assessment coverage. |
| 13 | PASS | Six goal paths share the foundation and add electives without duplicating shared concepts. |
| 14 | PASS | Interface/explanation locales are independent, server-persisted, BCP 47-compatible, and use explicit English fallback. |
| 15 | PASS | English, Japanese, Hebrew, and Arabic catalogs route through i18next; browser validation proved Hebrew RTL. Draft catalogs intentionally fall back to reviewed English. |
| 16 | PASS | Kana, furigana, kanji, and romaji modes render one content record; kana-only furigana behavior was browser-corrected. |
| 17 | PASS | Learner onboarding, dashboard, lesson, conversation, profile, RTL, and protected author Studio flows passed 320/375/768/1024/1440 browser checks with no horizontal overflow, clipped actions, or invalid action targets. Every Studio mode remained usable; the current lesson editor was remeasured at all five widths and browser logs were clean. |
| 18 | PASS | Installable PWA, Serwist precache, Dexie outbox, immediate online sync, reconnect sync, and idempotent writes are built and tested. |
| 19 | PASS | LiveKit owns transport/session contracts; STT, tutor, TTS, and pronunciation are typed replaceable adapters. |
| 20 | PASS | Registry covers lifecycle state, version, language, quality, latency, cost, license, privacy, region, and rollback. |
| 21 | PASS | Provider/auth/config failures retain deterministic content and independent queued progress. |
| 22 | PASS | Promotion is blocked without measured quality/latency and every required Japanese evaluation case. |
| 23 | PASS | Only an authorized human assessor can award the final certificate. |
| 24 | PASS | APIs return a stable error code and kind with localized detail. Learner plan, activity sync, assessment load/upload/save/review, voice fallback, authoring, and assessor paths render localized or role-appropriate actionable feedback without discarding local state. |
| 25 | PASS | Event uniqueness, offline retry keys, derived mastery, and conditional review projection updates are idempotent. |
| 26 | PASS | Profiles pin curriculum versions and only explicit audited migrations change them. Graph-plus-lesson packages load by the pinned ID, server snapshots select that package's lesson records, and event writes are validated against the same version. |
| 27 | PASS | Optional AI/media/analytics absence does not block the implemented core lessons and reviews. |
| 28 | PASS | Every authorized curriculum request is audited before validation or mutation; publication, migrations, assessment decisions, assessor audio reads, owner/retention deletion, and successful lifecycle results add specific audit evidence. |
| 29 | PASS | Persistent reads/writes enforce platform identity, role, and ownership on the server. |
| 30 | PASS | Secrets stay server-side, telemetry is allowlisted, and production audit has zero high/critical findings; two moderate nested PostCSS advisories remain. |
| 31 | PASS | Consent, limits, retention timestamps, ownership, original/derived R2 deletion, metadata state, and auditing exist. A bounded daily Cloudflare Cron Trigger enforces expired retention and its local scheduled endpoint passed. |
| 32 | PARTIAL | Axe, semantic controls, labels, focus, reduced motion, RTL, and responsive browser checks pass. Full real-screen-reader/contrast/keyboard certification remains open. |
| 33 | PASS | Direction, fonts, captions, transcripts, help, replay, slow audio, and text fallback work across responsive layouts. |
| 34 | UNVERIFIED | No production mobile/desktop Core Web Vitals artifact exists. |
| 35 | PARTIAL | Safe timing spans cover session, transport, microphone, STT, tutor, TTS, and pronunciation; deployed turn detection, first audio, and interruption measurements are absent. |
| 36 | PASS | Correlation IDs connect worker, API, event spans, and LiveKit metadata. |
| 37 | PASS | The runbook is backed by an isolated drill: D1 export/import restored nine tables and four migrations with source/restored count parity; R2 source/backup/restored SHA-256 matched; explicit model rollback planning passed and fails closed. |
| 38 | PASS | `npm run build` passes and emits nine application/API routes, PWA output, D1 migrations, and R2 binding. |
| 39 | PASS | `npm run typecheck` and `npm run lint` pass. |
| 40 | PASS | 21 Vitest files / 86 tests, four build-artifact tests, and one running-app HTTP suite pass. |
| 41 | PARTIAL | Learner/jsdom/offline/accessibility and real HTTP fallback boundaries pass; hosted author/assessor identities, real offline browser, and live voice E2E remain open. |
| 42 | PASS | Structural graph validation and reachability mutation tests pass; release validation separately exposes missing runnable content. |
| 43 | UNVERIFIED | No trained Japanese reviewer approval artifact exists. |

## Summary

- **PASS:** 37
- **PARTIAL:** 4
- **UNVERIFIED:** 2
- **FAIL:** 0
- **Total:** 43

## Blocking content inventory

`validateCurriculumRelease(canonicalCurriculum)` currently reports:

- 0 learning nodes without runnable lesson content.
- 0 scenario nodes without a runnable scenario.
- 0 assessment nodes without an executable assessment.
- 365 runnable lessons still marked draft pending qualified Japanese review.
- 7 runnable scenarios still marked draft pending qualified Japanese review.
- 7 executable assessments still marked draft pending qualified Japanese and assessment review.

These **379 blockers** intentionally disable publication, and every blocker is now review-related. The issue count rose as missing nodes became individually reviewable draft lessons; that is explicit review work, not a coverage regression. A0 has all 536 planned lesson minutes, A1 all 776, A2 all 1,361, B1 all 2,041, B2 all 1,686, C1 all 1,856, and C2 all 1,886, including configured goal-path electives. None can publish before qualified review. The A0–C2 course is structurally complete as a runnable draft, not linguistically or assessment-quality approved.

## Current automated evidence

- `npm run typecheck` — pass.
- `npm run lint` — pass.
- `npm test` — pass: 21 Vitest files / 86 tests, 4 artifact tests, 1 running-app suite.
- `npm run build` — pass.
- `npm audit --omit=dev` — zero high/critical; two moderate PostCSS advisories nested under stable Next.js.
- Browser QA — learner and protected author Studio flows at 320, 375, 768, 1024, and 1440; Hebrew RTL; zero measured horizontal overflow, clipped required actions, or invalid actionable targets; A2/B1/B2/C1/C2 placement, Today lessons/scenarios, review-gated assessments, and plan-edit round trip verified.
- Assessor component QA — protected queue evidence, 15-dimension A0 rubric input, server decision payload, queue removal, and automated accessibility checks pass; hosted assessor-role browser validation remains open.
- Studio QA — schema-backed node/localization edits, typed edge creation, path add/reorder/remove, and structured localized lesson/step production update the version package; draft previews and validator-derived 379-issue coverage render; automated accessibility checks pass. The current Lesson editor has zero page overflow, clipped actions, or invalid hit targets at 320/375/768/1024/1440. At 320px, a title edit, step add/type change, persisted clone, and package reload retained all content; logs were clean. Native 16px radio glyphs remain inside labeled minimum-height targets.
- Operations QA — local Cloudflare scheduled endpoint returned `outcome: ok`; isolated D1/R2 restore and model rollback evidence is recorded in `docs/restore-rollback-drill-2026-07-19.md`.
- Production chunk measurement — build passes without the oversized-chunk warning. Seven stage-aligned lesson chunks are emitted, none are static learner-shell dependencies, and the server returns the current lesson plus the lightweight pinned graph. The static learner shell is 694,457 bytes across nine files; the optional 479,552-byte LiveKit client is the largest file. Four artifact tests enforce these boundaries. Total client JavaScript is 1,907,056 bytes, so production Core Web Vitals remain open.

Do not change this verdict to complete until every partial/unverified criterion has current evidence and the release-coverage gate returns no issues.

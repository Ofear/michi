# Architecture Decision Log

## 2026-07-19 — Stable releases over previews

Use Node 24 LTS, Next.js 16.2, React 19.2, TypeScript 6.0, Vinext, Drizzle, D1, and R2 for the implemented production baseline. Payload/PostgreSQL remains an optional future repository deployment, not a dependency of the current release. Preview lines remain evaluation-only until compatibility and regression gates pass.

## 2026-07-19 — Modular monolith first

Keep the curriculum, learner, assessment, localization, and administration domains in one deployable core. Separate realtime voice and workers because they have different latency and scaling profiles.

## 2026-07-19 — Configuration-driven, not hard-coded

Curriculum, locales, product metadata, levels, thresholds, navigation, provider selection, and feature flags live in typed configuration or persistent content. UI components consume domain contracts rather than deciding business rules.

## 2026-07-19 — Communicative outcome before exam alignment

Use the Japan Foundation Can-do approach for the primary learning model. JLPT preparation is a secondary overlay because it does not by itself certify spoken interaction.

## 2026-07-19 — Human evidence for final interaction certification

AI provides practice and structured evidence. A trained human reviewer remains part of the Japan Interaction Ready certification gate.

## 2026-07-19 — Cloudflare-compatible vertical slice

Use the Sites-provided Vinext surface for the first hosted implementation. Keep domain repositories and provider interfaces portable so production data services can use PostgreSQL/Payload without rewriting learner or curriculum logic.

## 2026-07-19 — Server-authoritative learner projections

Persist the learning plan, append-only evidence, and FSRS cards in D1. Build the learner snapshot and next activity on the server, seed it during SSR, and treat IndexedDB/local storage only as an offline outbox, cache, and device-preference fallback. Never display fabricated mastery or progress.

## 2026-07-19 — Publication requires runnable content coverage

Keep structural graph validation separate from release validation. A graph can be valid while the course is incomplete; publication also requires runnable lesson minutes, scenario implementations, and executable assessments for the graph nodes. Surface missing coverage as blocking author issues rather than silently publishing an outline.

## 2026-07-19 — Curriculum-node completion rolls up lesson evidence

Treat lesson completion as evidence for a stable lesson identifier. A curriculum node becomes complete only when every registered lesson for that node is complete; the selector returns the first uncompleted lesson. Legacy node-only completion is accepted only when the node contains exactly one lesson. Weekly time uses the validated lesson or scenario duration rather than the broader graph-node estimate.

## 2026-07-19 — Editable lesson content uses localized records

Keep product controls in i18next catalogs and store authored lesson copy in locale-keyed content records. Require every step to have content for each curriculum-required locale. Authored minutes may satisfy coverage, but draft lessons remain publication blockers until a qualified Japanese reviewer changes their review status. The bundled canonical curriculum stays draft while any release gate fails.

## 2026-07-19 — Stage assessments drive their own learner surface

Select the assessment referenced by the learner's active stage node rather than substituting the B1 destination certification. Store assessment task copy in locale-keyed content records. Show draft task plans for transparency, but do not collect sensitive audio until the assessment has passed editorial and Japanese-language review. Once approved and unlocked, use the same configured component for consent, recording, transcript evidence, persistence, and human-review submission.

## 2026-07-19 — A passed stage assessment closes remediation

Treat a completed human-reviewed stage assessment as authoritative stage-exit evidence. The adaptive selector may choose remediation for weak skills before the assessment passes, but it must not reopen remediation in a stage whose assessment is complete. Continue to the next unlocked path node while retaining prior skill evidence for later review scheduling.

## 2026-07-19 — Reusable communicative lesson seeds

Author repeated five-step communicative lessons through a typed seed factory: contextual input, pattern notice, retrieval, production, and interaction repair. Keep every seed as versioned content data and every generated lesson in draft status. A0 contains 536 planned lesson minutes across 40 drafts; A1 contains 776 across 49; A2 contains 1,361 across 66; B1 contains 2,041 across 75; B2 contains 1,686 across 51; C1 contains 1,856 across 45; and C2 contains 1,886 across 39, including every configured path elective. These coverage totals do not imply linguistic approval or Japan Interaction Ready certification.

## 2026-07-19 — Plan editing preserves authoritative values

Seed onboarding/edit state from the current server-authoritative learning plan when one exists. New learners still use typed product defaults, while returning learners keep their path, placement, and pace unless they explicitly choose replacements. Expose placement choices through the validated experience-option configuration; authored A2, B1, B2, C1, and C2 content becomes self-placeable without adding stage branches to the component.

## 2026-07-19 — Starter lessons follow graph foundations

Resolve a stage starter from its `${stageId}-foundation` node before using a stage-level fallback. Content registration order is an implementation detail and must not decide learner progression, especially during offline or server-refresh windows.

## 2026-07-19 — Author issue previews are bounded

Compute and retain the complete release-validation result, but render only the configured first page of issues in the studio with an explicit total and remaining count. Large draft inventories must not create an unbounded DOM or make accessibility checks and author navigation degrade as content grows.

## 2026-07-19 — Terminal progression is an explicit state

When the selector returns no next activity after every C2 requirement is complete, derive the final-stage assessment from the configured stage order and return `unavailable`. Never reuse the A0 starter fallback for a learner who has reached the end of the graph; registration order and generic fallback behavior must not restart a completed course.

## 2026-07-19 — Human assessment uses one protected decision boundary

Expose awaiting submissions through a bounded assessor-only queue, reuse the configured assessment tasks and rubric dimensions in the workspace, and let the existing server decision function apply thresholds and dimension floors. Never let the client choose a pass directly. Authorize and audit access to retained learner audio, and remove decided submissions from the active queue without deleting their evidence or decision record.

## 2026-07-19 — Guided Studio edits the canonical document

Keep one curriculum JSON document as the source of truth and let schema-backed node, skill, duration, required-locale, preview, coverage, and path views read and update that same document. Do not create a second form-specific curriculum model. Retain advanced JSON for complete graph operations while progressively adding bounded guided controls.

## 2026-07-19 — Retention is a scheduled, auditable invariant

Use the Worker module `scheduled()` handler and a Wrangler Cron Trigger for expired audio cleanup. Select a bounded batch of active expired assets, delete original and derived R2 keys, then atomically mark metadata deleted and insert an audit record. Keep failures visible to Cron Trigger history and never log raw audio or transcripts.

## 2026-07-19 — Rollback plans fail closed

Require an explicit rollback model id whose target exists, is already a fallback, matches the capability, and has a compatible language. A rollback plan retires the failing entry and preserves the fallback state; it never promotes a candidate or mutates the registry implicitly. Verify D1 and R2 recovery in an isolated persistence root before calling a backup usable.

## 2026-07-19 — Completed Can-do evidence uses stable node identity

Return completed curriculum node IDs in the server-authoritative learner snapshot and resolve their localized titles and outcomes from the pinned curriculum on the client. Do not persist translated display labels as progress keys or infer demonstrated outcomes from aggregate skill percentages.

## 2026-07-19 — Client failures resolve through stable error kinds

Return a stable error `kind` with every API error and map that kind to learner-interface translation keys. Preserve role-specific server detail for author and assessor tools, surface offline persistence failures in one accessible application notice, and keep local work intact while the user retries.

## 2026-07-19 — Lesson bundles follow proficiency-stage boundaries

Use Vite 8’s Rolldown `output.codeSplitting` to group existing lesson modules by A0–C2 stage and enforce a 500 KiB artifact ceiling. Do not silence the warning or inflate its threshold. Keep production Web Vitals and total transferred JavaScript as separate release evidence because smaller chunks alone do not prove a fast initial experience.

## 2026-07-19 — Learner snapshots carry only the current lesson

Return the current validated lesson with the server-authoritative learner snapshot so the interactive shell does not statically import all 365 drafts. Keep a tiny typed starter-ID manifest for offline selection, validate it against the canonical registry, and lazy-load the canonical registry only for anonymous/offline plans that do not have a server lesson.

## 2026-07-19 — Guided graph controls mutate one canonical draft

Let authors add/remove typed edges and add/reorder/remove path membership through bounded forms that mutate the same curriculum JSON used by validation and lifecycle APIs. Reject self-links and duplicate typed edges immediately, preserve at least one path node, and rely on the existing graph validator to block unsafe reachability or cycle changes from publication.

## 2026-07-19 — Curriculum versions package graph and lesson content

Persist the authored graph and structured lesson records together under one content hash and semantic version. Keep graph JSON and lesson forms as distinct views of that package, automatically return edited lessons to draft review, and reject duplicate IDs, invalid node references, stage mismatches, and duplicate step IDs before publication. Learner snapshots and event validation resolve lesson records from the profile's pinned package; never substitute a different version silently.

## 2026-07-19 — Learner responses carry the pinned graph outline

Return the validated pinned curriculum graph with authenticated learner state and cross-check its version ID, active path, next node, and current lesson relationship at the client boundary. Use that graph for path labels, onboarding choices, module counts, Can-do outcomes, and progress evidence. Keep the bundled canonical graph only as the explicit anonymous/offline fallback.

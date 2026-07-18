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

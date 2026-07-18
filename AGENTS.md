# Michi Japanese — Project Instructions

## Product goal

Build a production-grade, multilingual Japanese-learning web platform for adults. The first major certification outcome is **Japan Interaction Ready**: a learner can independently handle ordinary conversations and practical situations with Japanese people in Japan. The complete curriculum continues from A0 through C2-level expert functional proficiency.

## Decision policy

- Make progress without asking routine implementation questions. Select the safest, simplest option that best serves learner outcomes.
- Prefer stable July 2026 releases over previews, release candidates, or newly released majors without ecosystem support.
- Prefer established open-source libraries over custom infrastructure.
- Keep providers replaceable behind typed interfaces.
- Record consequential decisions in `.agents/decisions.md`.
- Do not claim completion until `.agents/acceptance_criteria.md` passes.

## Dynamic implementation rules

- Never encode curriculum order, supported locales, proficiency levels, mastery thresholds, feature availability, provider names, product branding, or scenario lists directly in UI components.
- Store product-wide values in typed configuration and validate external/configurable data at boundaries.
- Keep curriculum as versioned data: nodes, edges, prerequisites, mastery rules, localization, assessments, and remediation paths.
- All learner-facing copy must use translation keys or localized content records.
- Use CSS logical properties so left-to-right and right-to-left layouts share components.
- Use stable identifiers instead of display labels as database keys.
- Do not add abstraction without a current use case; configuration-driven does not mean speculative framework-building.

## Engineering standards

- TypeScript strict mode; avoid `any` and unsafe casts.
- Server Components by default; use client components only for interaction or browser APIs.
- Semantic HTML, keyboard access, visible focus, reduced-motion support, and WCAG 2.2 AA.
- Responsive behavior must work from 320px through wide desktop layouts.
- Domain code must not import presentation or provider implementations.
- Persist authoritative learner data on the server. Browser storage is limited to cache, offline queues, and device preferences.
- Treat audio as sensitive data. Recording is opt-in, retention is explicit, and logs must not contain raw audio or secrets.
- Pin exact package versions and container images. Run build, tests, accessibility checks, and dependency scans before release.

## Verification

- Every feature includes proportional unit, integration, or end-to-end coverage.
- Validate curriculum graphs for unreachable required nodes, invalid edges, missing prerequisites, missing localization, and unsafe version migrations.
- Validate voice changes against the Japanese evaluation corpus, including non-native speech.
- Keep the application usable when optional AI or voice providers are unavailable.


# Michi Japanese Implementation Plan

## Objective

Deliver the complete responsive Japanese-learning platform described in `.agents/goal.md`, `.agents/requirements.md`, and `.agents/architecture.md`.

## Definition of done

Done means every item in `.agents/acceptance_criteria.md` is supported by evidence from code, automated validation, the running application, or documented human review. A successful build alone is not completion.

## Execution strategy

Build vertical slices in this order so each phase leaves a usable application:

### Phase 1 — Foundation and first learner experience

- Replace the starter with the product design system and responsive application shell.
- Add configurable branding, navigation, locales, levels, and feature flags.
- Seed the canonical A0–C2 stage map and a small fully functional A0 lesson.
- Implement Today, Learn, Practice, Progress, and Profile surfaces using typed repositories.
- Establish tests, accessibility foundations, and error states.

### Phase 2 — Learning engine

- Implement the curriculum graph schema, validation, versioning, eligibility rules, and learner progression.
- Implement the lesson state machine, attempts, feedback, evidence, and remediation.
- Integrate FSRS scheduling and due-review selection.
- Expand seed content to representative lessons and scenarios across every proficiency stage.

### Phase 3 — Persistence and identity

- Add D1 persistence to the Sites deployment with repository adapters and generated migrations.
- Add identity-aware learner profiles using the supported hosting authentication path.
- Add idempotent progress writes, offline queues, conflict handling, and audit events.
- Add object-storage contracts for audio and media when the workflow needs uploads.

### Phase 4 — Conversation and assessment

- Add voice session contracts and a deterministic local simulator.
- Integrate LiveKit room/session creation and provider adapters.
- Add turn state, transcript, replay, slower audio, interruptions, and fallback behavior.
- Add practice rubrics, evidence capture, human review queue, and Japan Interaction Ready certification.

### Phase 5 — Curriculum studio

- Add author roles, draft editing, graph visualization, localization editing, validation, simulation, preview, publishing, rollback, and learner migration.
- Add coverage reports across levels, skills, scenarios, Can-dos, and locales.

### Phase 6 — Full content system

- Complete the canonical A0–C2 curriculum structure and content-production workflow.
- Add travel, daily-life, JLPT, business, academic, and media paths using shared concepts.
- Add Japanese linguistic data ingestion with license attribution and review controls.

### Phase 7 — Production hardening

- Complete offline/PWA behavior, privacy controls, retention, rate limits, observability, analytics, backup, recovery, dependency scanning, and model evaluation automation.
- Run responsive, accessibility, localization, load, failure, security, and browser validation.
- Validate all acceptance criteria and publish through Sites.

## Risk analysis

- **Unbounded curriculum scope:** preserve the complete graph while shipping content in validated vertical slices; do not call sparse placeholder content complete.
- **Incorrect Japanese instruction:** require native-language review status on publishable content and keep generated drafts clearly separated.
- **False confidence from AI scoring:** final interaction certification requires human evidence.
- **Voice quality changes:** model registry, benchmark corpus, champion/fallback routing, and rollback.
- **Dynamic configuration corruption:** schema validation, graph validation, immutable published versions, previews, and safe migrations.
- **Mobile performance:** server rendering, small client islands, route-level budgets, responsive testing, and limited decorative animation.
- **Audio privacy:** explicit consent, short default retention, deletion workflow, storage separation, and redacted telemetry.
- **Hosting lock-in:** repository and provider ports keep domain logic independent from D1, PostgreSQL, LiveKit Cloud, or individual inference providers.

## Validation commands

- `npm run build`
- `npm run lint`
- `npm test`
- Curriculum validation command added in Phase 2
- Browser and accessibility suites added with their respective phases

## Completion checklist

- [ ] Every acceptance criterion is passed and linked to evidence.
- [ ] No starter metadata, preview component, or unused starter dependency remains.
- [ ] All supported locales and breakpoints are validated.
- [ ] Production secrets and bindings are documented without committed secret values.
- [ ] Deployment, rollback, recovery, and content-publishing procedures are documented.


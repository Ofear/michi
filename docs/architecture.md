# Runtime architecture

Michi uses a modular monolith for the product core and separates workloads only when their execution profile requires it.

## Complete system map

```mermaid
flowchart TB
  subgraph Clients["Responsive clients"]
    Desktop["Desktop browser · 1024–1440+"]
    Tablet["Tablet browser · 768–1024"]
    Mobile["Mobile PWA · 320–767"]
    DeviceDB["Dexie / IndexedDB outbox"]
    SW["Serwist service worker"]
  end

  subgraph Edge["Cloudflare edge web application"]
    Worker["Security/header worker · CSP · correlation ID"]
    SSR["Vinext / Next.js SSR and route shell"]
    LearnerUI["React learner application"]
    Studio["Protected curriculum studio"]
    APIs["Typed JSON API routes · Zod boundaries"]
    Auth["Platform identity + product role grants"]
  end

  subgraph Core["Modular product services"]
    Profile["Profile and preferences"]
    Curriculum["Curriculum graph · versions · migration"]
    Lesson["Lesson orchestration and evidence"]
    Selector["Adaptive next-activity selector"]
    Review["FSRS review scheduler"]
    Assessment["Human-reviewed assessment"]
    Media["Audio consent · retention · deletion"]
    Registry["Model registry · evaluation · rollback"]
    Audit["Audit and OpenTelemetry"]
  end

  subgraph Data["Durable data"]
    D1["Cloudflare D1 · Drizzle ORM"]
    R2["Cloudflare R2 media objects"]
    Migrations["Immutable SQL migrations"]
  end

  subgraph Realtime["Separately scalable realtime plane"]
    LiveKit["LiveKit WebRTC / TURN rooms"]
    Agent["Voice agent runtime"]
    Adapters["VAD · turn detection · STT · tutor · TTS · pronunciation"]
  end

  subgraph Jobs["Background worker boundary"]
    Queue["Idempotent jobs"]
    Tasks["Retention · imports · reports · graph/model evaluation"]
  end

  Desktop --> Worker
  Tablet --> Worker
  Mobile --> Worker
  Mobile <--> DeviceDB
  Mobile <--> SW
  Worker --> SSR
  SSR --> LearnerUI
  SSR --> Studio
  LearnerUI --> APIs
  Studio --> APIs
  APIs --> Auth
  APIs --> Profile
  APIs --> Curriculum
  APIs --> Lesson
  APIs --> Selector
  APIs --> Review
  APIs --> Assessment
  APIs --> Media
  APIs --> Registry
  APIs --> Audit
  Profile --> D1
  Curriculum --> D1
  Lesson --> D1
  Review --> D1
  Assessment --> D1
  Media --> D1
  Media --> R2
  Registry --> D1
  Audit --> D1
  Migrations --> D1
  APIs --> Queue
  Queue --> Tasks
  Mobile <--> LiveKit
  Desktop <--> LiveKit
  Tablet <--> LiveKit
  LiveKit <--> Agent
  Agent --> Adapters
  Agent --> Registry
  Agent --> Audit
```

The web platform stays a modular monolith: profile, curriculum, lessons, selection, reviews, assessment, media metadata, authorization, and audit share one versioned deployable. Realtime media and asynchronous jobs scale separately because their latency and resource profiles are materially different.

## Deployable units

1. **Cloudflare web application** — server-rendered route shells, learner client islands, APIs, localization, authoring, identity, D1, R2, and PWA assets.
2. **Background worker boundary (partially deployed)** — scheduled audio-retention deletion is active in the web Worker; review generation, imports, graph simulation, notification, reporting, and model evaluation jobs remain planned. Jobs consume idempotent records and never mutate published curriculum content.
3. **LiveKit deployment (interfaces implemented; service configuration pending)** — rooms, TURN, WebRTC media, browser SDK connectivity, and the token boundary.
4. **Voice agent deployment (not deployed)** — VAD, turn detection, STT, tutor policy, TTS, pronunciation, transcript events, and provider telemetry through replaceable adapters.

## Request flow

```text
Browser/PWA
  ├─ server-rendered web routes
  ├─ /api/learner ── server-authoritative plan, mastery, reviews, and next activity
  ├─ protected JSON APIs ── identity headers ── authorization grants
  ├─ Dexie outbox ── idempotency key ── learner_events in D1
  ├─ consented audio ── R2 object + D1 retention metadata
  └─ LiveKit WebRTC ── voice agent ── model registry adapters

D1
  ├─ learner profile pinned to curriculum version
  ├─ append-only evidence and review cards
  ├─ immutable published curriculum versions
  ├─ assessment evidence and human decisions
  ├─ model registry and rollback metadata
  └─ authorization and audit events
```

## Frontend boundaries

- Product navigation, locales, thresholds, privacy limits, and storage keys come from validated configuration.
- Curriculum, practice, Japanese presentation, assessment, and messages come from typed content repositories.
- Authenticated learner state is read during SSR with its validated pinned curriculum graph so returning learners do not see anonymous/demo progress, canonical-version substitutions, or an onboarding flash.
- Japanese text can render kana, furigana, kanji, or romaji without duplicating a lesson.
- Logical CSS properties support LTR and RTL from the same layout.
- LiveKit, FSRS, Dexie, and model clients are dynamically imported so the first learner screen does not download optional capability code.
- The same semantic markup serves desktop and mobile. CSS tokens, grid/flex layouts, logical properties, container-safe sizing, and breakpoints adapt presentation without maintaining separate applications.
- Interface locale, explanation locale, and Japanese display mode are independent persisted preferences. English is the reviewed fallback while Japanese, Hebrew, and Arabic catalogs can be completed without changing components.

## Backend and service ownership

| Boundary | Owns | Does not own |
|---|---|---|
| Route/worker | TLS-edge headers, CSP, HSTS, correlation, SSR, request routing | Learning policy |
| Identity/authorization | Platform identity, server-side author/publisher/assessor grants | Client UI visibility |
| Curriculum | Immutable graph-plus-lesson packages, paths, validation, publish/retire, bounded audited migration | Learner event mutation |
| Learning | Append-only attempts, derived mastery, next-activity choice, persisted FSRS cards, SSR learner snapshot | Final human certification |
| Assessment | Evidence completeness, review queue, assessor decision | Autonomous certificate awards |
| Media | Consent version, type/size limits, R2 ownership, retention, derived deletion | Provider credentials in browsers |
| Voice | LiveKit session, provider adapters, transcripts, fallbacks, stage telemetry | Curriculum truth or authorization grants |
| Device/PWA | Eligible asset cache, pending event outbox, idempotent reconnect | Server authorization |

## Scaling and deployment

- Scale the stateless edge web application horizontally; D1 and R2 bindings remain runtime configuration.
- Scale LiveKit rooms and voice-agent workers independently from page traffic.
- Run retention, import, evaluation, and reporting work through idempotent jobs rather than request threads.
- Promote one immutable artifact through environments. Apply schema migrations once, publish curriculum separately, and move pinned learners only through audited bounded batches.
- Missing LiveKit/provider configuration returns deterministic conversation; missing device storage never blocks the core lesson.

## Current implementation boundary

The Cloudflare web application, D1/R2 bindings, PWA, complete planned A0–C2 draft lessons/scenarios/assessments, stage-bound learner assessment evidence, assessor queue/rubric workspace, schema-backed Studio graph and localized lesson-body editing, persisted/reopenable graph-plus-lesson packages, pinned-version learner lesson loading/event validation, protected APIs, scheduled audio retention, isolated restore/rollback evidence, and the LiveKit session boundary are implemented. Release validation reports zero missing runnable coverage and blocks all 379 unreviewed items. Non-retention background jobs, the deployed voice agent, qualified content review, hosted assessor validation, structured scenario/assessment Studio controls, and production Core Web Vitals remain active.

## Data invariants

- Published curriculum packages are immutable; learners load graph and lesson records by their pinned version until an explicit validated migration.
- Offline and provider retries reuse idempotency keys.
- Client state is never an authorization source.
- Audio objects and every derived key share deletion and retention metadata.
- Automated evaluation can create feedback evidence but cannot award Japan Interaction Ready.

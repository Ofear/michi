# Research and product brief

## What LexiTeach publicly presents

The public LexiTeach site describes an AI English tutor for children aged 5–13. Its visible product pattern combines personalized lessons, explanations in the learner’s language, a customizable tutor avatar, a structured curriculum, unlimited practice, conversation, realtime feedback, pronunciation coaching, and activity formats such as sentence building, flashcards, fill-in-the-blank, multiple choice, songs, scribble, and word matching. It also presents level selection during signup and 24/7 availability. This is an observation of the public product surface, not a claim about its private implementation. Source: [LexiTeach public site](https://lexiteach.com/).

## What to retain—and what to change

Retain the useful system ideas: immediate onboarding, native-language explanations, a clear daily action, adaptive help, varied practice, visible progress, conversation, and always-available practice. Change the learning contract for an adult Japanese audience:

- Use a calm, respectful design rather than a child/avatar-centered experience.
- Organize the course around practical Japanese Can-do outcomes and real situations in Japan.
- Keep grammar, vocabulary, kanji, pronunciation, pragmatics, and register as supporting evidence, not isolated game scores.
- Make JLPT preparation an optional path overlay rather than a substitute for spoken interaction.
- Require human review of unrehearsed spoken evidence before awarding Japan Interaction Ready.
- Preserve deterministic lessons, review, and text conversation when realtime AI is unavailable.

The Japan Foundation distinguishes practical, situation-specific JF Can-dos from more abstract CEFR descriptors and provides them as a framework for Japanese teaching and assessment. That is why Michi’s A0–C2 graph is outcome-led rather than textbook-chapter-led. Sources: [JF Standard overview](https://www.jfstandard.jpf.go.jp/summaryen/ja/render.do), [JF Standard reference](https://www.jfstandard.jpf.go.jp/pdf/web_whole_en.pdf).

## July 2026 architecture decisions

- **Realtime voice:** LiveKit is the transport and agent boundary because its Apache-licensed ecosystem supports open-source/self-hosted deployment, WebRTC clients, turn detection, interruptions, transcripts, and replaceable STT/LLM/TTS providers. Sources: [LiveKit Agents overview](https://docs.livekit.io/agents/), [pipeline nodes and hooks](https://docs.livekit.io/agents/logic/nodes/).
- **Review scheduling:** `ts-fsrs` provides the established TypeScript FSRS scheduler instead of a custom forgetting-curve implementation. Source: [open-spaced-repetition/ts-fsrs](https://github.com/open-spaced-repetition/ts-fsrs).
- **Offline learner evidence:** Dexie wraps the browser’s IndexedDB and owns the durable device outbox; no custom browser database layer is needed. Source: [Dexie documentation](https://dexie.org/docs).
- **Localization:** i18next supplies BCP 47 language resolution and explicit fallback behavior. Interface and explanation locale are stored separately. Sources: [i18next fallback](https://www.i18next.com/principles/fallback), [i18next API and direction](https://www.i18next.com/overview/api).
- **PWA:** Serwist owns precaching and service-worker routing; application APIs remain network-only while eligible application/content assets are cached. Source: [Serwist package and documentation](https://www.npmjs.com/package/%40serwist/next).

## Product boundary

Michi is one responsive installable web application for desktop, tablet, and mobile. Native iOS/Android binaries, payments, copyrighted textbook republication, and automatic final certification are intentionally outside this release.

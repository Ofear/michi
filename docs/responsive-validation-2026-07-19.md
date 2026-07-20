# Responsive browser validation — 2026-07-19

## Scope

Local Cloudflare/Vinext application tested through the in-app browser after production builds. Flows covered onboarding, Today, A1/A2/B1/B2/C1/C2 lessons, A1/A2/B1/B2/C1/C2 deterministic conversations, stage-bound A1/A2/B1/B2/C1/C2 assessment states, Profile, Hebrew RTL, and the protected curriculum-author Studio.

## Viewport measurements

| Requested viewport | Horizontal page overflow | Clipped required actions | Visible actions below 24px |
|---:|:---:|:---:|:---:|
| 320 × 800 | No | 0 | 0 |
| 375 × 812 | No | 0 | 0 |
| 768 × 1024 | No | 0 | 0 |
| 1024 × 768 | No | 0 | 0 |
| 1440 × 900 | No | 0 | 0 |

The 320px onboarding dialog and lesson dialog remained within the viewport. The A1 conversation card had no overflow or clipped controls. Hebrew set `lang="he"` and `dir="rtl"` at 320px without horizontal overflow.

The protected Studio was separately measured at all five widths with a temporary local author grant. It had zero page overflow, zero clipped controls, zero invalid action targets, and clean browser logs. Advanced JSON, Node editor, Edge editor, Coverage, and Path simulator remained usable at 320px. Typed edge creation and path add/reorder/remove were then exercised in a second 320px protected session with the same clean measurements. The current structured Lesson editor was measured again at 320, 375, 768, 1024, and 1440 with zero overflow, clipping, or invalid hit targets at every width. At 320px, title editing, step creation/type change, persisted clone, and saved-package reload retained the edited six-step lesson with clean logs. Native 16px radio glyphs sit inside labeled minimum-height targets. Temporary curriculum records, grants, and header-injection proxies were removed after each audit.

## Defects found and corrected

- A1 lesson header incorrectly displayed “Foundation · A0”; it now uses lesson stage and duration.
- Furigana mode wrapped kana-only strings in malformed ruby markup; identical kana/kanji strings now render plainly.
- A1 practice reused A0 scenario and review content; stage-aware selectors and A1 records were added.
- A1 retrieval displayed A0-specific feedback; lesson-step feedback is now content-specific.
- Progress previously substituted the B1 certification task list for an A1 learner; it now selects the assessment referenced by the active stage and shows the honest draft/review gate.
- Japanese examples now expose normal and slow audio controls in the lesson dialog.
- Preference selects lacked accessible names; interface, explanation, and display selects now have localized labels.
- Deterministic conversation said “Hold to answer” but advanced on click; controls now say “Next turn”/“Restart scenario.”
- Reduced-motion detection changed SSR/client Motion styles; initial render is now deterministic and a clean reload produced no browser errors.
- A2 content was unreachable from self-placement because onboarding ended at A1; an A2 configuration option now exposes the authored stage.
- Editing an existing plan initialized goal, placement, and pace from first-option defaults; the dialog now seeds all editable state from the authoritative current plan, and a Travel+A2 browser round trip preserves it.
- B1 offline starter selection depended on lesson import order and opened the first registered module before the server refresh; starter lookup now targets the stage foundation node explicitly, and browser QA confirms “Sustain a connected turn.”
- B2 browser QA confirms configuration-driven placement, the “Calibrate a detailed position” foundation, the conditional pilot-decision scenario, and all four draft assessment tasks behind the editorial gate. At 320px in Hebrew RTL, measured document and body widths matched the viewport with mobile navigation and no horizontal overflow.
- C1 browser QA confirms the localized expert-placement option, “Control inference in consequential talk” foundation, contested program-recommendation scenario, and four professional-range tasks behind the editorial gate.
- C2 browser QA confirms the “I can mediate specialist discourse” placement option, “Make precision consequential” foundation, public-risk mediation scenario, and all four expert-flexibility tasks behind the editorial gate. At 320px in Hebrew RTL, `innerWidth` was 320px and document/body client and scroll widths were all 305px, with mobile navigation and no horizontal overflow.
- Studio mode tabs relied on horizontal scrolling at 320px and 375px; the tab list now wraps so every authoring mode is visibly discoverable without page or nested horizontal scrolling.

## Remaining gates

- Production mobile/desktop Core Web Vitals profiles.
- Real screen reader, contrast, and full keyboard certification.
- Deployed LiveKit microphone, transcript, first-audio, and interruption behavior.

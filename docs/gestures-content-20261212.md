# English gestures and body-language pack — 2026-12-12

## Scope

**Жесты, мимика и взгляд** adds one B1 campaign chapter, one module and two six-word fillwords linked to textbook chapter 23.

- 12 new meanings / spellings: nod, shrug, wink, blink, frown, grin, gaze, glance, stare, squint, gesture, wave.
- Six expressions: make eye contact, at a glance, stare at, shrug off, see eye to eye, keep a straight face.
- Original Russian explanation, reference table, six-turn bilingual dialogue, six gap questions and four situation/order questions. Covers nod/shrug/grin spelling, glance versus gaze/stare, wink versus blink, object preposition at, gesture countability, wave as a verb, separability of shrug off, literal eye contact versus idiomatic agreement, and keeping a straight face versus physical posture.
- The lesson distinguishes observed behaviour from inferred intentions; the dialogue explicitly checks the reason for a frown. No universal cultural meaning or reliability as a sign of honesty is assigned to eye contact or any gesture.
- Existing catch someone's eye is reused, not duplicated. B1/B2 guides link the reference. This is optional extension material, not a mandatory CEFR inventory.
- No UI, dependency, Buryat/Czech data/progress or recorded-audio changes. Type-only topic import keeps the lesson out of the near-full entry bundle.

## Compatibility

Stable new practice ID: `en-23-gestures-body-language-expressions`. Twenty core vocabulary lessons, 28 textbook chapters, all previous content and progress IDs stay intact. The dialogue is searchable/resumable self-directed practice without pronunciation scoring or chapter-completion credit.

Resulting bundled content: 79 campaign chapters, 267 games, 1,572 seed meanings, 414 expressions across 69 topics, 270 reading sections, 84 reference tables and 1,162 scored questions.

## Editorial references

Checked the following 17 Cambridge public HTML definition pages on 2026-12-12. The stare entry supports stare at. Explanations, translations, dialogue and exercises are original. No claim is made that every item is required at B1.

- [nod](https://dictionary.cambridge.org/dictionary/english/nod)
- [shrug](https://dictionary.cambridge.org/dictionary/english/shrug)
- [wink](https://dictionary.cambridge.org/dictionary/english/wink)
- [blink](https://dictionary.cambridge.org/dictionary/english/blink)
- [gaze](https://dictionary.cambridge.org/dictionary/english/gaze)
- [glance](https://dictionary.cambridge.org/dictionary/english/glance)
- [stare](https://dictionary.cambridge.org/dictionary/english/stare)
- [squint](https://dictionary.cambridge.org/dictionary/english/squint)
- [frown](https://dictionary.cambridge.org/dictionary/english/frown)
- [grin](https://dictionary.cambridge.org/dictionary/english/grin)
- [gesture](https://dictionary.cambridge.org/dictionary/english/gesture)
- [wave](https://dictionary.cambridge.org/dictionary/english/wave)
- [eye-contact](https://dictionary.cambridge.org/dictionary/english/eye-contact)
- [at-a-glance](https://dictionary.cambridge.org/dictionary/english/at-a-glance)
- [shrug-off](https://dictionary.cambridge.org/dictionary/english/shrug-off)
- [see-eye-to-eye](https://dictionary.cambridge.org/dictionary/english/see-eye-to-eye)
- [keep-a-straight-face](https://dictionary.cambridge.org/dictionary/english/keep-a-straight-face)

## Catalog and release boundary

Frontend `src/data/englishGesturesExpansion.json` and API `assets/fillwords/en-ru.gestures-20261212.json` are byte-identical. The seed extends fresh installs additively; it does not overwrite existing authoritative server catalogs.

For an existing installation, obtain a fresh revisioned draft, merge additively, review, then use the normal save/publish flow when authorized:

~~~sh
node scripts/fillword-catalog.mjs merge current-draft.json assets/fillwords/en-ru.gestures-20261212.json gestures-draft.json
node scripts/fillword-catalog.mjs check gestures-draft.json
~~~

Work is confined to feature branches. No master merge, site deployment, live-catalog publication, production database writes or browser QA.

## Verification

- Baseline audit preserved all 1,560 previous meanings, 78 previous chapters and the prior expression source unchanged. All twelve new spellings were absent from the previous seed and appear in the decoded lesson text. Client/server packs are byte-identical; compact catalog: 270,762 UTF-8 bytes (850,000-byte limit).
- All 74 frontend checks across seven suites passed, including all 138 expansion boards, all accepted expression answers, dictionary/course separation, searchable reader navigation, independently saved practice and resumable dialogues. Used a 30-second CLI test timeout for the established reader test; no defaults changed.
- Targeted ESLint and diff whitespace checks passed.
- API build, isolated Mongo catalog integration (HTTP, authorization, seed, concurrency, publication/restoration) and all three existing merge tests passed. The pre-existing duplicate expiresAt index warning remains.
- Real offline CLI merge preserved revisions 92/93, version/dirty metadata and an independent editor title edit, reproduced the additive seed, passed publication validation and was byte-idempotent on reimport. No server calls or production writes.
- TypeScript and sequential web/Android web-asset builds passed. Bundle checks passed: main JS 399.12 KiB (web) / 395.51 KiB (Android), below the unchanged 400 KiB limit; main CSS 120.01 KiB, below 160 KiB. No APK, device or browser tests were run.

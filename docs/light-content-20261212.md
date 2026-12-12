# English light and visibility pack — 2026-12-12

## Scope

**Свет, тень и видимость** adds one B1 campaign chapter, one module and two six-word fillwords linked to textbook chapter 23 (phrasal verbs).

- 12 new meanings / spellings: glare, glow, gleam, beam, reflection, brightness, dim, dazzling, transparent, opaque, flicker, sparkle.
- Six expressions: light up, keep someone in the dark, come to light, see the light, a ray of hope, in broad daylight.
- Original Russian explanation, reference table, six-turn bilingual dialogue, six gap questions and four situation/order questions. Covers shadow/shade/reflection, glare/glow/gleam, light versus colour transmission, countability, dimmer, irregular forms, separability and literal/figurative meanings.
- Existing shadow, shade, sunlight and shed light on reused without duplicate cards. B1/B2 guides link the reference. Optional enrichment, not a mandatory CEFR inventory.
- No UI, dependency, Buryat/Czech data/progress or recorded-audio changes. Type-only topic import keeps the lesson out of the near-full entry bundle.

## Compatibility

Stable new practice ID: `en-23-light-visibility-expressions`. Twenty core vocabulary lessons, 28 textbook chapters, all previous content and progress IDs stay intact. The dialogue is searchable/resumable self-directed practice without pronunciation scoring or chapter-completion credit.

Resulting bundled content: 81 campaign chapters, 271 games, 1,596 seed meanings, 426 expressions across 71 topics, 274 reading sections, 86 reference tables and 1,182 scored questions.

## Editorial references

Checked public Cambridge definition pages on 2026-12-12. Explanations, translations, dialogue and exercises are original. No claim is made that every item is required at B1.

- [glare](https://dictionary.cambridge.org/dictionary/english/glare), [glow](https://dictionary.cambridge.org/dictionary/english/glow), [gleam](https://dictionary.cambridge.org/dictionary/english/gleam)
- [beam](https://dictionary.cambridge.org/dictionary/english/beam), [reflection](https://dictionary.cambridge.org/dictionary/english/reflection), [brightness](https://dictionary.cambridge.org/dictionary/english/brightness)
- [dim](https://dictionary.cambridge.org/dictionary/english/dim), [dazzling](https://dictionary.cambridge.org/dictionary/english/dazzling), [transparent](https://dictionary.cambridge.org/dictionary/english/transparent)
- [opaque](https://dictionary.cambridge.org/dictionary/english/opaque), [flicker](https://dictionary.cambridge.org/dictionary/english/flicker), [sparkle](https://dictionary.cambridge.org/dictionary/english/sparkle)
- [light up](https://dictionary.cambridge.org/dictionary/english/light-up), [in the dark](https://dictionary.cambridge.org/dictionary/english/in-the-dark)
- [come to light](https://dictionary.cambridge.org/dictionary/english/come-to-light), [see the light](https://dictionary.cambridge.org/dictionary/english/see-the-light)
- [ray](https://dictionary.cambridge.org/dictionary/english/ray), [in broad daylight](https://dictionary.cambridge.org/dictionary/english/in-broad-daylight)

## Catalog and release boundary

Frontend `src/data/englishLightExpansion.json` and API `assets/fillwords/en-ru.light-20261212.json` are byte-identical. The seed extends fresh installs additively; it does not overwrite existing authoritative server catalogs.

For an existing installation, obtain a fresh revisioned draft, merge additively, review, then use the normal save/publish flow when authorized:

~~~sh
node scripts/fillword-catalog.mjs merge current-draft.json assets/fillwords/en-ru.light-20261212.json light-draft.json
node scripts/fillword-catalog.mjs check light-draft.json
~~~

Work is confined to feature branches. No master merge, site deployment, live-catalog publication, production database writes or browser QA.

## Verification

- Baseline audit preserved all 1,584 previous meanings, 80 previous chapters and the prior expression source unchanged. All twelve new spellings were absent from the previous seed and appear in the decoded lesson text. Client/server packs are byte-identical; compact catalog: 275,399 UTF-8 bytes (850,000-byte limit).
- All 76 frontend checks across seven suites passed, including all 142 expansion boards, all accepted expression answers, dictionary/course separation, searchable reader navigation, independently saved practice and resumable dialogues. Used a 30-second CLI test timeout for the established reader test; no defaults changed.
- Targeted ESLint and diff whitespace checks passed.
- API build, isolated Mongo catalog integration (HTTP, authorization, seed, concurrency, publication/restoration) and all three existing merge tests passed. The pre-existing duplicate expiresAt index warning remains.
- Real offline CLI merge preserved revisions 96/97, version/dirty metadata and an independent editor title edit, reproduced the additive seed, passed publication validation and was byte-idempotent on reimport. No server calls or production writes.
- TypeScript and sequential web/Android web-asset builds passed. Bundle checks passed: main JS 399.12 KiB (web) / 395.51 KiB (Android), below the unchanged 400 KiB limit; main CSS 120.01 KiB, below 160 KiB. No APK, device or browser tests were run.

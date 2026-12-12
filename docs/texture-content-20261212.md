# English surfaces and textures pack — 2026-12-12

## Scope

**Поверхности и текстуры** adds one B1 campaign chapter, one module and two six-word fillwords linked to textbook chapter 10 (adjectives and comparisons).

- 12 new meanings / spellings: texture, rough, smooth, sticky, bumpy, gritty, silky, coarse, stiff, brittle, fluffy, velvety.
- Six expressions: to the touch, as smooth as silk, smooth over, go through a rough patch, have a soft spot for, take the rough with the smooth.
- Original Russian explanation, reference table, six-turn bilingual dialogue, six gap questions and four situation/order questions. Covers feel + adjective, comparisons, texture versus composition, stiffness versus brittleness, coarse/course, separability, literal descriptions and figurative meanings.
- Existing slippery and flexible reused without duplicate cards. B1/B2 guides link the reference. Optional enrichment, not a mandatory CEFR inventory.
- No UI, dependency, Buryat/Czech data/progress or recorded-audio changes. Type-only topic import keeps the lesson out of the near-full entry bundle.

## Compatibility

Stable new practice ID: `en-10-texture-surfaces-expressions`. Twenty core vocabulary lessons, 28 textbook chapters, all previous content and progress IDs stay intact. The dialogue is searchable/resumable self-directed practice without pronunciation scoring or chapter-completion credit.

Resulting bundled content: 80 campaign chapters, 269 games, 1,584 seed meanings, 420 expressions across 70 topics, 272 reading sections, 85 reference tables and 1,172 scored questions.

## Editorial references

Checked public Cambridge definition pages on 2026-12-12. Explanations, translations, dialogue and exercises are original. No claim is made that every item is required at B1.

- [texture](https://dictionary.cambridge.org/dictionary/english/texture), [rough](https://dictionary.cambridge.org/dictionary/english/rough), [smooth](https://dictionary.cambridge.org/dictionary/english/smooth)
- [sticky](https://dictionary.cambridge.org/dictionary/english/sticky), [bumpy](https://dictionary.cambridge.org/dictionary/english/bumpy), [gritty](https://dictionary.cambridge.org/dictionary/english/gritty)
- [silky](https://dictionary.cambridge.org/dictionary/english/silky), [coarse](https://dictionary.cambridge.org/dictionary/english/coarse), [stiff](https://dictionary.cambridge.org/dictionary/english/stiff)
- [brittle](https://dictionary.cambridge.org/dictionary/english/brittle), [fluffy](https://dictionary.cambridge.org/dictionary/english/fluffy), [velvety](https://dictionary.cambridge.org/dictionary/english/velvety)
- [touch](https://dictionary.cambridge.org/dictionary/english/touch), [silk](https://dictionary.cambridge.org/dictionary/english/silk)
- [smooth over](https://dictionary.cambridge.org/dictionary/english/smooth-over), [rough patch](https://dictionary.cambridge.org/dictionary/english/rough-patch)
- [have a soft spot for](https://dictionary.cambridge.org/dictionary/english/have-a-soft-spot-for-someone), [take the rough with the smooth](https://dictionary.cambridge.org/dictionary/english/take-the-rough-with-the-smooth)

## Catalog and release boundary

Frontend `src/data/englishTextureExpansion.json` and API `assets/fillwords/en-ru.texture-20261212.json` are byte-identical. The seed extends fresh installs additively; it does not overwrite existing authoritative server catalogs.

For an existing installation, obtain a fresh revisioned draft, merge additively, review, then use the normal save/publish flow when authorized:

~~~sh
node scripts/fillword-catalog.mjs merge current-draft.json assets/fillwords/en-ru.texture-20261212.json texture-draft.json
node scripts/fillword-catalog.mjs check texture-draft.json
~~~

Work is confined to feature branches. No master merge, site deployment, live-catalog publication, production database writes or browser QA.

## Verification

- Baseline audit preserved all 1,572 previous meanings, 79 previous chapters and the prior expression source unchanged. All twelve new spellings were absent from the previous seed and appear in the decoded lesson text. Client/server packs are byte-identical; compact catalog: 273,110 UTF-8 bytes (850,000-byte limit).
- All 75 frontend checks across seven suites passed, including all 140 expansion boards, all accepted expression answers, dictionary/course separation, searchable reader navigation, independently saved practice and resumable dialogues. Used a 30-second CLI test timeout for the established reader test; no defaults changed.
- Targeted ESLint and diff whitespace checks passed.
- API build, isolated Mongo catalog integration (HTTP, authorization, seed, concurrency, publication/restoration) and all three existing merge tests passed. The pre-existing duplicate expiresAt index warning remains.
- Real offline CLI merge preserved revisions 94/95, version/dirty metadata and an independent editor title edit, reproduced the additive seed, passed publication validation and was byte-idempotent on reimport. No server calls or production writes.
- TypeScript and sequential web/Android web-asset builds passed. Bundle checks passed: main JS 399.12 KiB (web) / 395.51 KiB (Android), below the unchanged 400 KiB limit; main CSS 120.01 KiB, below 160 KiB. No APK, device or browser tests were run.

# English mathematics and geometry pack — 2026-12-12

## Scope

- **Математика и геометрия** adds one B1 campaign chapter, one module and two six-word fillwords linked to textbook chapter 24, where the full lesson lives.
- 12 new meanings / spellings: triangle, square, circle, rectangle, radius, diameter; fraction, numerator, denominator, quotient, equation, decimal.
- Six expressions: add up, round up, round down, a fraction of, back to square one, put two and two together. Original Russian explanations, a reference section, six-turn bilingual dialogue, six gap questions and four situation/order questions.
- Covers maths/math and singular agreement, the square as a special rectangle, circle versus circumference, radius/diameter and plurals, numerator/denominator and nonzero denominator, reading common fractions and decimal points, quotient versus fraction parts, equations versus expressions, directed versus nearest rounding, separable pronoun placement and idiomatic inference versus literal arithmetic. The shopping dialogue specifies material sold in whole metres, so rounding up has an explicit purpose.
- B1/B2 guides link the reference. Specialist vocabulary and idioms are optional extension material, not a mandatory CEFR inventory. No UI, dependencies, Buryat/Czech data/progress or recorded-audio changes.

## Compatibility

Stable new practice ID: `en-24-maths-geometry-expressions`. Twenty core vocabulary lessons, 28 textbook chapters, previous content and progress IDs remain intact. Dialogue reading stays searchable/resumable self-directed practice and does not award scores or chapter completion. The new source module imports its model type only; content stays outside the nearly-full main entry bundle.

Resulting bundled content: 76 campaign chapters, 261 games, 1,536 single-word seed meanings, 396 expressions across 66 topics, 264 reading sections, 81 reference tables and 1,132 scored questions.

## Editorial references

Checked Cambridge public HTML definition blocks on 2026-12-12 (17 pages). Explanations, translations, dialogue and exercises are original.

- [triangle](https://dictionary.cambridge.org/dictionary/english/triangle), [square](https://dictionary.cambridge.org/dictionary/english/square), [circle](https://dictionary.cambridge.org/dictionary/english/circle), [rectangle](https://dictionary.cambridge.org/dictionary/english/rectangle), [radius](https://dictionary.cambridge.org/dictionary/english/radius), [diameter](https://dictionary.cambridge.org/dictionary/english/diameter).
- [fraction](https://dictionary.cambridge.org/dictionary/english/fraction) (mathematical and small-part meanings), [numerator](https://dictionary.cambridge.org/dictionary/english/numerator), [denominator](https://dictionary.cambridge.org/dictionary/english/denominator), [quotient](https://dictionary.cambridge.org/dictionary/english/quotient), [equation](https://dictionary.cambridge.org/dictionary/english/equation), [decimal](https://dictionary.cambridge.org/dictionary/english/decimal).
- [add up](https://dictionary.cambridge.org/dictionary/english/add-up), [round up](https://dictionary.cambridge.org/dictionary/english/round-up), [round down](https://dictionary.cambridge.org/dictionary/english/round-down), [back to square one](https://dictionary.cambridge.org/dictionary/english/back-to-square-one), [put two and two together](https://dictionary.cambridge.org/dictionary/english/put-two-and-two-together).

## Catalog and release boundary

Frontend `src/data/englishMathsExpansion.json` and API `assets/fillwords/en-ru.maths-20261212.json` are byte-identical. The seed extends fresh installs additively; it does not overwrite existing authoritative server catalogs.

For an existing installation, obtain a fresh revisioned draft, merge additively, review, then use the normal save/publish flow when authorized:

~~~sh
node scripts/fillword-catalog.mjs merge current-draft.json assets/fillwords/en-ru.maths-20261212.json maths-draft.json
node scripts/fillword-catalog.mjs check maths-draft.json
~~~

Work is confined to feature branches. No master merge, site deployment, live-catalog publication, production database writes or browser QA.

## Verification

- Baseline audit preserved all 1,524 old meanings and all 75 old campaign chapters unchanged. All twelve new spellings were absent from the previous seed and occur in the linked lesson. Client/server packs are byte-identical; compact catalog is 263,918 UTF-8 bytes (850,000-byte limit).
- All 71 frontend checks across seven selected suites passed, including all 132 expansion boards, all accepted expression answers, dictionary deduplication/course separation, searchable reader navigation, independently saved practice results, inline rule review and resumable dialogues. The run used a 30-second CLI test timeout for the existing reader test; no project defaults changed.
- Real offline CLI merge preserved revisions 86/87, version/dirty metadata and an independent editor title edit, reproduced the additive seed, passed publication validation and was byte-idempotent on reimport. No server requests or production writes.
- Targeted ESLint and diff whitespace checks passed.
- API build, isolated Mongo catalog integration (HTTP, authorization, seed, concurrency, publication/restoration) and all three existing merge tests passed. The pre-existing duplicate expiresAt index warning remains.
- TypeScript and sequential web/Android web-asset builds passed. Bundle checks passed: main JS 399.12 KiB (web) / 395.51 KiB (Android), below the unchanged 400 KiB limit; main CSS 120.01 KiB, below 160 KiB. No APK, device or browser tests were run.

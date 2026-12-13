# English heat and fire pack — 2026-12-13

## Scope

**Тепло и огонь** adds a B1 campaign chapter, a module linked to textbook chapter 23, and two six-word fillwords.

- 12 new meanings/spellings: flame, spark, ember, ash, soot, smoke, heat, warmth, thermal, radiator, thermostat, fireplace. Existing insulation, warm up and cool down are retained without duplicate cards.
- Six expressions: put out, play with fire, add fuel to the fire, burn your bridges, in the heat of the moment, out of the frying pan into the fire.
- Original Russian lesson and reference, six-turn bilingual dialogue, six gap questions and four applied questions. Covers countability, embers versus ash/soot/smoke, warmth versus heat, heat versus temperature, thermal clothing, radiator senses, thermostat versus thermometer, separability, irregular verbs and possessives.
- Distinguishes literal and figurative fire, an action (put it out) from a result (the fire went out), risk from an actual worsening of circumstances, leaving a role from destroying the way back, and explaining an impulsive response from apologising. Includes burned/burnt, burn your boats and add fuel to the flames variants.
- Applied questions check dialogue comprehension, the wish to preserve working relationships, moving to a worse job schedule, and pronoun placement. B1/B2 guides link the reference.
- Optional enrichment, not a mandatory CEFR inventory. No UI, dependency, Buryat/Czech data/progress or recorded-audio changes. A type-only topic import keeps the lesson out of the near-full entry bundle.

## Compatibility

Stable new practice ID: `en-23-heat-fire-expressions`. Twenty core vocabulary lessons, 28 textbook chapters, earlier material and progress IDs stay intact. The dialogue is searchable/resumable self-directed practice without pronunciation scoring or chapter-completion credit.

Resulting bundled content: 98 campaign chapters, 305 games, 1,800 seed meanings, 528 expressions across 88 topics, 308 reading sections, 103 reference tables and 1,352 scored questions.

## Editorial references

Checked relevant Cambridge public HTML definitions on 2026-12-13. Explanations, translations, dialogue and exercises are original. Canonical redirect targets are listed below.

- [flame](https://dictionary.cambridge.org/dictionary/english/flame)
- [spark](https://dictionary.cambridge.org/dictionary/english/spark)
- [ember](https://dictionary.cambridge.org/dictionary/english/ember)
- [ash](https://dictionary.cambridge.org/dictionary/english/ash)
- [soot](https://dictionary.cambridge.org/dictionary/english/soot)
- [smoke](https://dictionary.cambridge.org/dictionary/english/smoke)
- [heat](https://dictionary.cambridge.org/dictionary/english/heat)
- [warmth](https://dictionary.cambridge.org/dictionary/english/warmth)
- [thermal](https://dictionary.cambridge.org/dictionary/english/thermal)
- [radiator](https://dictionary.cambridge.org/dictionary/english/radiator)
- [thermostat](https://dictionary.cambridge.org/dictionary/english/thermostat)
- [fireplace](https://dictionary.cambridge.org/dictionary/english/fireplace)
- [put-out](https://dictionary.cambridge.org/dictionary/english/put-out)
- [play-with-fire](https://dictionary.cambridge.org/dictionary/english/play-with-fire)
- [add-fuel-to-the-fire](https://dictionary.cambridge.org/dictionary/english/add-fuel-to-the-fire)
- [burn-your-bridges](https://dictionary.cambridge.org/dictionary/english/burn-boats-bridges?q=burn-your-bridges)
- [in-the-heat-of-the-moment](https://dictionary.cambridge.org/dictionary/english/in-the-heat-of-the-moment)
- [out-of-the-frying-pan-into-the-fire](https://dictionary.cambridge.org/dictionary/english/out-of-the-frying-pan-into-the-fire)

## Catalog and release boundary

Frontend `src/data/englishFireExpansion.json` and API `assets/fillwords/en-ru.fire-20261213.json` are byte-identical. The seed extends fresh installs additively; it does not overwrite existing authoritative server catalogs.

For an existing installation, obtain a fresh revisioned draft, merge additively, review, then use the normal save/publish flow when authorized:

~~~sh
node scripts/fillword-catalog.mjs merge current-draft.json assets/fillwords/en-ru.fire-20261213.json fire-draft.json
node scripts/fillword-catalog.mjs check fire-draft.json
~~~

Work is confined to feature branches. No master merge, site deployment, live-catalog publication, production database writes or browser QA.

## Verification

- Baseline audit preserved all 1,788 previous meanings, 97 previous chapters and all previous expression topic source files unchanged. Frontend/API packs are byte-identical; compact catalog: 311,724 UTF-8 bytes (850,000-byte limit).
- Targeted ESLint and whitespace checks passed. No dependencies installed or updated.
- Real offline CLI merge preserved fixture revisions 130/131, version/dirty metadata and an independent editor title edit, reproduced the additive seed, passed publication validation and was byte-idempotent on reimport. No server calls or production writes.
- All 123 frontend tests across eight relevant suites passed, including all 176 expansion boards and every accepted expression answer. Checks cover dictionary/course separation, searchable reader navigation, independently saved practice and resumable dialogues. Existing reader tests used a 30-second CLI timeout; defaults were not changed.
- Every new dictionary headword and expression is explained in the lesson. API build, isolated Mongo catalog integration (HTTP, authorization, seed, concurrency, publication/restoration) and all three existing merge tests passed. The pre-existing duplicate expiresAt index warning remains.
- Sequential web/Android web-asset builds (including TypeScript) and size checks passed: main JS 399.12 KiB (web) / 395.51 KiB (Android), below the unchanged 400 KiB limit; main CSS 120.01 KiB, below 160 KiB. New topic, expression and both puzzle IDs were confirmed in both compiled profiles. No APK, device or browser tests were run.

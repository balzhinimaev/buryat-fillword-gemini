# English insects and observation pack — 2026-12-12

## Scope

**Насекомые и наблюдение за ними** adds one B1 campaign chapter, one module and two six-word fillwords linked to textbook chapter 23.

- 12 new meanings / spellings: ant, bee, wasp, beetle, butterfly, moth, mosquito, dragonfly, caterpillar, hive, swarm, sting.
- Six expressions: as busy as a bee, have butterflies in your stomach, a fly on the wall, have ants in your pants, have a bee in your bonnet, wouldn't hurt a fly.
- Original Russian explanation, reference table, six-turn bilingual dialogue, six gap questions and four situation/order questions. Covers countability, plural spelling (including mosquitoes/mosquitos), a/an, swarm of, sting/stung versus bite/bit/bitten, present simple/continuous, possessive agreement, modal infinitives, about + -ing, literal/figurative meanings and register.
- The dialogue checks the stated cause of nervousness, not a literal interpretation of butterflies. The lesson distinguishes recurring enthusiasm from the often disapproving bee-in-bonnet idiom and avoids equating English butterflies only with romantic feelings.
- B1/B2 guides link the reference. Optional enrichment, not a mandatory CEFR inventory. No UI, dependency, Buryat/Czech data/progress or recorded-audio changes. Type-only topic import keeps the lesson out of the near-full entry bundle.

## Compatibility

Stable new practice ID: `en-23-insects-observation-expressions`. Twenty core vocabulary lessons, 28 textbook chapters, previous content and progress IDs stay intact. The dialogue is searchable/resumable self-directed practice without pronunciation scoring or chapter-completion credit.

Resulting bundled content: 86 campaign chapters, 281 games, 1,656 seed meanings, 456 expressions across 76 topics, 284 reading sections, 91 reference tables and 1,232 scored questions.

## Editorial references

Checked definitions and relevant usage on these 18 public Cambridge pages on 2026-12-12. Explanations, translations, dialogue and exercises are original. Broad dictionary descriptions are not presented as universal biological rules: moths are not necessarily nocturnal, not all bees live in hives, and colour alone is not reliable identification. The initial guessed fly idiom URLs redirected to the dictionary homepage; the actual `fly-on-the-wall` entry was then located and its two definitions checked.

- [ant](https://dictionary.cambridge.org/dictionary/english/ant)
- [bee](https://dictionary.cambridge.org/dictionary/english/bee)
- [wasp](https://dictionary.cambridge.org/dictionary/english/wasp)
- [beetle](https://dictionary.cambridge.org/dictionary/english/beetle)
- [butterfly](https://dictionary.cambridge.org/dictionary/english/butterfly)
- [moth](https://dictionary.cambridge.org/dictionary/english/moth)
- [mosquito](https://dictionary.cambridge.org/dictionary/english/mosquito)
- [dragonfly](https://dictionary.cambridge.org/dictionary/english/dragonfly)
- [caterpillar](https://dictionary.cambridge.org/dictionary/english/caterpillar)
- [hive](https://dictionary.cambridge.org/dictionary/english/hive)
- [swarm](https://dictionary.cambridge.org/dictionary/english/swarm)
- [sting](https://dictionary.cambridge.org/dictionary/english/sting)
- [as-busy-as-a-bee](https://dictionary.cambridge.org/dictionary/english/be-as-busy-as-a-bee?q=as-busy-as-a-bee)
- [have-butterflies-in-your-stomach](https://dictionary.cambridge.org/dictionary/english/have-butterflies-in-stomach)
- [have-ants-in-your-pants](https://dictionary.cambridge.org/dictionary/english/have-ants-in-pants)
- [have-a-bee-in-your-bonnet](https://dictionary.cambridge.org/dictionary/english/have-a-bee-in-bonnet)
- [wouldn-t-hurt-a-fly](https://dictionary.cambridge.org/dictionary/english/wouldn-t-hurt-a-fly)
- [fly-on-the-wall](https://dictionary.cambridge.org/dictionary/english/fly-on-the-wall)

## Catalog and release boundary

Frontend `src/data/englishInsectsExpansion.json` and API `assets/fillwords/en-ru.insects-20261212.json` are byte-identical. The seed extends fresh installs additively; it does not overwrite existing authoritative server catalogs.

For an existing installation, obtain a fresh revisioned draft, merge additively, review, then use the normal save/publish flow when authorized:

~~~sh
node scripts/fillword-catalog.mjs merge current-draft.json assets/fillwords/en-ru.insects-20261212.json insects-draft.json
node scripts/fillword-catalog.mjs check insects-draft.json
~~~

Work is confined to feature branches. No master merge, site deployment, live-catalog publication, production database writes or browser QA.

## Verification

- Baseline audit preserved all 1,644 previous meanings, 85 previous chapters and every previous expression source unchanged. The twelve new spellings were absent from the previous seed. All new words and six expressions occur in the lesson body. Client/server packs are byte-identical; compact catalog: 285,932 UTF-8 bytes (850,000-byte limit).
- Targeted ESLint and diff whitespace checks passed.
- All 95 frontend tests across eight suites passed, including all 152 expansion boards, all accepted expression answers, dictionary/course separation, searchable reader navigation, independently saved practice and resumable dialogues. Existing reader tests used a 30-second CLI timeout; defaults were not changed.
- API build, isolated Mongo catalog integration (HTTP, authorization, seed, concurrency, publication/restoration) and all three existing merge tests passed. The pre-existing duplicate expiresAt index warning remains.
- Real offline CLI merge preserved revisions 106/107, version/dirty metadata and an independent editor title edit, reproduced the additive seed, passed publication validation and was byte-idempotent on reimport. No server calls or production writes.
- TypeScript and sequential web/Android web-asset builds passed. Size checks: main JS 399.12 KiB (web) / 395.51 KiB (Android), below the unchanged 400 KiB limit; main CSS 120.01 KiB, below 160 KiB. New topic and expression IDs confirmed in both compiled profiles. No APK, device or browser tests were run.

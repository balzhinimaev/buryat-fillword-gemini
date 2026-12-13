# English rivers and lakes pack — 2026-12-13

## Scope

**Реки и озёра** adds a B1 campaign chapter, one module linked to textbook chapter 23, and two six-word fillwords.

- 12 new meanings / 11 new spellings: stream, brook, pond, lake, waterfall, tributary, reservoir, canal, bank (river), mouth (river), upstream, downstream. The existing financial bank sense is retained. Existing river, source and water-current vocabulary is reused in explanations without duplicate cards.
- Six expressions: go with the flow, water under the bridge, keep your head above water, muddy the waters, test the waters, still waters run deep. Existing dry up and a drop in the ocean remain in their earlier topics, not duplicated.
- Original Russian lesson, reference table, six-turn bilingual dialogue, six gap questions and four applied questions. Covers overlapping stream/brook meanings, tributaries entering rivers or lakes, countability/plurals, pond/lake boundaries, natural versus artificial watercourses, salt lakes, river-bank polysemy, mouth/source and direction relative to flow rather than compass points.
- Distinguishes accepting the group's choice, leaving past problems behind, barely coping financially, confusing an issue and testing interest. Explains irregular go/keep, muddied/muddying, possessive and number changes (my head / our heads / its head), fixed waters, and both test the water/waters forms. Still waters run deep is not presented as evidence of hidden vice or as a reliable character test.
- Dialogue comprehension checks the purpose of the trial walk. Applied questions require interpreting a north-to-south river map, selecting bank by context and constructing a past-tense idiom sentence.
- B1/B2 guides link the reference. Optional enrichment, not a mandatory CEFR inventory. No UI, dependencies, Buryat/Czech data/progress or recorded-audio changes. A type-only topic import keeps the lesson out of the near-full entry bundle.

## Compatibility

Stable new practice ID: `en-23-rivers-lakes-expressions`. Twenty core vocabulary lessons, 28 textbook chapters, earlier content and progress IDs stay intact. The dialogue remains searchable/resumable self-directed practice without pronunciation scoring or chapter-completion credit.

Resulting bundled content: 93 campaign chapters, 295 games, 1,740 seed meanings, 498 expressions across 83 topics, 298 reading sections, 98 reference tables and 1,302 scored questions.

## Editorial references

Checked definition blocks on these 18 public Cambridge pages on 2026-12-13. The readable-page extractor omitted most definitions, so the public HTML definition blocks were retrieved directly. Explanations, translations, dialogue and exercises are original. Keep-head and test-the-water URLs below are the canonical destinations. The pack teaches only the stated water-related dictionary senses, not all meanings of each word.

- [stream](https://dictionary.cambridge.org/dictionary/english/stream)
- [brook](https://dictionary.cambridge.org/dictionary/english/brook)
- [pond](https://dictionary.cambridge.org/dictionary/english/pond)
- [lake](https://dictionary.cambridge.org/dictionary/english/lake)
- [waterfall](https://dictionary.cambridge.org/dictionary/english/waterfall)
- [tributary](https://dictionary.cambridge.org/dictionary/english/tributary)
- [reservoir](https://dictionary.cambridge.org/dictionary/english/reservoir)
- [canal](https://dictionary.cambridge.org/dictionary/english/canal)
- [bank](https://dictionary.cambridge.org/dictionary/english/bank)
- [mouth](https://dictionary.cambridge.org/dictionary/english/mouth)
- [upstream](https://dictionary.cambridge.org/dictionary/english/upstream)
- [downstream](https://dictionary.cambridge.org/dictionary/english/downstream)
- [go with the flow](https://dictionary.cambridge.org/dictionary/english/go-with-the-flow)
- [water under the bridge](https://dictionary.cambridge.org/dictionary/english/water-under-the-bridge)
- [keep head above water](https://dictionary.cambridge.org/dictionary/english/keep-head-above-water)
- [muddy the waters](https://dictionary.cambridge.org/dictionary/english/muddy-the-waters)
- [test the water s](https://dictionary.cambridge.org/dictionary/english/test-the-water-s)
- [still waters run deep](https://dictionary.cambridge.org/dictionary/english/still-waters-run-deep)

## Catalog and release boundary

Frontend `src/data/englishRiversExpansion.json` and API `assets/fillwords/en-ru.rivers-20261213.json` are byte-identical. The seed extends fresh installs additively; it does not overwrite existing authoritative server catalogs.

For an existing installation, obtain a fresh revisioned draft, merge additively, review, then use the normal save/publish flow when authorized:

~~~sh
node scripts/fillword-catalog.mjs merge current-draft.json assets/fillwords/en-ru.rivers-20261213.json rivers-draft.json
node scripts/fillword-catalog.mjs check rivers-draft.json
~~~

Work is confined to feature branches. No master merge, site deployment, live-catalog publication, production database writes or browser QA.

## Verification

- Baseline audit preserved all 1,728 previous meanings, 92 previous chapters and every previous expression topic file unchanged. Twelve new meanings include eleven spellings absent from the seed. Frontend/API packs are byte-identical; compact catalog: 300,454 UTF-8 bytes (850,000-byte limit).
- Existing content checks now include both bank meanings and keep expression cards separate from puzzle words.
- API build, isolated Mongo catalog integration (HTTP, authorization, seed, concurrency, publication/restoration) and all three existing merge tests passed. The pre-existing duplicate expiresAt index warning remains.
- Real offline CLI merge preserved revisions 120/121, version/dirty metadata and an independent editor title edit, reproduced the additive seed, passed publication validation and was byte-idempotent on reimport. No server calls or production writes.
- 94 frontend tests across eight relevant suites passed in aggregate, including 166 expansion boards, all accepted expression answers, dictionary/course separation, searchable reader navigation, independently saved practice and resumable dialogues. The initial new bank assertion used a case-sensitive lookup although core cards store uppercase words; it was corrected to normalize case, and all 62 content tests then passed. The other seven suites passed unchanged. Existing reader tests used a 30-second CLI timeout; defaults were not changed.
- Targeted ESLint passed. The broader changed-branch lint also passed with two pre-existing React-hook warnings in unrelated files. No dependencies were installed or updated.
- Sequential web/Android web-asset builds (including TypeScript) and size checks passed: main JS 399.12 KiB (web) / 395.51 KiB (Android), below the unchanged 400 KiB limit; main CSS 120.01 KiB, below 160 KiB. New topic, expression and puzzle IDs were confirmed in both compiled profiles. No APK, device or browser tests were run.

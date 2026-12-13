# English deserts and drylands pack — 2026-12-13

## Scope

**Пустыни и засушливые земли** adds a B1 campaign chapter, one module linked to textbook chapter 23, and two six-word fillwords.

- 12 new meanings and spellings: dune, oasis, mirage, sandstorm, scrubland, cactus, arid, barren, parched, nomad, camel, scorpion. Existing drought and coastal material remain intact.
- Six expressions: bury your head in the sand, draw a line in the sand, shifting sands, leave someone high and dry, bite the dust, run dry.
- Original Russian lesson, reference table, six-turn bilingual dialogue, six gap questions and four applied questions. Covers oasis/oases, cactus/cacti/cactuses, uncountable scrubland, desert/dessert stress and spelling, and distinctions between arid/barren/parched.
- Explains that deserts need not be hot or sandy, dunes and nomads are not exclusive to deserts, and scorpions are not insects. Separates a real oasis from a mirage without presenting an illusion as real water.
- Teaches pronoun agreement in bury our heads, irregular draw/leave/bite/run, noun-phrase shifting sands, and literal versus figurative readings. Flags the critical tone of bury your head, firmness of draw a line, and the potentially insensitive death sense of bite the dust. The latter is practised about a broken projector; run dry is practised about a stream.
- Applied questions interpret oasis, understand the dialogue's projector problem and fallback, distinguish a literal line drawn in sand, and assemble a past-tense run dry sentence.
- B1/B2 guides link the reference. Optional enrichment, not a mandatory CEFR inventory. No UI, dependencies, Buryat/Czech data/progress or recorded-audio changes. A type-only topic import keeps the lesson out of the near-full entry bundle.

## Compatibility

Stable new practice ID: `en-23-deserts-drylands-expressions`. Twenty core vocabulary lessons, 28 textbook chapters, earlier content and progress IDs stay intact. The dialogue remains searchable/resumable self-directed practice without pronunciation scoring or chapter-completion credit.

Resulting bundled content: 95 campaign chapters, 299 games, 1,764 seed meanings, 510 expressions across 85 topics, 302 reading sections, 100 reference tables and 1,322 scored questions.

## Editorial references

Checked relevant dictionary entries on 2026-12-13. Explanations, translations, dialogue and exercises are original. Where Cambridge readability extraction omitted definitions, its public HTML definition fields were inspected. Oxford supplies scrubland's uncountable sense and both line-in-the-sand and shifting-sands idioms under sand. Cambridge's guessed URLs for those idioms redirected to its homepage and are not cited as verified entries. Collins/Merriam requests returned 403 and Wiktionary returned 429; none are used as verified sources.

- [dune](https://dictionary.cambridge.org/dictionary/english/dune)
- [oasis](https://dictionary.cambridge.org/dictionary/english/oasis)
- [mirage](https://dictionary.cambridge.org/dictionary/english/mirage)
- [sandstorm](https://dictionary.cambridge.org/dictionary/english/sandstorm)
- [scrubland — Oxford](https://www.oxfordlearnersdictionaries.com/definition/english/scrubland)
- [cactus](https://dictionary.cambridge.org/dictionary/english/cactus)
- [arid](https://dictionary.cambridge.org/dictionary/english/arid)
- [barren](https://dictionary.cambridge.org/dictionary/english/barren)
- [parched](https://dictionary.cambridge.org/dictionary/english/parched)
- [nomad](https://dictionary.cambridge.org/dictionary/english/nomad)
- [camel](https://dictionary.cambridge.org/dictionary/english/camel)
- [scorpion](https://dictionary.cambridge.org/dictionary/english/scorpion)
- [bury/have your head in the sand](https://dictionary.cambridge.org/dictionary/english/bury-have-head-in-the-sand)
- [sand — Oxford idioms](https://www.oxfordlearnersdictionaries.com/definition/english/sand_1)
- [high and dry](https://dictionary.cambridge.org/dictionary/english/high-and-dry)
- [bite the dust](https://dictionary.cambridge.org/dictionary/english/bite-the-dust)
- [run dry](https://dictionary.cambridge.org/dictionary/english/run-dry)

## Catalog and release boundary

Frontend `src/data/englishDesertsExpansion.json` and API `assets/fillwords/en-ru.deserts-20261213.json` are byte-identical. The seed extends fresh installs additively; it does not overwrite existing authoritative server catalogs.

For an existing installation, obtain a fresh revisioned draft, merge additively, review, then use the normal save/publish flow when authorized:

~~~sh
node scripts/fillword-catalog.mjs merge current-draft.json assets/fillwords/en-ru.deserts-20261213.json deserts-draft.json
node scripts/fillword-catalog.mjs check deserts-draft.json
~~~

Work is confined to feature branches. No master merge, site deployment, live-catalog publication, production database writes or browser QA.

## Verification

- Baseline audit preserved all 1,752 previous meanings, 94 previous chapters and 45 previous expansion expression files unchanged. All twelve spellings are new to the seed. Frontend/API packs are byte-identical; compact catalog: 305,046 UTF-8 bytes (850,000-byte limit).
- 120 frontend tests across eight relevant suites passed, including all 170 expansion boards, every accepted expression answer, dictionary/course separation, searchable reader navigation, independently saved practice and resumable dialogues. Existing reader tests used a 30-second CLI timeout; defaults were not changed.
- Targeted ESLint passed. No dependencies were installed or updated.
- API build, isolated Mongo catalog integration (HTTP, authorization, seed, concurrency, publication/restoration) and all three existing merge tests passed. The pre-existing duplicate expiresAt index warning remains.
- Real offline CLI merge preserved revisions 124/125, version/dirty metadata and an independent editor title edit, reproduced the additive seed, passed publication validation and was byte-idempotent on reimport. No server calls or production writes.
- Sequential web/Android web-asset builds (including TypeScript) and size checks passed: main JS 399.12 KiB (web) / 395.51 KiB (Android), below the unchanged 400 KiB limit; main CSS 120.01 KiB, below 160 KiB. New topic, expression and both puzzle IDs were confirmed in both compiled profiles. No APK, device or browser tests were run.

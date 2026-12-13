# English nuts and legumes pack — 2026-12-13

## Scope

**Орехи и бобовые** adds a B1 campaign chapter, a module linked to textbook chapter 23, and two six-word fillwords.

- 12 new meanings/spellings: almond, walnut, hazelnut, cashew, pistachio, shell, lentil, chickpea, bean, pea, legume, pod. Existing peanut, sesame and seed are retained without duplicate cards.
- Six expressions/collocations: shell peas, shell out, a tough nut to crack, be full of beans, like two peas in a pod, work for peanuts. Existing in a nutshell and spill the beans remain unchanged in their earlier topics.
- Original Russian lesson/reference, six-turn bilingual dialogue, six gap questions and four applied questions. Covers countable food nouns versus Russian mass nouns, pistachios spelling, ingredient compounds, chickpea/garbanzo bean, food versus botanical terminology, shell as noun/verb and shell out as a separable phrasal verb.
- Clarifies that resemblance does not imply friendship or agreement, a difficult problem is not an impossible one, and peanuts can evaluate pay rather than name a food. Both tough and hard are accepted in the relevant gap.
- Applied questions check dialogue comprehension, the limits of a comparison, shelled peas on an ingredient list, and shell it out word order. B1/B2 guides link the reference.
- Optional enrichment, not a mandatory CEFR inventory. No UI, dependency, Buryat/Czech data/progress or recorded-audio changes. A type-only topic import keeps the lesson out of the near-full entry bundle.

## Compatibility

Stable new practice ID: `en-23-nuts-legumes-expressions`. Twenty core vocabulary lessons, 28 textbook chapters, earlier material and progress IDs remain intact. Dialogue is searchable/resumable self-directed practice without pronunciation scoring or chapter-completion credit.

Resulting bundled content: 100 campaign chapters, 309 games, 1,824 seed meanings, 540 expressions across 90 topics, 312 reading sections, 105 reference tables and 1,372 scored questions.

## Editorial references

Checked relevant Cambridge public HTML definitions on 2026-12-13. The readable-page extractor omitted most definitions, so the definition blocks were checked directly in the public HTML. Explanations, translations, dialogue and exercises are original. Shell supplies the literal verb sense; peanuts supplies the low-payment sense. Canonical URLs:

- [almond](https://dictionary.cambridge.org/dictionary/english/almond)
- [walnut](https://dictionary.cambridge.org/dictionary/english/walnut)
- [hazelnut](https://dictionary.cambridge.org/dictionary/english/hazelnut)
- [cashew](https://dictionary.cambridge.org/dictionary/english/cashew)
- [pistachio](https://dictionary.cambridge.org/dictionary/english/pistachio)
- [shell](https://dictionary.cambridge.org/dictionary/english/shell)
- [lentil](https://dictionary.cambridge.org/dictionary/english/lentil)
- [chickpea](https://dictionary.cambridge.org/dictionary/english/chickpea)
- [bean](https://dictionary.cambridge.org/dictionary/english/bean)
- [pea](https://dictionary.cambridge.org/dictionary/english/pea)
- [legume](https://dictionary.cambridge.org/dictionary/english/legume)
- [pod](https://dictionary.cambridge.org/dictionary/english/pod)
- [hard-tough-nut-to-crack](https://dictionary.cambridge.org/dictionary/english/hard-tough-nut-to-crack)
- [be-full-of-beans](https://dictionary.cambridge.org/dictionary/english/be-full-of-beans)
- [peanuts](https://dictionary.cambridge.org/dictionary/english/peanuts)
- [like-two-peas-in-a-pod](https://dictionary.cambridge.org/dictionary/english/like-two-peas-in-a-pod)
- [shell-out](https://dictionary.cambridge.org/dictionary/english/shell-out)

- [Full of beans: energy and American nonsense senses (American Heritage / McGraw-Hill via The Free Dictionary)](https://idioms.thefreedictionary.com/full+of+beans)
- [Peanut: legume classification](https://en.wikipedia.org/wiki/Peanut)

Exploratory not-worth-a-bean redirected to the dictionary index; that expression was not included. Merriam-Webster and Collins returned HTTP 403, and Wiktionary returned HTTP 429; none is cited as a verified source.

## Catalog and release boundary

Frontend `src/data/englishNutsExpansion.json` and API `assets/fillwords/en-ru.nuts-20261213.json` are byte-identical. The seed extends fresh installs additively; it does not overwrite existing authoritative server catalogs.

For an existing installation, obtain a fresh revisioned draft, merge additively, review, then use the normal save/publish flow when authorized:

~~~sh
node scripts/fillword-catalog.mjs merge current-draft.json assets/fillwords/en-ru.nuts-20261213.json nuts-draft.json
node scripts/fillword-catalog.mjs check nuts-draft.json
~~~

Work is confined to feature branches. No master merge, site deployment, live-catalog publication, production database writes or browser QA.

## Verification

- Baseline audit preserved all 1,812 previous meanings, 99 previous campaign chapters and all previous expression topic source files unchanged. Frontend/API packs are byte-identical; compact catalog: 316,132 UTF-8 bytes (850,000-byte limit).
- All 109 frontend tests across eight relevant suites passed, including all 180 expansion boards and every accepted expression answer. Coverage checks dictionary/course separation, searchable reader navigation, independently saved practice and resumable dialogues. Reader tests used a 30-second CLI timeout; defaults were not changed.
- API build, isolated Mongo catalog integration (HTTP, authorization, seed, concurrency, publication/restoration) and all three existing merge tests passed. The pre-existing duplicate expiresAt index warning remains.
- Real offline CLI merge preserved fixture revisions 134/135, version/dirty metadata and an independent editor title edit, reproduced the additive seed, passed publication validation and was byte-idempotent on reimport. No server calls or production writes.
- ESLint passed with no errors; two existing React-hook warnings in unchanged App.tsx and WordDetailScreen.tsx remain. Whitespace checks passed. No dependencies installed or updated.
- Sequential web/Android web-asset builds (including TypeScript) and size checks passed: main JS 399.12 KiB (web) / 395.51 KiB (Android), below the unchanged 400 KiB limit; main CSS 120.01 KiB, below 160 KiB. New topic, expression and both puzzle IDs were confirmed in both compiled profiles. No APK, device or browser tests were run.

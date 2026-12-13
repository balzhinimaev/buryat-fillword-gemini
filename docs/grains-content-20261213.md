# English grains and cereals pack — 2026-12-13

## Scope

**Зерно и крупы** adds a B1 campaign chapter, a module linked to textbook chapter 23, and two six-word fillwords.

- 12 new meanings/spellings: rye, barley, maize, millet, buckwheat, cereal, grain, kernel, husk, bran, chaff, porridge. Existing wheat, oats, flour, bread and sow are retained without duplicate cards.
- Six expressions: sift through, separate the wheat from the chaff, go against the grain, grist to the mill, you reap what you sow, sow the seeds of.
- Original Russian lesson/reference, six-turn bilingual dialogue, six gap questions and four applied questions. Covers mass/count senses, cereal as a crop versus breakfast food, porridge/oatmeal, maize/corn, pearl barley, buckwheat as a pseudocereal, kernels and processing by-products, phrasal syntax and irregular verbs.
- Distinguishes careful examination from guaranteed accuracy, principles from merely disagreeing with a majority, useful feedback from necessarily correct feedback, and the beginnings of a process from its eventual consequences. Explains register and the potentially judgmental tone of the sow/reap proverb. Both grist to the mill and grist for the mill are accepted in the preposition gap.
- Applied questions check dialogue comprehension, the use of feedback, the breakfast sense of cereal, and sift through them word order. B1/B2 guides link the reference.
- Optional enrichment, not a mandatory CEFR inventory. No UI, dependency, Buryat/Czech data/progress or recorded-audio changes. A type-only topic import keeps the lesson out of the near-full entry bundle.

## Compatibility

Stable new practice ID: `en-23-grains-cereals-expressions`. Twenty core vocabulary lessons, 28 textbook chapters, earlier material and progress IDs remain intact. Dialogue is searchable/resumable self-directed practice without pronunciation scoring or chapter-completion credit.

Resulting bundled content: 99 campaign chapters, 307 games, 1,812 seed meanings, 534 expressions across 89 topics, 310 reading sections, 104 reference tables and 1,362 scored questions.

## Editorial references

Checked relevant Cambridge public HTML definitions on 2026-12-13. Explanations, translations, dialogue and exercises are original. Sift supplies the careful-examination sense and through construction. Canonical redirect targets are listed below.

- [rye](https://dictionary.cambridge.org/dictionary/english/rye)
- [barley](https://dictionary.cambridge.org/dictionary/english/barley)
- [maize](https://dictionary.cambridge.org/dictionary/english/maize)
- [millet](https://dictionary.cambridge.org/dictionary/english/millet)
- [buckwheat](https://dictionary.cambridge.org/dictionary/english/buckwheat)
- [bran](https://dictionary.cambridge.org/dictionary/english/bran)
- [grain](https://dictionary.cambridge.org/dictionary/english/grain)
- [cereal](https://dictionary.cambridge.org/dictionary/english/cereal)
- [porridge](https://dictionary.cambridge.org/dictionary/english/porridge)
- [husk](https://dictionary.cambridge.org/dictionary/english/husk)
- [kernel](https://dictionary.cambridge.org/dictionary/english/kernel)
- [chaff](https://dictionary.cambridge.org/dictionary/english/chaff)
- [separate-the-wheat-from-the-chaff](https://dictionary.cambridge.org/dictionary/english/separate-the-wheat-from-the-chaff)
- [go-against-the-grain](https://dictionary.cambridge.org/dictionary/english/go-against-the-grain)
- [grist-to-the-mill](https://dictionary.cambridge.org/dictionary/english/grist?q=grist-to-the-mill)
- [reap-what-you-sow](https://dictionary.cambridge.org/dictionary/english/reap-what-sow?q=reap-what-you-sow)
- [sow-the-seeds-of](https://dictionary.cambridge.org/dictionary/english/sow-the-seeds-of)
- [sift](https://dictionary.cambridge.org/dictionary/english/sift)
- [Buckwheat: classification and pseudocereal distinction](https://en.wikipedia.org/wiki/Buckwheat)

Britannica returned HTTP 403 and is not cited as a verified source. An exploratory earn-a-crust lookup redirected to the dictionary index; that expression was not included.

## Catalog and release boundary

Frontend `src/data/englishGrainsExpansion.json` and API `assets/fillwords/en-ru.grains-20261213.json` are byte-identical. The seed extends fresh installs additively; it does not overwrite existing authoritative server catalogs.

For an existing installation, obtain a fresh revisioned draft, merge additively, review, then use the normal save/publish flow when authorized:

~~~sh
node scripts/fillword-catalog.mjs merge current-draft.json assets/fillwords/en-ru.grains-20261213.json grains-draft.json
node scripts/fillword-catalog.mjs check grains-draft.json
~~~

Work is confined to feature branches. No master merge, site deployment, live-catalog publication, production database writes or browser QA.

## Verification

- Baseline audit preserved all 1,800 previous meanings, 98 previous campaign chapters and 49 previous expression topic source files unchanged. Frontend/API packs are byte-identical; compact catalog: 313,938 UTF-8 bytes (850,000-byte limit).
- Every new dictionary headword and expression is explained in the lesson. Targeted ESLint and whitespace checks passed. No dependencies installed or updated.
- API build, isolated Mongo catalog integration (HTTP, authorization, seed, concurrency, publication/restoration) and all three existing merge tests passed. The pre-existing duplicate expiresAt index warning remains.
- Real offline CLI merge preserved fixture revisions 132/133, version/dirty metadata and an independent editor title edit, reproduced the additive seed, passed publication validation and was byte-idempotent on reimport. No server calls or production writes.
- All 124 frontend tests across eight relevant suites passed, including all 178 expansion boards and every accepted expression answer. Coverage checks course/dictionary separation, searchable reader navigation, independently saved practice and resumable dialogues. Existing reader tests used a 30-second CLI timeout; defaults were not changed.
- Sequential web/Android web-asset builds (including TypeScript) and size checks passed: main JS 399.12 KiB (web) / 395.51 KiB (Android), below the unchanged 400 KiB limit; main CSS 120.01 KiB, below 160 KiB. New topic, expression and both puzzle IDs were confirmed in both compiled profiles. No APK, device or browser tests were run.

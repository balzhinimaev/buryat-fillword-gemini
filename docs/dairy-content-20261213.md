# English dairy products pack — 2026-12-13

## Scope

**Молочные продукты** adds a B1 campaign chapter, a module linked to textbook chapter 23 and two six-word fillwords.

- 12 new meanings/spellings: butter, yoghurt, buttermilk, curd, whey, cheddar, lactose, skimmed, creamy, curdle, churn, pasteurise. Existing milk, cheese, cream, dairy and sour are preserved without duplicate cards.
- Six expressions/collocations: churn butter, churn out, butter someone up, cry over spilt milk, the cream of the crop, be like chalk and cheese. Existing bread and butter remains in the baking topic.
- Original Russian lesson/reference, six-turn bilingual dialogue, six gap questions and four applied questions. Covers mass nouns and servings, yoghurt/yogurt and pasteurise/pasteurize spelling, spilt/spilled, curds/whey versus buttermilk, lemon curd polysemy, skimmed versus lactose-free, and creamy as texture rather than a reliable ingredient declaration.
- Distinguishes literal butter-making from mass production; explains phrasal-verb separability, idiom register, and why different personalities do not imply hostility. Churn out may be critical but does not invariably prove low quality. Regret about an irreversible mistake does not remove responsibility to correct future work.
- Applied questions check dialogue comprehension, the limits of an ingredient inference, personality comparison and pronoun placement. Both spilt and spilled are accepted. B1/B2 guides link the reference.
- Optional enrichment, not a mandatory CEFR inventory. No UI, dependency, Buryat/Czech data/progress or recorded-audio changes. Topic imports are type-only to preserve entry-bundle headroom.

## Compatibility

Stable new practice ID: `en-23-dairy-products-expressions`. Twenty core vocabulary lessons, 28 textbook chapters, earlier material and progress IDs remain intact. Dialogue is searchable/resumable self-directed practice without pronunciation scoring or chapter-completion credit.

Resulting bundled content: 101 campaign chapters, 311 games, 1,836 seed meanings, 546 expressions across 91 topics, 314 reading sections, 106 reference tables and 1,382 scored questions.

## Editorial references

Checked relevant Cambridge public HTML definition blocks on 2026-12-13. Explanations, translations, dialogue and exercises are original. Canonical URLs (including redirects):

- [butter](https://dictionary.cambridge.org/dictionary/english/butter)
- [yoghurt](https://dictionary.cambridge.org/dictionary/english/yogurt?q=yoghurt)
- [buttermilk](https://dictionary.cambridge.org/dictionary/english/buttermilk)
- [curd](https://dictionary.cambridge.org/dictionary/english/curd)
- [whey](https://dictionary.cambridge.org/dictionary/english/whey)
- [lactose](https://dictionary.cambridge.org/dictionary/english/lactose)
- [cheddar](https://dictionary.cambridge.org/dictionary/english/cheddar)
- [creamy](https://dictionary.cambridge.org/dictionary/english/creamy)
- [curdle](https://dictionary.cambridge.org/dictionary/english/curdle)
- [churn](https://dictionary.cambridge.org/dictionary/english/churn)
- [pasteurize](https://dictionary.cambridge.org/dictionary/english/pasteurize)
- [churn-out](https://dictionary.cambridge.org/dictionary/english/churn-out)
- [butter-up](https://dictionary.cambridge.org/dictionary/english/butter-up)
- [cry-over-spilt-milk](https://dictionary.cambridge.org/dictionary/english/cry-over-spilled-milk?q=cry-over-spilt-milk)
- [the-cream-of-the-crop](https://dictionary.cambridge.org/dictionary/english/cream-of-the-crop?q=the-cream-of-the-crop)
- [like-chalk-and-cheese](https://dictionary.cambridge.org/dictionary/english/be-like-chalk-and-cheese?q=like-chalk-and-cheese)
- [skimmed milk](https://dictionary.cambridge.org/dictionary/english/skimmed-milk)
- [cream](https://dictionary.cambridge.org/dictionary/english/cream)

The skimmed entry supplied only an inflected-form cross-reference; skimmed milk supplied the relevant definition. An exploratory lactose-free URL redirected to the dictionary index and is not cited as a verified entry. The distinction between milk sugar and removed cream follows the lactose and skimmed milk definitions.

## Catalog and release boundary

Frontend `src/data/englishDairyExpansion.json` and API `assets/fillwords/en-ru.dairy-20261213.json` are byte-identical. The seed extends fresh installs additively; it does not overwrite existing authoritative server catalogs.

For an existing installation, obtain a fresh revisioned draft, merge additively, review, then use the normal save/publish flow when authorized:

~~~sh
node scripts/fillword-catalog.mjs merge current-draft.json assets/fillwords/en-ru.dairy-20261213.json dairy-draft.json
node scripts/fillword-catalog.mjs check dairy-draft.json
~~~

Work is confined to feature branches. No master merge, site deployment, live-catalog publication, production database writes or browser QA.

## Verification

- Baseline audit preserved all 1,824 previous meanings, 100 previous campaign chapters and 51 existing expression topic source files byte-for-byte. The new seed equals the old seed plus this pack. Frontend/API packs are byte-identical; compact catalog: 318,556 UTF-8 bytes (850,000-byte limit).
- All 126 tests across eight relevant frontend suites passed in aggregate, covering expansion-board paths, dictionary/course separation, every accepted expression answer, searchable reader navigation, independent saved practice and resumable dialogues. The first run passed 125 tests; one existing navigation test exceeded its 30-second limit while builds were running. That test passed separately in 11.64 seconds at the same limit after builds completed. No test/default timeout settings changed; reader suites used a 30-second CLI override.
- API build, isolated Mongo catalog integration (HTTP, authorization, seed, concurrency, publication/restoration) and all three existing merge tests passed. The pre-existing duplicate expiresAt index warning remains.
- Real offline CLI merge preserved fixture revisions 136/137, version/dirty metadata and an independent editor title edit, reproduced the additive seed, passed publication validation and was byte-idempotent on reimport. No server calls or production writes.
- Targeted ESLint and whitespace checks passed. No dependencies installed or updated.
- Sequential web/Android web-asset builds (including TypeScript) and size checks passed: main JS 399.12 KiB (web) / 395.51 KiB (Android), below the unchanged 400 KiB limit; main CSS 120.01 KiB, below 160 KiB. New topic, expression and both puzzle IDs were confirmed in both compiled profiles. Existing chunk-size and browser-data notices remain. No APK, device or browser tests were run.

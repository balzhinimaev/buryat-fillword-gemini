# English baking pack — 2026-12-12

## Scope

- **Выпечка и тесто** adds one B1 campaign chapter, one module and two six-word fillwords linked to textbook chapters 9 (countability), 23 (phrasal verbs) and 26 (idiomatic usage).
- 12 new meanings / 12 new spellings: dough, yeast, flour, batter, pastry, filling; loaf, crumb, crust, sieve, oven, sift. Existing knead, bake, whisk and icing are reused in explanations without duplicate cards.
- Six expressions: roll out, leave to rise, in batches, golden brown, bread and butter, the icing on the cake. One explanatory/reference section, an original six-turn bilingual dialogue, six gap questions and four situation/order questions. Explanations and translations remain Russian.
- Covers dough versus batter, pastry as material versus individual pastries, filling versus icing, flour/flower, uncountable yeast and bread, loaf/loaves, crumbs/crust, sieve/colander, roll it out, leave to rise versus let rise, rise/raise, and literal versus figurative meanings. The accepted American variant frosting is included in the answer key. Existing a piece of cake is contrasted, not duplicated. Golden brown describes colour, not a complete recipe or doneness test.
- Specialist vocabulary and idioms are optional enrichment, not a mandatory B1 list. A2/B1 guides link the topic. No UI, dependencies, Buryat/Czech data/progress or recorded-audio changes.

## Compatibility

Uses existing topic composition with stable new practice ID `en-09-baking-basics-expressions`. Twenty core vocabulary lessons, 28 textbook chapters, previous content and progress IDs remain intact. Dialogue reading is searchable/resumable self-directed practice and does not award scores or chapter completion. The new source module imports its model type only; content stays outside the nearly-full main entry bundle.

Resulting bundled content: 68 campaign chapters, 245 games, 1,440 single-word seed meanings, 348 expressions across 58 topics, 248 reading sections, 73 reference tables and 1,052 scored questions.

## Editorial references

Checked Cambridge public HTML definition blocks on 2026-12-12; readable extraction omitted the definitions, so the public HTML was inspected directly. Explanations, translations, exercises and dialogue are original.

- [dough](https://dictionary.cambridge.org/dictionary/english/dough), [batter](https://dictionary.cambridge.org/dictionary/english/batter), [pastry](https://dictionary.cambridge.org/dictionary/english/pastry), [filling](https://dictionary.cambridge.org/dictionary/english/filling).
- [flour](https://dictionary.cambridge.org/dictionary/english/flour), [yeast](https://dictionary.cambridge.org/dictionary/english/yeast), [loaf](https://dictionary.cambridge.org/dictionary/english/loaf), [crumb](https://dictionary.cambridge.org/dictionary/english/crumb), [crust](https://dictionary.cambridge.org/dictionary/english/crust), [sieve](https://dictionary.cambridge.org/dictionary/english/sieve), [oven](https://dictionary.cambridge.org/dictionary/english/oven).
- [sift](https://dictionary.cambridge.org/dictionary/english/sift), [roll](https://dictionary.cambridge.org/dictionary/english/roll) (flattening sense), [rise](https://dictionary.cambridge.org/dictionary/english/rise) (dough/yeast sense), [batch](https://dictionary.cambridge.org/dictionary/english/batch), [golden](https://dictionary.cambridge.org/dictionary/english/golden), [bread and butter](https://dictionary.cambridge.org/dictionary/english/bread-and-butter), [the icing on the cake](https://dictionary.cambridge.org/dictionary/english/icing-on-the-cake).

## Catalog and release boundary

Frontend `src/data/englishBakingExpansion.json` and API `assets/fillwords/en-ru.baking-20261212.json` are byte-identical. The seed extends fresh installs additively; it does not overwrite existing authoritative server catalogs.

For an existing installation, obtain a fresh revisioned draft, merge additively, review, then use the normal save/publish flow when authorized:

~~~sh
node scripts/fillword-catalog.mjs merge current-draft.json assets/fillwords/en-ru.baking-20261212.json baking-draft.json
node scripts/fillword-catalog.mjs check baking-draft.json
~~~

Work is confined to feature branches. No master merge, site deployment, live-catalog publication, production database writes or browser QA.


## Verification

Resumed the unfinished 02:22 UTC scheduled pack in the 03:22 UTC run; no second pack was created while this one remained unintegrated.

- All 63 checks passed across seven selected frontend suites. Coverage includes generation of all 116 expansion boards, all accepted expression-answer variants (including icing/frosting), dictionary deduplication and course separation, searchable reading and navigation, independently saved practice results, inline rule review and resumable dialogues. Used a single worker and a 30-second CLI test timeout; project defaults unchanged.
- Targeted ESLint passed. Baseline comparison preserved all 1,428 old seed meanings, all 67 old campaign chapters and the previous expression source unchanged. Every new word is explained in the linked lesson. Client/server packs are byte-identical and all 12 new spellings are absent from the previous seed.
- API build, isolated Mongo catalog integration and all three existing merge tests passed. Real offline CLI merge preserved revisions 70/71, version/dirty metadata and an independent editor title edit, reproduced the additive seed, passed publication validation and was byte-idempotent on reimport. No server requests or production writes. The existing duplicate expiresAt index warning remains.
- TypeScript, sequential web and Android web-asset builds and size checks passed: main JS 399.12 KiB web / 395.51 KiB Android (400 KiB limit), CSS 120.01 KiB (160 KiB limit). No budgets were raised. No APK, device or browser tests were run.

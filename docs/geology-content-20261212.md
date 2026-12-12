# English geology and Earth pack — 2026-12-12

## Scope

Completed the unfinished pack left by the interrupted scheduled run.

- **Геология: вулканы и горные породы** adds one B1 campaign chapter, one module and two six-word fillwords linked to textbook chapter 24, where the full lesson lives.
- 12 new meanings / 12 new spellings: volcano, lava, crater, eruption, earthquake, tremor; fossil, mineral, granite, limestone, erosion, sediment.
- Six expressions: dormant volcano, extinct volcano, set in stone, scratch the surface, leave no stone unturned, between a rock and a hard place. Includes an explanatory/reference section, an original six-turn bilingual dialogue, six gap questions and four situation/order questions. Explanations and translations are in Russian.
- Distinguishes lava/magma, eruption/earthquake, fossil/mineral/rock, erosion/sediment and dormant/extinct. Explains countability, volcanoes/volcanos, a dormant versus an extinct volcano, set/left, Present Perfect in context, literal/figurative meanings and the negative not set in stone. Neither every stone is a fossil nor every crater volcanic. Idioms describe flexible decisions, limited investigation, exhaustive efforts and difficult choices rather than geological processes.
- B1/B2 guides link the reference. No UI, dependencies, Buryat/Czech data/progress or recorded-audio changes.

## Compatibility

Uses existing topic composition with stable new practice ID `en-24-geology-earth-expressions`. Twenty core vocabulary lessons, 28 textbook chapters, previous content and progress IDs remain intact. Dialogue reading remains searchable/resumable self-directed practice and does not award scores or chapter completion. The new source module imports its model type only; content stays outside the nearly-full main entry bundle.

Resulting bundled content: 74 campaign chapters, 257 games, 1,512 single-word seed meanings, 384 expressions across 64 topics, 260 reading sections, 79 reference tables and 1,112 scored questions.

## Editorial references

Checked Cambridge public HTML definition blocks on 2026-12-12. Explanations, translations, exercises and dialogue are original.

- [volcano](https://dictionary.cambridge.org/dictionary/english/volcano), [lava](https://dictionary.cambridge.org/dictionary/english/lava), [crater](https://dictionary.cambridge.org/dictionary/english/crater), [eruption](https://dictionary.cambridge.org/dictionary/english/eruption), [earthquake](https://dictionary.cambridge.org/dictionary/english/earthquake), [tremor](https://dictionary.cambridge.org/dictionary/english/tremor).
- [fossil](https://dictionary.cambridge.org/dictionary/english/fossil), [mineral](https://dictionary.cambridge.org/dictionary/english/mineral), [granite](https://dictionary.cambridge.org/dictionary/english/granite), [limestone](https://dictionary.cambridge.org/dictionary/english/limestone), [erosion](https://dictionary.cambridge.org/dictionary/english/erosion), [sediment](https://dictionary.cambridge.org/dictionary/english/sediment).
- [dormant](https://dictionary.cambridge.org/dictionary/english/dormant), [extinct](https://dictionary.cambridge.org/dictionary/english/extinct), [set in stone](https://dictionary.cambridge.org/dictionary/english/set-in-stone), [scratch the surface](https://dictionary.cambridge.org/dictionary/english/scratch-the-surface), [leave no stone unturned](https://dictionary.cambridge.org/dictionary/english/leave-no-stone-unturned), [between a rock and a hard place](https://dictionary.cambridge.org/dictionary/english/between-a-rock-and-a-hard-place).

## Catalog and release boundary

Frontend `src/data/englishGeologyExpansion.json` and API `assets/fillwords/en-ru.geology-20261212.json` are byte-identical. The seed extends fresh installs additively; it does not overwrite existing authoritative server catalogs.

For an existing installation, obtain a fresh revisioned draft, merge additively, review, then use the normal save/publish flow when authorized:

~~~sh
node scripts/fillword-catalog.mjs merge current-draft.json assets/fillwords/en-ru.geology-20261212.json geology-draft.json
node scripts/fillword-catalog.mjs check geology-draft.json
~~~

Work is confined to feature branches. No master merge, site deployment, live-catalog publication, production database writes or browser QA.

## Verification

- Baseline comparison preserved all 1,500 old seed meanings, all 73 old campaign chapters and the previous expression source unchanged. Every new word is explained in the linked lesson. Client/server packs are byte-identical; all 12 new spellings are absent from the previous seed. Compact catalog: 259,619 UTF-8 bytes (850,000-byte limit).
- Real offline CLI merge preserved fixture revisions 82/83, version/dirty metadata and an independent editor title edit, reproduced the seed, passed publication validation and was byte-idempotent on reimport. No server requests or production writes.
- API build, isolated Mongo catalog integration and all three existing merge tests passed. The pre-existing duplicate expiresAt index warning remains.
- All 69 checks across seven selected frontend suites passed. Coverage includes generation of all 128 expansion boards, all accepted expression answers, dictionary deduplication and course separation, searchable reading/navigation, independently saved practice results, inline rule review and resumable dialogues. The new pack is explicitly included in dictionary-card checks; its idioms remain excluded from single-word game grids.
- The reader-shelf test initially exceeded its default 5-second timeout while a production build ran. An isolated retry with a 30-second CLI timeout passed in 8.24 seconds; project timeout defaults were not changed. The 43 content checks passed again after extending dictionary coverage.
- Targeted ESLint passed. Web production build (including TypeScript) and bundle budget passed: main JS 399.12 KiB / 400 KiB, CSS 120.01 KiB / 160 KiB. No budgets were raised.
- Android web-asset build (including TypeScript) and bundle budget passed: main JS 395.51 KiB / 400 KiB, CSS 120.01 KiB / 160 KiB. No APK, device or browser tests were run.

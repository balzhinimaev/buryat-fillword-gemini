# English mountains and landscape pack — 2026-12-13

## Scope

**Горы и рельеф** adds a B1 campaign chapter, one module linked to textbook chapter 23, and two six-word fillwords.

- 12 new meanings / 10 new spellings: valley, gorge, ravine, plateau, foothill, hillside, peak (mountain), pass (mountain), glacier, crevasse, avalanche, altitude. Existing peak (data), pass (ball/ticket), summit, ridge, slope, cliff, ascent and descent remain intact.
- Six expressions: move mountains, make a mountain out of a molehill, an uphill struggle, over the hill, on top of the world, come down to. Uphill battle is also taught and accepted in the relevant gap.
- Original Russian lesson, reference table, six-turn bilingual dialogue, six gap questions and four applied questions. Covers overlapping gorge/ravine and peak/summit senses; valleys, passes and plateaus/plateaux; foothills; altitude versus ascent; glacier/crevasse meanings; and literal versus figurative language.
- Teaches irregular make/feel/come, articles and fixed prepositions, come down to + noun/-ing, and the potentially dismissive or hurtful register of molehill/over-the-hill idioms. No age cutoff is taught as a factual measure of competence.
- Applied questions interpret pass on a map, identify cost as the dialogue's decision factor, distinguish literal over the hill, and assemble a past-tense move mountains sentence.
- B1/B2 guides link the reference. Optional enrichment, not a mandatory CEFR inventory. No UI, dependencies, Buryat/Czech data/progress or recorded-audio changes. A type-only topic import keeps the lesson out of the near-full entry bundle.

## Compatibility

Stable new practice ID: `en-23-mountains-landscape-expressions`. Twenty core vocabulary lessons, 28 textbook chapters, earlier content and progress IDs stay intact. The dialogue remains searchable/resumable self-directed practice without pronunciation scoring or chapter-completion credit.

Resulting bundled content: 94 campaign chapters, 297 games, 1,752 seed meanings, 504 expressions across 84 topics, 300 reading sections, 99 reference tables and 1,312 scored questions.

## Editorial references

Checked the relevant public dictionary entries on 2026-12-13. Explanations, translations, dialogue and exercises are original. Cambridge's uphill entry explicitly supplies struggle/battle/fight; its pass entry supplies the mountain sense. Cambridge's move-mountains URL redirects to the related faith proverb, so the standalone idiom was also checked in Wiktionary. Collins and Merriam-Webster requests returned HTTP 403 and are not cited as verified sources.

- [valley](https://dictionary.cambridge.org/dictionary/english/valley)
- [gorge](https://dictionary.cambridge.org/dictionary/english/gorge)
- [ravine](https://dictionary.cambridge.org/dictionary/english/ravine)
- [plateau](https://dictionary.cambridge.org/dictionary/english/plateau)
- [foothill](https://dictionary.cambridge.org/dictionary/english/foothill)
- [hillside](https://dictionary.cambridge.org/dictionary/english/hillside)
- [peak](https://dictionary.cambridge.org/dictionary/english/peak)
- [pass](https://dictionary.cambridge.org/dictionary/english/pass)
- [glacier](https://dictionary.cambridge.org/dictionary/english/glacier)
- [crevasse](https://dictionary.cambridge.org/dictionary/english/crevasse)
- [avalanche](https://dictionary.cambridge.org/dictionary/english/avalanche)
- [altitude](https://dictionary.cambridge.org/dictionary/english/altitude)
- [make-a-mountain-out-of-a-molehill](https://dictionary.cambridge.org/dictionary/english/make-a-mountain-out-of-a-molehill)
- [uphill](https://dictionary.cambridge.org/dictionary/english/uphill)
- [over-the-hill](https://dictionary.cambridge.org/dictionary/english/over-the-hill)
- [on-top-of-the-world](https://dictionary.cambridge.org/dictionary/english/on-top-of-the-world)
- [come-down-to](https://dictionary.cambridge.org/dictionary/english/come-down-to)
- [move mountains](https://en.wiktionary.org/wiki/move_mountains)
- [faith can move mountains — related proverb](https://dictionary.cambridge.org/dictionary/english/faith-can-move-mountains)

## Catalog and release boundary

Frontend `src/data/englishMountainsExpansion.json` and API `assets/fillwords/en-ru.mountains-20261213.json` are byte-identical. The seed extends fresh installs additively; it does not overwrite existing authoritative server catalogs.

For an existing installation, obtain a fresh revisioned draft, merge additively, review, then use the normal save/publish flow when authorized:

~~~sh
node scripts/fillword-catalog.mjs merge current-draft.json assets/fillwords/en-ru.mountains-20261213.json mountains-draft.json
node scripts/fillword-catalog.mjs check mountains-draft.json
~~~

Work is confined to feature branches. No master merge, site deployment, live-catalog publication, production database writes or browser QA.

## Verification

- Baseline audit preserved all 1,740 previous meanings, 93 previous chapters and every previous expression topic file unchanged. Frontend/API packs are byte-identical; compact catalog: 302,799 UTF-8 bytes (850,000-byte limit).
- Existing content checks cover every new board and accepted answer, both peak meanings and all three pass meanings, while keeping expression cards out of puzzle word lists.
- API build, isolated Mongo catalog integration (HTTP, authorization, seed, concurrency, publication/restoration) and all three existing merge tests passed. The pre-existing duplicate expiresAt index warning remains.
- Real offline CLI merge preserved revisions 122/123, version/dirty metadata and an independent editor title edit, reproduced the additive seed, passed publication validation and was byte-idempotent on reimport. No server calls or production writes.
- 119 frontend tests across eight relevant suites passed, including 168 expansion boards and every accepted expression answer, dictionary/course separation, searchable reader navigation, independently saved practice and resumable dialogues. Existing reader tests used a 30-second CLI timeout; defaults were not changed.
- Targeted ESLint passed. No dependencies were installed or updated.
- Final sequential web/Android web-asset builds (including TypeScript) and size checks passed: main JS 399.12 KiB (web) / 395.51 KiB (Android), below the unchanged 400 KiB limit; main CSS 120.01 KiB, below 160 KiB. New topic, expression and both puzzle IDs were confirmed in both compiled profiles after the final editorial wording change. No APK, device or browser tests were run.

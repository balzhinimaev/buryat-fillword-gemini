# English hiking and navigation pack — 2026-12-12

## Scope

- **Поход и ориентирование** adds one B1 campaign chapter, one module and two six-word fillwords linked to textbook chapters 16 (conditionals) and 23 (collocations and phrasal verbs).
- 12 new meanings / 12 new spellings: trail, footpath, ridge, summit, ascent, descent; compass, rucksack, headlamp, waterproof, blister, campsite. Existing hike, tent, torch, slope, landmark and shelter are reused in explanations without duplicate cards.
- Six expressions: turn back, retrace your steps, lose your way, stick to, off the beaten track, out of the woods. One explanatory/reference section, an original six-turn bilingual dialogue, six gap questions and four situation/order questions. Explanations and translations remain Russian.
- Covers ascent/descent, ridge/summit, rucksack/backpack, headlamp/head torch, waterproof/water-resistant, blister versus dry callus, campsite usage, retrace our steps, lose/lost versus loose, stick to it and First Conditional. Off the beaten track describes a little-visited place, not an instruction to leave a marked path. Out of the woods is taught in an explicitly figurative project context, including not … yet. The accepted American variant off the beaten path is included in the answer key.
- Specialist vocabulary is optional enrichment, not a mandatory B1 list. A2/B1 guides link the topic. No UI, dependencies, Buryat/Czech data/progress or recorded-audio changes.

## Compatibility

Uses existing topic composition with stable new practice ID `en-23-hiking-navigation-expressions`. Twenty core vocabulary lessons, 28 textbook chapters, previous content and progress IDs remain intact. Dialogue reading is searchable/resumable self-directed practice and does not award scores or chapter completion. The new source module imports its model type only; content stays outside the nearly-full main entry bundle.

Resulting bundled content: 66 campaign chapters, 241 games, 1,416 single-word seed meanings, 336 expressions across 56 topics, 244 reading sections, 71 reference tables and 1,032 scored questions.

## Editorial references

Checked Cambridge public HTML definition blocks on 2026-12-12 after the readable extractor omitted definitions. Explanations, translations, exercises and dialogue are original.

- [retrace](https://dictionary.cambridge.org/dictionary/english/retrace), [lose your way](https://dictionary.cambridge.org/dictionary/english/lose-way), [turn back](https://dictionary.cambridge.org/dictionary/english/turn-back), [stick to](https://dictionary.cambridge.org/dictionary/english/stick-to).
- [off the beaten track](https://dictionary.cambridge.org/dictionary/english/off-the-beaten-track), [out of the woods](https://dictionary.cambridge.org/dictionary/english/out-of-the-woods).
- [ridge](https://dictionary.cambridge.org/dictionary/english/ridge), [ascent](https://dictionary.cambridge.org/dictionary/english/ascent), [descent](https://dictionary.cambridge.org/dictionary/english/descent), [rucksack](https://dictionary.cambridge.org/dictionary/english/rucksack), [headlamp](https://dictionary.cambridge.org/dictionary/english/headlamp), [blister](https://dictionary.cambridge.org/dictionary/english/blister).

## Catalog and release boundary

Frontend `src/data/englishHikingExpansion.json` and API `assets/fillwords/en-ru.hiking-20261212.json` are byte-identical. The seed extends fresh installs additively; it does not overwrite existing authoritative server catalogs.

For an existing installation, obtain a fresh revisioned draft, merge additively, review, then use the normal save/publish flow when authorized:

~~~sh
node scripts/fillword-catalog.mjs merge current-draft.json assets/fillwords/en-ru.hiking-20261212.json hiking-draft.json
node scripts/fillword-catalog.mjs check hiking-draft.json
~~~

Work is confined to feature branches. No master merge, site deployment, live-catalog publication, production database writes or browser QA.

## Verification

- All 61 checks passed across seven selected frontend suites, including generation of all 112 expansion boards, dictionary deduplication/course separation, non-game expression cards, searchable reader content and level navigation, independent practice progress, inline rule review and resumable dialogues. Every accepted expression-answer alternative is now checked, including track/path. Single worker with CLI timeout 30 seconds; project defaults unchanged.
- Targeted ESLint passed. A baseline comparison preserved all 1,404 old seed meanings, all 65 old campaign chapters and the previous expression source unchanged. Every new word and expression occurs in the linked explanation; client and server packs match byte for byte.
- API build, isolated Mongo catalog integration and all three existing merge tests passed. Actual offline CLI merge preserved fixture revisions 66/67, version/dirty metadata and an independent editor title edit, reproduced the additive seed, passed publication validation and was byte-idempotent on reimport. No server requests or production writes. The existing duplicate expiresAt index warning remains.
- TypeScript, sequential web and Android web-asset builds and size checks passed: main JS 399.12 KiB web / 395.51 KiB Android (400 KiB limit), CSS 120.01 KiB (160 KiB limit). No budgets were raised. No APK, device or browser tests were run.

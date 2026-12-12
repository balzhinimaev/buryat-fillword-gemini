# English smell and taste pack — 2026-12-12

## Scope

**Запахи и вкусы** adds one B1 campaign chapter, one module and two six-word fillwords linked to textbook chapter 10, where the full lesson lives.

- 12 new meanings / spellings: aroma, scent, odour, fragrance, stench, sniff; flavour, aftertaste, sour, pungent, fragrant, stale.
- Six expressions: give off, an acquired taste, make your mouth water, smell a rat, leave a bad taste in your mouth, turn your nose up at.
- Original Russian explanation, reference table, six-turn bilingual dialogue, six gap questions and four situation/order questions. Covers smell-word connotations and overlap, odour/odor and flavour/flavor, sensory adjective versus action verb, sour/bitter and savoury/salty, stale versus rotten/mouldy, literal aftertaste versus idiomatic impressions, irregular verbs, make + object + bare infinitive, and contempt versus neutral/polite refusal.
- Existing sweet/salty/bitter/savoury/bland cards are reused, not duplicated. B1/B2 guides link the reference. Specialist vocabulary and idioms are optional extension material, not a mandatory CEFR inventory.
- No UI, dependencies, Buryat/Czech data/progress or recorded-audio changes. The topic imports its model type only; content stays outside the nearly-full main entry bundle.

## Compatibility

Stable new practice ID: `en-10-taste-smell-expressions`. Twenty core vocabulary lessons, 28 textbook chapters, previous content and progress IDs stay intact. The dialogue is searchable/resumable self-directed practice without automatic pronunciation scoring or chapter-completion credit.

Resulting bundled content: 77 campaign chapters, 263 games, 1,548 seed meanings, 402 expressions across 67 topics, 266 reading sections, 82 reference tables and 1,142 scored questions.

## Editorial references

Checked all 18 Cambridge public HTML definition pages on 2026-12-12. Explanations, translations, dialogue and exercises are original.

- [aroma](https://dictionary.cambridge.org/dictionary/english/aroma)
- [scent](https://dictionary.cambridge.org/dictionary/english/scent)
- [odour](https://dictionary.cambridge.org/dictionary/english/odour)
- [fragrance](https://dictionary.cambridge.org/dictionary/english/fragrance)
- [stench](https://dictionary.cambridge.org/dictionary/english/stench)
- [flavour](https://dictionary.cambridge.org/dictionary/english/flavour)
- [aftertaste](https://dictionary.cambridge.org/dictionary/english/aftertaste)
- [sour](https://dictionary.cambridge.org/dictionary/english/sour)
- [pungent](https://dictionary.cambridge.org/dictionary/english/pungent)
- [fragrant](https://dictionary.cambridge.org/dictionary/english/fragrant)
- [stale](https://dictionary.cambridge.org/dictionary/english/stale)
- [sniff](https://dictionary.cambridge.org/dictionary/english/sniff)
- [give-off](https://dictionary.cambridge.org/dictionary/english/give-off)
- [acquired-taste](https://dictionary.cambridge.org/dictionary/english/acquired-taste)
- [make-your-mouth-water](https://dictionary.cambridge.org/dictionary/english/make-mouth-water?q=make-your-mouth-water)
- [smell-a-rat](https://dictionary.cambridge.org/dictionary/english/smell-a-rat)
- [leave-a-bad-taste-in-your-mouth](https://dictionary.cambridge.org/dictionary/english/leave-a-bad-taste-in-mouth)
- [turn-your-nose-up-at](https://dictionary.cambridge.org/dictionary/english/turn-nose-up-at?q=turn-your-nose-up-at)

## Catalog and release boundary

Frontend `src/data/englishTasteExpansion.json` and API `assets/fillwords/en-ru.taste-20261212.json` are byte-identical. The seed extends fresh installs additively; it does not overwrite existing authoritative server catalogs.

For an existing installation, obtain a fresh revisioned draft, merge additively, review, then use the normal save/publish flow when authorized:

~~~sh
node scripts/fillword-catalog.mjs merge current-draft.json assets/fillwords/en-ru.taste-20261212.json taste-draft.json
node scripts/fillword-catalog.mjs check taste-draft.json
~~~

Work is confined to feature branches. No master merge, site deployment, live-catalog publication, production database writes or browser QA.

## Verification

- Baseline audit preserved all 1,536 previous meanings, 76 previous chapters and the prior expression source unchanged. Twelve new spellings were absent from the previous seed and appear in the linked lesson. Client/server packs are byte-identical; compact catalog: 266276 UTF-8 bytes (850,000-byte limit).
- All 72 frontend checks across seven selected suites passed, including all 134 expansion boards, all accepted expression answers, dictionary/course separation, searchable reader navigation, independently saved practice and resumable dialogues. Used a 30-second CLI test timeout for the established reader test; no defaults changed.
- Targeted ESLint passed. API build, isolated Mongo catalog integration (HTTP, authorization, seed, concurrency, publication/restoration) and all three existing merge tests passed. The pre-existing duplicate expiresAt index warning remains.
- Real offline CLI merge preserved revisions 88/89, version/dirty metadata and an independent editor title edit, reproduced the additive seed, passed publication validation and was byte-idempotent on reimport. No server calls or production writes.
- TypeScript and sequential web/Android web-asset builds passed. Bundle checks passed: main JS 399.12 KiB (web) / 395.51 KiB (Android), below the unchanged 400 KiB limit; main CSS 120.01 KiB, below 160 KiB. No APK, device or browser tests were run. Diff whitespace check passed.

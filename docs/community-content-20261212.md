# English community support pack — 2026-12-12

## Scope

- **Благотворительность и взаимопомощь** adds one B1 campaign chapter, one module and two six-word fillwords linked to textbook chapters 23 (phrasal verbs), 24 (collocations) and 26 (idiomatic usage).
- 12 new meanings / 12 new spellings: charity, donation, donor, fundraiser, sponsor, pledge; proceeds, generosity, contribute, voluntary, community, appeal. Existing volunteer and donate are reused without duplicate cards.
- Six expressions: lend a hand, pitch in, raise money, for a good cause, pull together, go the extra mile. One explanatory/reference section, an original six-turn bilingual dialogue, six gap questions and four situation/order questions. Explanations and translations remain Russian.
- Covers charity as organization/activity, donor in charitable versus medical contexts, fundraiser as event/person, pledge versus received donation, plural proceeds and gross/net proceeds versus profit, voluntary contributions/work, contribute time/money, and appeal in context. Contrasts pull together with pull yourself together and raise money with incorrect rise money. Existing make a difference and do your bit are reviewed, not duplicated. Idioms include neutral alternatives and literal/figurative distinctions.
- Specialist vocabulary and idioms are optional enrichment, not a mandatory B1 list. A2/B1 guides link the topic. No UI, dependencies, Buryat/Czech data/progress or recorded-audio changes.

## Compatibility

Uses existing topic composition with stable new practice ID `en-24-community-support-expressions`. Twenty core vocabulary lessons, 28 textbook chapters, previous content and progress IDs remain intact. Dialogue reading is searchable/resumable self-directed practice and does not award scores or chapter completion. The new source module imports its model type only; content stays outside the nearly-full main entry bundle.

Resulting bundled content: 69 campaign chapters, 247 games, 1,452 single-word seed meanings, 354 expressions across 59 topics, 250 reading sections, 74 reference tables and 1,062 scored questions.

## Editorial references

Checked Cambridge public HTML definition blocks on 2026-12-12; readable extraction omitted the definitions, so the public HTML was inspected directly. Explanations, translations, exercises and dialogue are original.

- [charity](https://dictionary.cambridge.org/dictionary/english/charity), [donation](https://dictionary.cambridge.org/dictionary/english/donation), [donor](https://dictionary.cambridge.org/dictionary/english/donor), [fundraiser](https://dictionary.cambridge.org/dictionary/english/fundraiser), [sponsor](https://dictionary.cambridge.org/dictionary/english/sponsor), [pledge](https://dictionary.cambridge.org/dictionary/english/pledge).
- [proceeds](https://dictionary.cambridge.org/dictionary/english/proceeds), [generosity](https://dictionary.cambridge.org/dictionary/english/generosity), [contribute](https://dictionary.cambridge.org/dictionary/english/contribute), [voluntary](https://dictionary.cambridge.org/dictionary/english/voluntary), [community](https://dictionary.cambridge.org/dictionary/english/community), [appeal](https://dictionary.cambridge.org/dictionary/english/appeal).
- [lend a hand](https://dictionary.cambridge.org/dictionary/english/lend-a-hand), [pitch in](https://dictionary.cambridge.org/dictionary/english/pitch-in), [raise](https://dictionary.cambridge.org/dictionary/english/raise) (money sense), [cause](https://dictionary.cambridge.org/dictionary/english/cause) (socially valuable principle), [pull together](https://dictionary.cambridge.org/dictionary/english/pull-together), [go the extra mile](https://dictionary.cambridge.org/dictionary/english/go-the-extra-mile).

## Catalog and release boundary

Frontend `src/data/englishCommunityExpansion.json` and API `assets/fillwords/en-ru.community-20261212.json` are byte-identical. The seed extends fresh installs additively; it does not overwrite existing authoritative server catalogs.

For an existing installation, obtain a fresh revisioned draft, merge additively, review, then use the normal save/publish flow when authorized:

~~~sh
node scripts/fillword-catalog.mjs merge current-draft.json assets/fillwords/en-ru.community-20261212.json community-draft.json
node scripts/fillword-catalog.mjs check community-draft.json
~~~

Work is confined to feature branches. No master merge, site deployment, live-catalog publication, production database writes or browser QA.

## Verification

- All 64 checks passed across seven selected frontend suites. Coverage includes generation of all 118 expansion boards, all accepted expression answers, dictionary deduplication and course separation, searchable reading and navigation, independently saved practice results, inline rule review and resumable dialogues. Used a single worker and a 30-second CLI test timeout; project defaults unchanged.
- Targeted ESLint passed. Baseline comparison preserved all 1,440 old seed meanings, all 68 old campaign chapters and the previous expression source unchanged. Every new word is explained in the linked lesson. Client/server packs are byte-identical and all 12 new spellings are absent from the previous seed.
- API build, isolated Mongo catalog integration and all three existing merge tests passed. Real offline CLI merge preserved fixture revisions 72/73, version/dirty metadata and an independent editor title edit, reproduced the seed, passed publication validation and was byte-idempotent on reimport. No server requests or production writes. The existing duplicate expiresAt index warning remains.
- TypeScript, sequential web and Android web-asset builds and size checks passed: main JS 399.12 KiB web / 395.51 KiB Android (400 KiB limit), CSS 120.01 KiB (160 KiB limit). No budgets were raised. No APK, device or browser tests were run.

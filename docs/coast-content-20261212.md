# English coast and seaside pack — 2026-12-12

## Scope

- **Море и побережье** adds one B1 campaign chapter, one module and two six-word fillwords linked to textbook chapters 23 (collocations and phrasal verbs) and 26 (idiomatic usage).
- 12 new meanings / 12 new spellings: coast, shore, cliff, pebble, tide, current; harbour, pier, lighthouse, lifeboat, seaweed, seashell. Existing sand is reused without a duplicate card.
- Six expressions: high tide, low tide, wash ashore, in the same boat, make waves, plain sailing. One explanatory/reference section, an original six-turn bilingual dialogue, six gap questions and four situation/order questions. Explanations and translations remain Russian.
- Covers coast versus shore/beach, tide versus current, high/low water versus coming in/going out, countable pebble/seashell versus uncountable sand/seaweed, harbour/harbor, pier uses, lifeboat versus life jacket, wash ashore and optional passive, and three figurative expressions. Make waves does not guarantee praise or success; not all plain sailing preserves the negative meaning. The accepted American variant smooth sailing is included in the answer key. Existing a drop in the ocean is not duplicated.
- Specialist vocabulary and idioms are optional enrichment, not a mandatory B1 list. A2/B1 guides link the topic. No UI, dependencies, Buryat/Czech data/progress or recorded-audio changes.

## Compatibility

Uses existing topic composition with stable new practice ID `en-23-coast-seaside-expressions`. Twenty core vocabulary lessons, 28 textbook chapters, previous content and progress IDs remain intact. Dialogue reading is searchable/resumable self-directed practice and does not award scores or chapter completion. The new source module imports its model type only; content stays outside the nearly-full main entry bundle.

Resulting bundled content: 67 campaign chapters, 243 games, 1,428 single-word seed meanings, 342 expressions across 57 topics, 246 reading sections, 72 reference tables and 1,042 scored questions.

## Editorial references

Checked Cambridge public HTML definition blocks on 2026-12-12. Explanations, translations, exercises and dialogue are original.

- [high tide](https://dictionary.cambridge.org/dictionary/english/high-tide), [low tide](https://dictionary.cambridge.org/dictionary/english/low-tide), [wash](https://dictionary.cambridge.org/dictionary/english/wash) (water movement / carrying ashore sense).
- [in the same boat](https://dictionary.cambridge.org/dictionary/english/same-boat), [make waves](https://dictionary.cambridge.org/dictionary/english/make-waves), [plain sailing](https://dictionary.cambridge.org/dictionary/english/plain-sailing).
- [shore](https://dictionary.cambridge.org/dictionary/english/shore), [coast](https://dictionary.cambridge.org/dictionary/english/coast), [tide](https://dictionary.cambridge.org/dictionary/english/tide), [current](https://dictionary.cambridge.org/dictionary/english/current), [harbour](https://dictionary.cambridge.org/dictionary/english/harbour), [lifeboat](https://dictionary.cambridge.org/dictionary/english/lifeboat).

## Catalog and release boundary

Frontend `src/data/englishCoastExpansion.json` and API `assets/fillwords/en-ru.coast-20261212.json` are byte-identical. The seed extends fresh installs additively; it does not overwrite existing authoritative server catalogs.

For an existing installation, obtain a fresh revisioned draft, merge additively, review, then use the normal save/publish flow when authorized:

~~~sh
node scripts/fillword-catalog.mjs merge current-draft.json assets/fillwords/en-ru.coast-20261212.json coast-draft.json
node scripts/fillword-catalog.mjs check coast-draft.json
~~~

Work is confined to feature branches. No master merge, site deployment, live-catalog publication, production database writes or browser QA.

## Verification

- All 66 checks passed across seven selected frontend suites, including generation of all 114 expansion boards, dictionary deduplication/course separation, non-game expression cards, searchable reader content and navigation, independent practice progress, inline rule review and resumable dialogues. Every accepted expression-answer alternative is checked, including plain/smooth. Single worker with CLI timeout 30 seconds; project defaults unchanged.
- Targeted ESLint passed. A baseline comparison preserved all 1,416 old seed meanings, all 66 old campaign chapters and the previous expression source unchanged. Every new word and expression occurs in the linked explanation; client and server packs match byte for byte.
- API build, isolated Mongo catalog integration and all three existing merge tests passed. Actual offline CLI merge preserved fixture revisions 68/69, version/dirty metadata and an independent editor title edit, reproduced the additive seed, passed publication validation and was byte-idempotent on reimport. No server requests or production writes. The existing duplicate expiresAt index warning remains.
- TypeScript, sequential web and Android web-asset builds and size checks passed: main JS 399.12 KiB web / 395.51 KiB Android (400 KiB limit), CSS 120.01 KiB (160 KiB limit). No budgets were raised. No APK, device or browser tests were run.

# English orchard and fruit pack — 2026-12-13

## Scope

**Сад, урожай и плоды** adds a B1 campaign chapter, one module linked to textbook chapter 23, and two six-word fillwords.

- 12 new meanings / 10 new spellings: orchard, vineyard, harvest (noun), crop (noun), apricot, peach, unripe, pulp, pip, stone (fruit), rind, bunch. Existing harvest/crop verb meanings remain intact. Ripe, peel, plum, pear, cherry and grape are reused in explanations without duplicate cards.
- Six expressions: cherry-pick, sour grapes, the apple of your eye, low-hanging fruit, upset the applecart, go pear-shaped. Existing bear fruit and reap the rewards are retained in the earlier garden topic, not duplicated.
- Original Russian lesson, reference table, six-turn bilingual dialogue, six gap questions and four applied questions. Covers harvest/crop overlap, orchard/garden, countability, bunches/peaches, stone/pit versus pip/seed, peel/rind/skin overlap and fruit ripeness without a misleading colour rule.
- Explains cherry-pick as a hyphenated single verb, not a separable phrasal verb; selective evidence versus selection generally; the inferred and potentially accusatory motive in sour grapes; changing possessives in the apple-of-eye idiom; low-hanging fruit as easy, not necessarily important; upset/upsetting and disruption versus upsetting a person; and BrE informal go pear-shaped with went/gone.
- Dialogue comprehension checks the reason for changed plans. Applied questions distinguish fruit parts, easy gains from priority, and cause-versus-outcome idiom word order.
- B1/B2 guides link the reference. Optional enrichment, not a mandatory CEFR inventory. No UI, dependencies, Buryat/Czech data/progress or recorded-audio changes. Type-only topic import keeps the lesson out of the near-full entry bundle.

## Compatibility

Stable new practice ID: `en-23-orchard-fruit-expressions`. Twenty core vocabulary lessons, 28 textbook chapters, previous content and progress IDs stay intact. The dialogue remains searchable/resumable self-directed practice without pronunciation scoring or chapter-completion credit.

Resulting bundled content: 92 campaign chapters, 293 games, 1,728 seed meanings, 492 expressions across 82 topics, 296 reading sections, 97 reference tables and 1,292 scored questions.

## Editorial references

Checked definition blocks on these 18 public Cambridge pages on 2026-12-13. Explanations, translations, dialogue and exercises are original. The apple-of-eye URL redirected to its canonical entry. Harvest and crop have overlapping noun meanings; existing verb cards are retained. The pack deliberately teaches fruit-specific pulp/stone/rind meanings, not every dictionary sense.

- [orchard](https://dictionary.cambridge.org/dictionary/english/orchard)
- [vineyard](https://dictionary.cambridge.org/dictionary/english/vineyard)
- [harvest](https://dictionary.cambridge.org/dictionary/english/harvest)
- [crop](https://dictionary.cambridge.org/dictionary/english/crop)
- [apricot](https://dictionary.cambridge.org/dictionary/english/apricot)
- [peach](https://dictionary.cambridge.org/dictionary/english/peach)
- [unripe](https://dictionary.cambridge.org/dictionary/english/unripe)
- [pulp](https://dictionary.cambridge.org/dictionary/english/pulp)
- [pip](https://dictionary.cambridge.org/dictionary/english/pip)
- [stone](https://dictionary.cambridge.org/dictionary/english/stone)
- [rind](https://dictionary.cambridge.org/dictionary/english/rind)
- [bunch](https://dictionary.cambridge.org/dictionary/english/bunch)
- [cherry pick](https://dictionary.cambridge.org/dictionary/english/cherry-pick)
- [sour grapes](https://dictionary.cambridge.org/dictionary/english/sour-grapes)
- [the apple of eye](https://dictionary.cambridge.org/dictionary/english/apple-of-eye?q=the-apple-of-eye)
- [low hanging fruit](https://dictionary.cambridge.org/dictionary/english/low-hanging-fruit)
- [applecart / upset the applecart](https://dictionary.cambridge.org/dictionary/english/applecart)
- [go pear shaped](https://dictionary.cambridge.org/dictionary/english/go-pear-shaped)

## Catalog and release boundary

Frontend `src/data/englishOrchardExpansion.json` and API `assets/fillwords/en-ru.orchard-20261213.json` are byte-identical. The seed extends fresh installs additively; it does not overwrite existing authoritative server catalogs.

For an existing installation, obtain a fresh revisioned draft, merge additively, review, then use the normal save/publish flow when authorized:

~~~sh
node scripts/fillword-catalog.mjs merge current-draft.json assets/fillwords/en-ru.orchard-20261213.json orchard-draft.json
node scripts/fillword-catalog.mjs check orchard-draft.json
~~~

Work is confined to feature branches. No master merge, site deployment, live-catalog publication, production database writes or browser QA.

## Verification

- Baseline audit preserved all 1,716 previous meanings, 91 previous chapters and every previous expression topic file unchanged. Twelve new meanings include ten spellings absent from the seed. Client/server packs are byte-identical; compact catalog: 298,223 UTF-8 bytes (850,000-byte limit).
- Targeted ESLint and diff whitespace checks passed. The expansion test also protects both old verb and new noun senses of crop/harvest and checks that expression cards are not puzzle words.
- 101 frontend tests across eight relevant suites passed in aggregate, including 164 expansion boards, all accepted expression answers, dictionary/course separation, searchable reader navigation, independently saved practice and resumable dialogues. The first run detected an existing reap-the-rewards expression; it was replaced with upset the applecart, and all 61 content tests then passed, including applecart/apple cart answer variants. The other seven suites passed unchanged. Existing reader tests used a 30-second CLI timeout; defaults were not changed.
- API build, isolated Mongo catalog integration (HTTP, authorization, seed, concurrency, publication/restoration) and all three existing merge tests passed. The pre-existing duplicate expiresAt index warning remains.
- Real offline CLI merge preserved revisions 118/119, version/dirty metadata and an independent editor title edit, reproduced the additive seed, passed publication validation and was byte-idempotent on reimport. No server calls or production writes.
- Final sequential web/Android web-asset builds (including TypeScript) and size checks passed after the idiom correction: main JS 399.12 KiB (web) / 395.51 KiB (Android), below the unchanged 400 KiB limit; main CSS 120.01 KiB, below 160 KiB. Corrected expression, topic and puzzle IDs were confirmed in both compiled profiles; the duplicate expression ID is absent. No APK, device or browser tests were run.

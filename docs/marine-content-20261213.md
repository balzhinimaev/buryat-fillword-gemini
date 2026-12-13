# English marine life pack — 2026-12-13

## Scope

**Морские животные** adds one B1 campaign chapter, one module and two six-word fillwords linked to textbook chapter 23.

- 12 new meanings, 11 new spellings: shark, whale, dolphin, seal (animal), octopus, jellyfish, crab, lobster, coral, reef, fin, gill. The existing postal verb seal remains unchanged.
- Six expressions: a fish out of water, fish for compliments, clam up, have a whale of a time, a red herring, a big fish in a small pond.
- Original Russian explanation, reference table, six-turn bilingual dialogue, six gap questions and four situation/order questions. Covers articles, animal/food countability, octopuses, jellyfish agreement, coral senses, gill pronunciation, habitual versus observed actions, phrasal-verb syntax and idiom register.
- Distinguishes fish from marine mammals, fins from gills, and literal animal names from figurative meanings. Explains that not every reef is coral, red herring does not necessarily imply deliberate deception, and whale of a time does not imply seeing a whale.
- Dialogue asks the learner to correct a translation, prioritise missing labels over poster colour and prepare a first guided tour. The order question requires both articles in a whale of a time. The dictionary check retains both meanings of seal.
- B1/B2 guides link the reference. Optional enrichment, not a mandatory CEFR inventory. No UI, dependency, Buryat/Czech data/progress or recorded-audio changes. A type-only topic import keeps the lesson out of the near-full entry bundle.

## Compatibility

Stable new practice ID: `en-23-marine-life-expressions`. Twenty core vocabulary lessons, 28 textbook chapters, previous content and progress IDs stay intact. The dialogue is searchable/resumable self-directed practice without pronunciation scoring or chapter-completion credit.

Resulting bundled content: 89 campaign chapters, 287 games, 1,692 seed meanings, 474 expressions across 79 topics, 290 reading sections, 94 reference tables and 1,262 scored questions.

## Editorial references

Checked definitions on these 18 public Cambridge pages on 2026-12-13. Explanations, translations, dialogue and exercises are original. Initial article-prefixed idiom URLs redirected to the canonical entries below; fish for includes both literal fishing and indirect requests.

- [shark](https://dictionary.cambridge.org/dictionary/english/shark)
- [whale](https://dictionary.cambridge.org/dictionary/english/whale)
- [dolphin](https://dictionary.cambridge.org/dictionary/english/dolphin)
- [seal](https://dictionary.cambridge.org/dictionary/english/seal)
- [octopus](https://dictionary.cambridge.org/dictionary/english/octopus)
- [jellyfish](https://dictionary.cambridge.org/dictionary/english/jellyfish)
- [crab](https://dictionary.cambridge.org/dictionary/english/crab)
- [lobster](https://dictionary.cambridge.org/dictionary/english/lobster)
- [coral](https://dictionary.cambridge.org/dictionary/english/coral)
- [reef](https://dictionary.cambridge.org/dictionary/english/reef)
- [fin](https://dictionary.cambridge.org/dictionary/english/fin)
- [gill](https://dictionary.cambridge.org/dictionary/english/gill)
- [fish out of water](https://dictionary.cambridge.org/dictionary/english/fish-out-of-water)
- [fish for](https://dictionary.cambridge.org/dictionary/english/fish-for)
- [clam up](https://dictionary.cambridge.org/dictionary/english/clam-up)
- [have a whale of a time](https://dictionary.cambridge.org/dictionary/english/have-a-whale-of-a-time)
- [red herring](https://dictionary.cambridge.org/dictionary/english/red-herring)
- [big fish in a small pond](https://dictionary.cambridge.org/dictionary/english/big-fish-in-a-small-pond)

## Catalog and release boundary

Frontend `src/data/englishMarineExpansion.json` and API `assets/fillwords/en-ru.marine-20261213.json` are byte-identical. The seed extends fresh installs additively; it does not overwrite existing authoritative server catalogs.

For an existing installation, obtain a fresh revisioned draft, merge additively, review, then use the normal save/publish flow when authorized:

~~~sh
node scripts/fillword-catalog.mjs merge current-draft.json assets/fillwords/en-ru.marine-20261213.json marine-draft.json
node scripts/fillword-catalog.mjs check marine-draft.json
~~~

Work is confined to feature branches. No master merge, site deployment, live-catalog publication, production database writes or browser QA.

## Verification

- Baseline audit preserved all 1,680 previous meanings, 88 previous chapters and every previous expression topic file unchanged. Twelve new meanings include eleven previously absent spellings plus the animal sense of seal. All new words and six expressions occur in the lesson body. Client/server packs are byte-identical; compact catalog: 291,868 UTF-8 bytes (850,000-byte limit).
- Targeted ESLint and diff whitespace checks passed.
- API build, isolated Mongo catalog integration (HTTP, authorization, seed, concurrency, publication/restoration) and all three existing merge tests passed. The pre-existing duplicate expiresAt index warning remains.
- Real offline CLI merge preserved revisions 112/113, version/dirty metadata and an independent editor title edit, reproduced the additive seed, passed publication validation and was byte-idempotent on reimport. No server calls or production writes.
- All 114 targeted frontend tests across eight suites passed, including all 158 expansion boards, all accepted expression answers, dictionary/course separation, searchable reader navigation, independently saved practice and resumable dialogues. Existing reader tests used a 30-second CLI timeout; defaults were not changed.
- TypeScript and sequential web/Android web-asset builds passed. Size checks: main JS 399.12 KiB (web) / 395.51 KiB (Android), below the unchanged 400 KiB limit; main CSS 120.01 KiB, below 160 KiB. New topic, expression and puzzle IDs confirmed in both compiled profiles. No APK, device or browser tests were run.

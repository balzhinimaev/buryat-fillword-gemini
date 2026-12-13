# English mammals and wildlife pack — 2026-12-13

## Scope

**Млекопитающие и их повадки** adds one B1 campaign chapter, one module and two six-word fillwords linked to textbook chapter 23.

- 12 new meanings / spellings: fox, wolf, deer, hedgehog, squirrel, otter, mammal, paw, fur, den, burrow, hibernate.
- Six expressions: cry wolf, wolf down, squirrel away, a lone wolf, let sleeping dogs lie, the elephant in the room.
- Original Russian explanation, reference table, six-turn bilingual dialogue, six gap questions and four situation/order questions. Covers irregular plurals and agreement, articles, fur countability, paw/hoof and den/burrow distinctions, habitual versus observed actions, separable phrasal verbs and literal/figurative meanings.
- Explains that not all mammals hibernate or bear live young, and that a burrow can serve as a den. Uses European hedgehogs as the specific hibernation example. Reuses acorn, river and rabbit in context without duplicate cards.
- Contrasts an old settled dispute with a current funding problem in the dialogue; checks interpretation rather than just copying an idiom. A lone wolf is not assumed to be lonely. Cry wolf does not mean every request for help is false. Includes British/American squirrelled/squirreled spellings and a neutral paraphrase for informal wolf down.
- B1/B2 guides link the reference. Optional enrichment, not a mandatory CEFR inventory. No UI, dependency, Buryat/Czech data/progress or recorded-audio changes. Type-only topic import keeps the lesson out of the near-full entry bundle.

## Compatibility

Stable new practice ID: `en-23-mammals-wildlife-expressions`. Twenty core vocabulary lessons, 28 textbook chapters, previous content and progress IDs stay intact. The dialogue is searchable/resumable self-directed practice without pronunciation scoring or chapter-completion credit.

Resulting bundled content: 88 campaign chapters, 285 games, 1,680 seed meanings, 468 expressions across 78 topics, 288 reading sections, 93 reference tables and 1,252 scored questions.

## Editorial references

Checked definitions on these 17 public Cambridge pages on 2026-12-13. Explanations, translations, dialogue and exercises are original. The guessed wolf-down URL redirected to the dictionary homepage; the wolf entry was then checked for its verb definition and examples with down, including both noun placements.

- [fox](https://dictionary.cambridge.org/dictionary/english/fox)
- [wolf](https://dictionary.cambridge.org/dictionary/english/wolf)
- [deer](https://dictionary.cambridge.org/dictionary/english/deer)
- [hedgehog](https://dictionary.cambridge.org/dictionary/english/hedgehog)
- [squirrel](https://dictionary.cambridge.org/dictionary/english/squirrel)
- [otter](https://dictionary.cambridge.org/dictionary/english/otter)
- [mammal](https://dictionary.cambridge.org/dictionary/english/mammal)
- [paw](https://dictionary.cambridge.org/dictionary/english/paw)
- [fur](https://dictionary.cambridge.org/dictionary/english/fur)
- [den](https://dictionary.cambridge.org/dictionary/english/den)
- [burrow](https://dictionary.cambridge.org/dictionary/english/burrow)
- [hibernate](https://dictionary.cambridge.org/dictionary/english/hibernate)
- [cry wolf](https://dictionary.cambridge.org/dictionary/english/cry-wolf)
- [squirrel away](https://dictionary.cambridge.org/dictionary/english/squirrel-away)
- [lone wolf](https://dictionary.cambridge.org/dictionary/english/lone-wolf)
- [let sleeping dogs lie](https://dictionary.cambridge.org/dictionary/english/let-sleeping-dogs-lie)
- [elephant in the room](https://dictionary.cambridge.org/dictionary/english/elephant-in-the-room)

## Catalog and release boundary

Frontend `src/data/englishMammalsExpansion.json` and API `assets/fillwords/en-ru.mammals-20261213.json` are byte-identical. The seed extends fresh installs additively; it does not overwrite existing authoritative server catalogs.

For an existing installation, obtain a fresh revisioned draft, merge additively, review, then use the normal save/publish flow when authorized:

~~~sh
node scripts/fillword-catalog.mjs merge current-draft.json assets/fillwords/en-ru.mammals-20261213.json mammals-draft.json
node scripts/fillword-catalog.mjs check mammals-draft.json
~~~

Work is confined to feature branches. No master merge, site deployment, live-catalog publication, production database writes or browser QA.

## Verification

- Baseline audit preserved all 1,668 previous meanings, 87 previous chapters and every previous expression topic file unchanged. The twelve new spellings were absent from the previous seed. All new words and six expressions occur in the lesson body. Client/server packs are byte-identical; compact catalog: 289,919 UTF-8 bytes (850,000-byte limit).
- Targeted ESLint and diff whitespace checks passed.
- All 102 frontend tests across eight suites passed, including all 156 expansion boards, all accepted expression answers, dictionary/course separation, searchable reader navigation, independently saved practice and resumable dialogues. Existing reader tests used a 30-second CLI timeout; defaults were not changed.
- API build, isolated Mongo catalog integration (HTTP, authorization, seed, concurrency, publication/restoration) and all three existing merge tests passed. The pre-existing duplicate expiresAt index warning remains.
- Real offline CLI merge preserved revisions 110/111, version/dirty metadata and an independent editor title edit, reproduced the additive seed, passed publication validation and was byte-idempotent on reimport. No server calls or production writes.
- TypeScript and sequential web/Android web-asset builds passed. Size checks: main JS 399.12 KiB (web) / 395.51 KiB (Android), below the unchanged 400 KiB limit; main CSS 120.01 KiB, below 160 KiB. New topic and expression IDs confirmed in both compiled profiles. No APK, device or browser tests were run.

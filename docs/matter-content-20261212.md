# English matter and changes pack — 2026-12-12

## Scope

**Вещества и их превращения** adds one B1 campaign chapter, one module and two six-word fillwords linked to textbook chapter 23 (phrasal verbs).

- 12 new meanings / spellings: solid, liquid, gas, melt, dissolve, mixture, evaporate, condense, vapour, droplet, crystal, particle.
- Six expressions: turn into, dry up, boil down to, go up in smoke, in hot water, the tip of the iceberg. The water/ice gap accepts both into and to, with an explicit usage note.
- Original Russian explanation, reference table, six-turn bilingual dialogue, six gap questions and four situation/order questions. Covers noun/adjective use, gases spelling, countability, British vapour/American vapor, melting versus dissolving, evaporation versus boiling, condensation direction, scientific versus everyday senses and literal versus figurative expressions. Contrasts intransitive boil down to with transitive boil something down.
- Existing freeze, boil and a drop in the ocean are reused without duplicate cards. B1/B2 guides link the reference. Optional enrichment, not a mandatory CEFR inventory.
- No UI, dependency, Buryat/Czech data/progress or recorded-audio changes. Type-only topic import keeps the lesson out of the near-full entry bundle.

## Compatibility

Stable new practice ID: `en-23-matter-changes-expressions`. Twenty core vocabulary lessons, 28 textbook chapters, all previous content and progress IDs stay intact. The dialogue is searchable/resumable self-directed practice without pronunciation scoring or chapter-completion credit.

Resulting bundled content: 84 campaign chapters, 277 games, 1,632 seed meanings, 444 expressions across 74 topics, 280 reading sections, 89 reference tables and 1,212 scored questions.

## Editorial references

Checked definitions and relevant usage on these 18 public Cambridge pages on 2026-12-12. Explanations, translations, dialogue and exercises are original. Scientific descriptions distinguish the specific physical processes; broader everyday meanings of melt/vapour do not define those processes precisely. No claim is made that every item is required at B1.

- [solid](https://dictionary.cambridge.org/dictionary/english/solid)
- [liquid](https://dictionary.cambridge.org/dictionary/english/liquid)
- [gas](https://dictionary.cambridge.org/dictionary/english/gas)
- [melt](https://dictionary.cambridge.org/dictionary/english/melt)
- [dissolve](https://dictionary.cambridge.org/dictionary/english/dissolve)
- [evaporate](https://dictionary.cambridge.org/dictionary/english/evaporate)
- [condense](https://dictionary.cambridge.org/dictionary/english/condense)
- [vapour](https://dictionary.cambridge.org/dictionary/english/vapour)
- [droplet](https://dictionary.cambridge.org/dictionary/english/droplet)
- [crystal](https://dictionary.cambridge.org/dictionary/english/crystal)
- [mixture](https://dictionary.cambridge.org/dictionary/english/mixture)
- [particle](https://dictionary.cambridge.org/dictionary/english/particle)
- [turn into](https://dictionary.cambridge.org/dictionary/english/turn-into)
- [dry up](https://dictionary.cambridge.org/dictionary/english/dry-up)
- [boil down to](https://dictionary.cambridge.org/dictionary/english/boil-down-to)
- [go up in smoke](https://dictionary.cambridge.org/dictionary/english/go-up-in-smoke)
- [in hot water](https://dictionary.cambridge.org/dictionary/english/in-hot-water)
- [the tip of the iceberg](https://dictionary.cambridge.org/dictionary/english/the-tip-of-the-iceberg)

## Catalog and release boundary

Frontend `src/data/englishMatterExpansion.json` and API `assets/fillwords/en-ru.matter-20261212.json` are byte-identical. The seed extends fresh installs additively; it does not overwrite existing authoritative server catalogs.

For an existing installation, obtain a fresh revisioned draft, merge additively, review, then use the normal save/publish flow when authorized:

~~~sh
node scripts/fillword-catalog.mjs merge current-draft.json assets/fillwords/en-ru.matter-20261212.json matter-draft.json
node scripts/fillword-catalog.mjs check matter-draft.json
~~~

Work is confined to feature branches. No master merge, site deployment, live-catalog publication, production database writes or browser QA.

## Verification

- Baseline audit preserved all 1,620 previous meanings, 83 previous chapters and the previous expression source unchanged. All twelve new spellings were absent from the previous seed and appear in the decoded lesson text. Client/server packs are byte-identical; compact catalog: 281,762 UTF-8 bytes (850,000-byte limit).
- Targeted ESLint and diff whitespace checks passed.
- All 94 frontend checks across seven suites passed, including all 148 expansion boards, all accepted expression answers, dictionary/course separation, searchable reader navigation, independently saved practice and resumable dialogues. Existing reader tests used a 30-second CLI timeout; defaults were not changed.
- After refining the explanation of transitive boil something down, the physical meaning of vapour and the alternative crystal meaning, all 53 content checks passed again. Targeted ESLint passed on the final source.
- API build, isolated Mongo catalog integration (HTTP, authorization, seed, concurrency, publication/restoration) and all three existing merge tests passed. The pre-existing duplicate expiresAt index warning remains.
- Real offline CLI merge preserved revisions 102/103, version/dirty metadata and an independent editor title edit, reproduced the additive seed, passed publication validation and was byte-idempotent on reimport. No server calls or production writes.
- TypeScript and sequential web/Android web-asset builds passed. Final size checks: main JS 399.12 KiB (web) / 395.51 KiB (Android), below the unchanged 400 KiB limit; main CSS 120.01 KiB, below 160 KiB. Both compiled profiles include the new topic. No APK, device or browser tests were run.

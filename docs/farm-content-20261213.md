# English farm and rural-life pack — 2026-12-13

## Scope

**Ферма и сельская жизнь** adds a B1 campaign chapter, one module linked to textbook chapter 23, and two six-word fillwords.

- 12 new meanings and spellings: calf, foal, lamb, donkey, bull, piglet, rooster, barn, pasture, farm, hay, livestock. Existing sheep, goat and hen are reused in the explanations, without duplicate cards.
- Six expressions: hold your horses, the black sheep, till the cows come home, make hay while the sun shines, don't count your chickens before they hatch, plough through.
- Original Russian explanation, reference table, six-turn bilingual dialogue, six gap questions and four situation/order questions. Covers calf/calves, sheep agreement, donkeys, hay/livestock countability, lamb as animal versus meat, on a farm, variable barn uses, pasture senses, rooster regional usage and BrE/AmE plough/plow.
- Separates a family's negative judgement in the black-sheep idiom from a neutral description of individuality. Contrasts taking a present opportunity with assuming an uncertain future success. Explains nonseparable plough through it, till/until variants, irregular hold/held and make/made, and the variant before they're hatched. The till gap accepts both till and until.
- Dialogue comprehension checks the reason for waiting at a closed gate. Applied questions check animal plurals, appropriate idiom choice and phrasal-verb word order.
- B1/B2 guides link the reference. Optional enrichment, not a mandatory CEFR inventory. No UI, dependency, Buryat/Czech data/progress or recorded-audio changes. A type-only topic import keeps the lesson out of the near-full entry bundle.

## Compatibility

Stable new practice ID: `en-23-farm-rural-life-expressions`. Twenty core vocabulary lessons, 28 textbook chapters, previous content and progress IDs stay intact. The dialogue remains searchable/resumable self-directed practice without pronunciation scoring or chapter-completion credit.

Resulting bundled content: 91 campaign chapters, 291 games, 1,716 seed meanings, 486 expressions across 81 topics, 294 reading sections, 96 reference tables and 1,282 scored questions.

## Editorial references

Checked definitions on these 18 public Cambridge pages on 2026-12-13. Explanations, translations, dialogue and exercises are original. The cows entry redirected to the canonical till/until URL. Livestock includes poultry; calf and bull have wider animal senses, and lamb also has an uncountable food sense. The dictionary pack explicitly teaches the farm-animal meanings.

- [calf](https://dictionary.cambridge.org/dictionary/english/calf)
- [foal](https://dictionary.cambridge.org/dictionary/english/foal)
- [lamb](https://dictionary.cambridge.org/dictionary/english/lamb)
- [donkey](https://dictionary.cambridge.org/dictionary/english/donkey)
- [bull](https://dictionary.cambridge.org/dictionary/english/bull)
- [rooster](https://dictionary.cambridge.org/dictionary/english/rooster)
- [piglet](https://dictionary.cambridge.org/dictionary/english/piglet)
- [barn](https://dictionary.cambridge.org/dictionary/english/barn)
- [pasture](https://dictionary.cambridge.org/dictionary/english/pasture)
- [farm](https://dictionary.cambridge.org/dictionary/english/farm)
- [hay](https://dictionary.cambridge.org/dictionary/english/hay)
- [livestock](https://dictionary.cambridge.org/dictionary/english/livestock)
- [hold horses](https://dictionary.cambridge.org/dictionary/english/hold-horses)
- [black sheep](https://dictionary.cambridge.org/dictionary/english/black-sheep)
- [till until the cows come home](https://dictionary.cambridge.org/dictionary/english/till-until-the-cows-come-home)
- [make hay while the sun shines](https://dictionary.cambridge.org/dictionary/english/make-hay-while-the-sun-shines)
- [don t count your chickens before they hatch](https://dictionary.cambridge.org/dictionary/english/don-t-count-your-chickens-before-they-hatch)
- [plough through](https://dictionary.cambridge.org/dictionary/english/plough-through)

## Catalog and release boundary

Frontend `src/data/englishFarmExpansion.json` and API `assets/fillwords/en-ru.farm-20261213.json` are byte-identical. The seed extends fresh installs additively; it does not overwrite existing authoritative server catalogs.

For an existing installation, obtain a fresh revisioned draft, merge additively, review, then use the normal save/publish flow when authorized:

~~~sh
node scripts/fillword-catalog.mjs merge current-draft.json assets/fillwords/en-ru.farm-20261213.json farm-draft.json
node scripts/fillword-catalog.mjs check farm-draft.json
~~~

Work is confined to feature branches. No master merge, site deployment, live-catalog publication, production database writes or browser QA.

## Verification

- Baseline audit preserved all 1,704 previous meanings, 90 previous chapters and every previous expression topic file unchanged. All twelve new spellings were absent from the seed. All words and six expression names occur in the lesson body. Client/server packs are byte-identical; compact catalog: 295,993 UTF-8 bytes (850,000-byte limit).
- Targeted ESLint, TypeScript and diff whitespace checks passed.
- All 116 frontend tests across eight relevant suites passed, including all 162 expansion boards, all accepted expression answers, dictionary/course separation, searchable reader navigation, independently saved practice and resumable dialogues. Existing reader tests used a 30-second CLI timeout; defaults were not changed.
- API build, isolated Mongo catalog integration (HTTP, authorization, seed, concurrency, publication/restoration) and all three existing merge tests passed. The pre-existing duplicate expiresAt index warning remains.
- Real offline CLI merge preserved revisions 116/117, version/dirty metadata and an independent editor title edit, reproduced the additive seed, passed publication validation and was byte-idempotent on reimport. No server calls or production writes.
- Sequential web/Android web-asset builds and size checks passed: main JS 399.12 KiB (web) / 395.51 KiB (Android), below the unchanged 400 KiB limit; main CSS 120.01 KiB, below 160 KiB. New topic, expression and puzzle IDs were confirmed in both compiled profiles. No APK, device or browser tests were run.

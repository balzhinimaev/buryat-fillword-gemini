# English electricity and energy pack — 2026-12-13

## Scope

**Электричество и энергия** adds a B1 campaign chapter, a module linked to textbook chapter 23, and two six-word fillwords.

- 12 meanings / 11 new spellings: plug, fuse, circuit, wire, current (electricity sense), voltage, electricity, electric, solar, turbine, generator, watt. The water-current sense stays intact; existing socket, battery, charger and renewable are reused without new cards.
- Six expressions: charge up, run on, blow a fuse, pull the plug, recharge your batteries, a live wire. Existing plug in and switch off are not duplicated.
- Original Russian lesson, reference table, six-turn bilingual dialogue, six gap questions and four applied questions. Covers countability, current versus voltage, watts as power rather than energy, turbine versus generator, electric/electrical collocations, charge it up, run on them and irregular verbs.
- Distinguishes literal and figurative fuse/live wire/batteries, the two pronunciations of live, person-dependent possessives, and pull the plug (stop support/activity) versus put on ice (postpone). Charge up does not promise a full charge; solar does not imply nighttime operation without stored energy or another power source.
- Applied questions check dialogue comprehension, the energy source of the radio, why the project stopped, literal live wire and word order. B1/B2 guides link the reference.
- Optional enrichment, not a mandatory CEFR inventory. No UI, dependencies, Buryat/Czech data/progress or recorded-audio changes. A type-only topic import keeps the lesson out of the near-full entry bundle.

## Compatibility

Stable new practice ID: `en-23-electricity-energy-expressions`. Twenty core vocabulary lessons, 28 textbook chapters, earlier material and progress IDs stay intact. The dialogue is searchable/resumable self-directed practice without pronunciation scoring or chapter-completion credit.

Resulting bundled content: 97 campaign chapters, 303 games, 1,788 seed meanings, 522 expressions across 87 topics, 306 reading sections, 102 reference tables and 1,342 scored questions.

## Editorial references

Checked relevant Cambridge public HTML definitions and examples on 2026-12-13. The charge entry explicitly illustrates charge up its batteries; recharge includes the rest/recovery idiom. Explanations, translations, dialogue and exercises are original. Canonical redirect targets are recorded below.

- [plug](https://dictionary.cambridge.org/dictionary/english/plug)
- [fuse](https://dictionary.cambridge.org/dictionary/english/fuse)
- [circuit](https://dictionary.cambridge.org/dictionary/english/circuit)
- [wire](https://dictionary.cambridge.org/dictionary/english/wire)
- [current](https://dictionary.cambridge.org/dictionary/english/current)
- [voltage](https://dictionary.cambridge.org/dictionary/english/voltage)
- [electricity](https://dictionary.cambridge.org/dictionary/english/electricity)
- [electric](https://dictionary.cambridge.org/dictionary/english/electric)
- [solar](https://dictionary.cambridge.org/dictionary/english/solar)
- [turbine](https://dictionary.cambridge.org/dictionary/english/turbine)
- [generator](https://dictionary.cambridge.org/dictionary/english/generator)
- [watt](https://dictionary.cambridge.org/dictionary/english/watt)
- [charge](https://dictionary.cambridge.org/dictionary/english/charge)
- [run-on](https://dictionary.cambridge.org/dictionary/english/run-on)
- [blow-a-fuse](https://dictionary.cambridge.org/dictionary/english/blow-a-fuse-gasket)
- [pull-the-plug](https://dictionary.cambridge.org/dictionary/english/pull-the-plug)
- [recharge-your-batteries](https://dictionary.cambridge.org/dictionary/english/recharge)
- [live-wire](https://dictionary.cambridge.org/dictionary/english/live-wire)
- [electrical](https://dictionary.cambridge.org/dictionary/english/electrical)

## Catalog and release boundary

Frontend `src/data/englishEnergyExpansion.json` and API `assets/fillwords/en-ru.energy-20261213.json` are byte-identical. The seed extends fresh installs additively; it does not overwrite existing authoritative server catalogs.

For an existing installation, obtain a fresh revisioned draft, merge additively, review, then use the normal save/publish flow when authorized:

~~~sh
node scripts/fillword-catalog.mjs merge current-draft.json assets/fillwords/en-ru.energy-20261213.json energy-draft.json
node scripts/fillword-catalog.mjs check energy-draft.json
~~~

Work is confined to feature branches. No master merge, site deployment, live-catalog publication, production database writes or browser QA.

## Verification

- Baseline audit preserved all 1,776 previous meanings, 96 previous chapters and all previous expression sources unchanged. The pack adds 12 meanings and 11 spellings. Frontend/API packs are byte-identical; compact catalog: 309,735 UTF-8 bytes (850,000-byte limit).
- Real offline CLI merge preserved fixture revisions 128/129, version/dirty metadata and an independent editor title edit, reproduced the additive seed, passed publication validation and was byte-idempotent on reimport. No server calls or production writes.
- All 107 frontend tests across eight relevant suites passed, including all 174 expansion boards and every accepted expression answer. Checks cover dictionary/course separation, searchable reader navigation, independently saved practice and resumable dialogues. Existing reader tests used a 30-second CLI timeout; defaults were not changed.
- Targeted ESLint passed. No dependencies were installed or updated.
- API build, isolated Mongo catalog integration (HTTP, authorization, seed, concurrency, publication/restoration) and all three existing merge tests passed. The pre-existing duplicate expiresAt index warning remains.
- Sequential web/Android web-asset builds (including TypeScript) and size checks passed: main JS 399.12 KiB (web) / 395.51 KiB (Android), below the unchanged 400 KiB limit; main CSS 120.01 KiB, below 160 KiB. New topic, expression and both puzzle IDs were confirmed in both compiled profiles. No APK, device or browser tests were run.

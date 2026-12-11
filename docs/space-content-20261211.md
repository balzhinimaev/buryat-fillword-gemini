# English space and night-sky pack — 2026-12-11

## Scope

- **Космос и наблюдение за небом**: one B1 campaign chapter, one module and two six-word fillwords linked to textbook chapters 14 (modals) and 23 (phrasal verbs).
- 12 new spellings/meanings: telescope, planet, constellation, galaxy, comet, meteor; rocket, astronaut, satellite, orbit, gravity, eclipse.
- Six expressions: look up at, with the naked eye, in orbit, count down, over the moon, out of this world. The existing once in a blue moon card is reused in explanations, not duplicated.
- One explanatory/reference section, one original six-turn bilingual dialogue, six gap questions and four situation/order questions. Explanations and translations remain Russian.
- Covers constellations versus galaxies, comet/meteor/meteoroid/meteorite, natural/artificial satellites, orbit as noun/verb, gravity and orbital free fall, lunar/solar eclipse, count down/countdown, looking upwards versus looking information up, can versus might, and literal versus figurative meaning. Idioms include neutral alternatives. Fictional dialogue is not a forecast of the actual sky.
- Specialist words and idioms are optional enrichment, not a mandatory B1 list. A2/B1 guides link the topic. No UI, dependencies, Buryat/Czech data/progress or recorded-audio changes.

## Compatibility

Uses existing multi-topic composition with stable new practice ID `en-23-space-observation-expressions`. Twenty core vocabulary lessons, 28 textbook chapters, previous content and progress IDs remain intact. Dialogue reading is searchable/resumable self-directed practice and does not award scores or chapter completion. The new source module imports its model type only; content stays outside the nearly-full main entry bundle.

Resulting bundled content: 64 campaign chapters, 237 games, 1,392 single-word seed meanings, 324 expressions across 54 topics, 240 reading sections, 69 reference tables and 1,012 scored questions.

## Editorial references

Checked Cambridge public HTML definition blocks on 2026-12-11 (the readable extractor omitted definitions). Explanations, translations, exercises and dialogue are original.

- [be over the moon](https://dictionary.cambridge.org/dictionary/english/be-over-the-moon), [out of this world](https://dictionary.cambridge.org/dictionary/english/out-of-this-world), [the naked eye](https://dictionary.cambridge.org/dictionary/english/naked-eye), [count down](https://dictionary.cambridge.org/dictionary/english/count-down).
- [orbit](https://dictionary.cambridge.org/dictionary/english/orbit), [meteor](https://dictionary.cambridge.org/dictionary/english/meteor), [comet](https://dictionary.cambridge.org/dictionary/english/comet), [constellation](https://dictionary.cambridge.org/dictionary/english/constellation), [satellite](https://dictionary.cambridge.org/dictionary/english/satellite), [gravity](https://dictionary.cambridge.org/dictionary/english/gravity).
- [NASA: Meteors and Meteorites](https://science.nasa.gov/solar-system/meteors-meteorites/facts/) for meteor/meteoroid/meteorite and the nonliteral name shooting star. No date-specific observing claims are used.

## Catalog and release boundary

Frontend `src/data/englishSpaceExpansion.json` and API `assets/fillwords/en-ru.space-20261211.json` are byte-identical. The seed extends fresh installs additively; it does not overwrite existing authoritative server catalogs.

For an existing installation, obtain a fresh revisioned draft, merge additively, review, then use the normal save/publish flow when authorized:

~~~sh
node scripts/fillword-catalog.mjs merge current-draft.json assets/fillwords/en-ru.space-20261211.json space-draft.json
node scripts/fillword-catalog.mjs check space-draft.json
~~~

Work is confined to feature branches. No master merge, site deployment, live-catalog publication, production database writes or browser QA.

## Verification

- All 72 checks passed across seven selected frontend suites, including generation of all 108 expansion boards, dictionary deduplication/course separation, searchable reader content and level navigation, keyed answers, independent practice progress, inline rule review and resumable dialogues. Single worker with CLI timeout 30 seconds; project defaults unchanged.
- Targeted ESLint passed. A baseline comparison preserved all 1,380 old seed meanings, all 63 old campaign chapters and the previous expression source unchanged. Every new word and expression occurs in the linked explanation; client and server packs match byte for byte.
- API build, isolated Mongo catalog integration and all three existing merge tests passed. Actual offline CLI merge preserved fixture revisions 63/64, version/dirty metadata and an independent editor title edit, reproduced the additive seed, passed publication validation and was byte-idempotent on reimport. No server requests or production writes. The existing duplicate expiresAt index warning remains.
- TypeScript, sequential web and Android web-asset builds and size checks passed: main JS 399.12 KiB web / 395.51 KiB Android (400 KiB limit), CSS 120.01 KiB (160 KiB limit). No budgets were raised. No APK, device or browser tests were run.

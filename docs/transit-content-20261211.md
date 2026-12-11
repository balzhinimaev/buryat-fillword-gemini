# English city transport pack — 2026-12-11

## Scope

- **Городской транспорт и пересадки**: one B1 campaign chapter, one module and two six-word fillwords linked to textbook chapters 7 and 23.
- 12 new meanings / 11 new spellings: commuter, tram, subway, carriage, terminus, pass; escalator, ramp, turnstile, diversion, roundabout, crossing. The transport noun `pass` preserves the existing sporting verb «передавать мяч».
- Six expressions: rush hour, change trains, get around, take a shortcut, give someone a lift, be at a crossroads. Existing get on/get off, fare, platform, timetable and connection are reused in explanations, not duplicated.
- One explanatory/reference section, one original six-turn bilingual dialogue, six gap questions and four situation/order questions. Russian explanations retained.
- Covers regional meanings of subway, carriage/car, diversion/detour, lift/ride; pass versus fare; commuter versus any passenger; terminus versus an intermediate stop; by tram versus on foot; direct/indirect question word order; and literal crossing versus figurative crossroads.
- Specialist words and the idiom are optional enrichment, not a mandatory B1 list. The A2 and B1 guides both link the topic. No UI, dependencies, Buryat/Czech data/progress or recorded-audio changes.

## Compatibility

Uses existing multi-topic composition with stable new practice ID `en-23-transit-everyday-expressions`. Twenty core vocabulary lessons, 28 textbook chapters, previous content and progress IDs remain intact. Dialogue reading is searchable/resumable self-directed practice and does not award scores or chapter completion. The new source module imports its model type only; content stays outside the nearly-full main entry bundle.

Resulting bundled content: 61 campaign chapters, 231 games, 1,356 single-word seed meanings, 306 expressions across 51 topics, 234 reading sections, 66 reference tables and 982 scored questions.

## Editorial references

Checked Cambridge public HTML definition blocks on 2026-12-11; readability extraction omitted definitions, so it was not used as evidence for those meanings. Explanations, translations, questions and dialogue are original.

- [subway](https://dictionary.cambridge.org/dictionary/english/subway), [commuter](https://dictionary.cambridge.org/dictionary/english/commuter), [terminus](https://dictionary.cambridge.org/dictionary/english/terminus), [diversion](https://dictionary.cambridge.org/dictionary/english/diversion).
- [get around](https://dictionary.cambridge.org/dictionary/english/get-around), [rush hour](https://dictionary.cambridge.org/dictionary/english/rush-hour), [be at a crossroads](https://dictionary.cambridge.org/dictionary/english/be-at-a-crossroads).

## Catalog and release boundary

Frontend `src/data/englishTransitExpansion.json` and API `assets/fillwords/en-ru.transit-20261211.json` are byte-identical. The seed extends fresh installs additively; it does not overwrite existing authoritative server catalogs.

For an existing installation, obtain a fresh revisioned draft, merge additively, review, then use the normal save/publish flow when authorized:

~~~sh
node scripts/fillword-catalog.mjs merge current-draft.json assets/fillwords/en-ru.transit-20261211.json transit-draft.json
node scripts/fillword-catalog.mjs check transit-draft.json
~~~

Work is confined to feature branches. No master merge, site deployment, live-catalog publication, production database writes or browser QA.

## Verification

- All 69 checks passed across seven selected frontend suites: dictionary deduplication/search and separation from game pools, generation of all 102 expansion boards, reader navigation, answer keys, inline rule review, independently saved practice and resumable dialogues. Single worker with a CLI timeout of 30 seconds; project defaults unchanged.
- Targeted ESLint passed. A baseline comparison preserved all 1,344 old seed meanings, all 60 old campaign chapters and the previous expression module unchanged. Every new word appears in the linked explanation; client and server packs match byte for byte.
- API build, isolated Mongo catalog integration and all three existing merge tests passed. Actual offline CLI merge preserved fixture revisions 57/58, version/dirty metadata and an independent editor title edit, reproduced the additive seed, passed publication validation and was byte-idempotent on reimport. No server requests or production writes. The existing duplicate `expiresAt` index warning remains.
- TypeScript, sequential web and Android web-asset builds and size checks passed: main JS 399.25 KiB web / 395.65 KiB Android (400 KiB limit), CSS 119.94 KiB (160 KiB limit). No budgets were raised. No APK, device or browser tests were run.

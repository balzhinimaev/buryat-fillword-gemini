# English polar regions, snow and ice pack — 2026-12-13

## Scope

**Полярные края, снег и лёд** adds a B1 campaign chapter, a module linked to textbook chapter 23, and two six-word fillwords.

- 12 new meanings and spellings: tundra, permafrost, iceberg, snowflake, snowdrift, icicle, penguin, walrus, reindeer, polar, frozen, wintry. Existing frost, sleet, blizzard and thaw remain unchanged.
- Six expressions: be on thin ice, get cold feet, give someone the cold shoulder, be snowed under, put something on ice, in the cold light of day. Existing break the ice and the tip of the iceberg are not duplicated.
- Original Russian lesson, reference table, six-turn bilingual dialogue, six gap questions and four applied questions. Covers countability, snow versus snowflake, reindeer agreement, walruses, freeze/froze/frozen, adjective distinctions and wintry/wintery spelling.
- Distinguishes Arctic walruses from penguins, explains that not all penguins live in Antarctica, and separates permafrost below the surface from seasonal snow. Winter features are not presented as exclusive to polar areas.
- Teaches idiomatic versus literal thin ice/on ice, object placement in put it on ice, temporary postponement versus final cancellation, and planned action despite cold feet. Explains that a late reply does not by itself prove intentional cold-shoulder behaviour. Literal snowflake is taught without adding an insulting figurative label.
- Applied questions check animal context, the reason for the delayed reply in the dialogue, literal drinks on ice and a correctly ordered postponement sentence. B1/B2 guides link the reference.
- Optional enrichment, not a mandatory CEFR inventory. No UI, dependencies, Buryat/Czech data/progress or recorded-audio changes. A type-only topic import keeps the lesson out of the near-full entry bundle.

## Compatibility

Stable new practice ID: `en-23-polar-snow-ice-expressions`. Twenty core vocabulary lessons, 28 textbook chapters, earlier material and progress IDs stay intact. The dialogue is searchable/resumable self-directed practice without pronunciation scoring or chapter-completion credit.

Resulting bundled content: 96 campaign chapters, 301 games, 1,776 seed meanings, 516 expressions across 86 topics, 304 reading sections, 101 reference tables and 1,332 scored questions.

## Editorial references

Checked relevant Cambridge public HTML definition fields on 2026-12-13. Explanations, translations, dialogue and exercises are original. Redirects for thin ice and the cold shoulder resolve to the relevant dictionary entries; the canonical URLs are listed below.

- [tundra](https://dictionary.cambridge.org/dictionary/english/tundra)
- [permafrost](https://dictionary.cambridge.org/dictionary/english/permafrost)
- [iceberg](https://dictionary.cambridge.org/dictionary/english/iceberg)
- [snowflake](https://dictionary.cambridge.org/dictionary/english/snowflake)
- [snowdrift](https://dictionary.cambridge.org/dictionary/english/snowdrift)
- [icicle](https://dictionary.cambridge.org/dictionary/english/icicle)
- [penguin](https://dictionary.cambridge.org/dictionary/english/penguin)
- [walrus](https://dictionary.cambridge.org/dictionary/english/walrus)
- [reindeer](https://dictionary.cambridge.org/dictionary/english/reindeer)
- [polar](https://dictionary.cambridge.org/dictionary/english/polar)
- [frozen](https://dictionary.cambridge.org/dictionary/english/frozen)
- [wintry](https://dictionary.cambridge.org/dictionary/english/wintry)
- [on-thin-ice](https://dictionary.cambridge.org/dictionary/english/be-skating-on-thin-ice)
- [get-cold-feet](https://dictionary.cambridge.org/dictionary/english/get-cold-feet)
- [give-someone-the-cold-shoulder](https://dictionary.cambridge.org/dictionary/english/give-the-cold-shoulder)
- [snowed-under](https://dictionary.cambridge.org/dictionary/english/snowed-under)
- [on-ice](https://dictionary.cambridge.org/dictionary/english/on-ice)
- [in-the-cold-light-of-day](https://dictionary.cambridge.org/dictionary/english/in-the-cold-light-of-day)

## Catalog and release boundary

Frontend `src/data/englishPolarExpansion.json` and API `assets/fillwords/en-ru.polar-20261213.json` are byte-identical. The seed extends fresh installs additively; it does not overwrite existing authoritative server catalogs.

For an existing installation, obtain a fresh revisioned draft, merge additively, review, then use the normal save/publish flow when authorized:

~~~sh
node scripts/fillword-catalog.mjs merge current-draft.json assets/fillwords/en-ru.polar-20261213.json polar-draft.json
node scripts/fillword-catalog.mjs check polar-draft.json
~~~

Work is confined to feature branches. No master merge, site deployment, live-catalog publication, production database writes or browser QA.

## Verification

- Baseline audit preserved all 1,764 previous meanings, 95 previous chapters and 46 previous expansion expression files unchanged. All twelve spellings are new to the seed. Frontend/API packs are byte-identical; compact catalog: 307,271 UTF-8 bytes (850,000-byte limit).
- All 121 frontend tests across eight relevant suites passed, including all 172 expansion boards and every accepted expression answer. Checks cover dictionary/course separation, searchable reader navigation, independently saved practice and resumable dialogues. Existing reader tests used a 30-second CLI timeout; defaults were not changed.
- Targeted ESLint passed. No dependencies were installed or updated.
- API build, isolated Mongo catalog integration (HTTP, authorization, seed, concurrency, publication/restoration) and all three existing merge tests passed. The pre-existing duplicate expiresAt index warning remains.
- Real offline CLI merge preserved fixture revisions 126/127, version/dirty metadata and an independent editor title edit, reproduced the additive seed, passed publication validation and was byte-idempotent on reimport. No server calls or production writes.
- Sequential web/Android web-asset builds (including TypeScript) and size checks passed: main JS 399.12 KiB (web) / 395.51 KiB (Android), below the unchanged 400 KiB limit; main CSS 120.01 KiB, below 160 KiB. New topic, expression and both puzzle IDs were confirmed in both compiled profiles. No APK, device or browser tests were run.

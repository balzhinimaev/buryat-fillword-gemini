# English bicycle and cycling pack — 2026-12-12

## Scope

- **Велосипед: устройство и поездка** adds one B1 campaign chapter, one module and two six-word fillwords linked to textbook chapters 23 (phrasal verbs) and 24 (collocations).
- 12 new meanings / 12 new spellings: bicycle, cyclist, helmet, handlebars, spoke, bell; gear, kickstand, steer, overtake, uphill, downhill. Existing saddle, wheel, brake, chain, pedal, tyre and pump are reused in explanations without duplicate cards.
- Six expressions: pump up, slow down, pick up speed, change gear, back in the saddle, reinvent the wheel. One explanatory/reference section, an original six-turn bilingual dialogue, six gap questions and four situation/order questions. Russian explanations and translations throughout. The change gear question accepts both gear and gears with explicit BrE/AmE wording.
- Distinguishes countable gear (transmission) from uncountable gear (equipment), steer from ride, direction from speed, and overtook from overtaken. Explains plural handlebars, tyre/tire, change gear/gears, pump it up pronoun placement, and literal/figurative senses. The Russian idiom «изобретать велосипед» is explicitly contrasted with English reinvent the wheel.
- Both A2 and B1 guides link the reference, with the whole campaign chapter at B1. No UI, dependencies, Buryat/Czech data/progress or recorded-audio changes.

## Compatibility

Uses existing topic composition with stable new practice ID `en-23-cycling-bicycle-expressions`. Twenty core vocabulary lessons, 28 textbook chapters, previous content and progress IDs remain intact. Dialogue reading is searchable/resumable self-directed practice and does not award scores or chapter completion. The new source module imports its model type only; content stays outside the nearly-full main entry bundle.

Resulting bundled content: 72 campaign chapters, 253 games, 1,488 single-word seed meanings, 372 expressions across 62 topics, 256 reading sections, 77 reference tables and 1,092 scored questions.

## Editorial references

Checked Cambridge public HTML definition blocks on 2026-12-12. Explanations, translations, exercises and dialogue are original.

- [bicycle](https://dictionary.cambridge.org/dictionary/english/bicycle), [cyclist](https://dictionary.cambridge.org/dictionary/english/cyclist), [helmet](https://dictionary.cambridge.org/dictionary/english/helmet), [handlebars](https://dictionary.cambridge.org/dictionary/english/handlebars), [spoke](https://dictionary.cambridge.org/dictionary/english/spoke), [bell](https://dictionary.cambridge.org/dictionary/english/bell).
- [gear](https://dictionary.cambridge.org/dictionary/english/gear), [kickstand](https://dictionary.cambridge.org/dictionary/english/kickstand), [steer](https://dictionary.cambridge.org/dictionary/english/steer), [overtake](https://dictionary.cambridge.org/dictionary/english/overtake), [uphill](https://dictionary.cambridge.org/dictionary/english/uphill), [downhill](https://dictionary.cambridge.org/dictionary/english/downhill).
- [pump up](https://dictionary.cambridge.org/dictionary/english/pump-up), [slow down](https://dictionary.cambridge.org/dictionary/english/slow-down), [pick up](https://dictionary.cambridge.org/dictionary/english/pick-up), [speed](https://dictionary.cambridge.org/dictionary/english/speed), [back in the saddle](https://dictionary.cambridge.org/dictionary/english/back-in-the-saddle), [reinvent the wheel](https://dictionary.cambridge.org/dictionary/english/reinvent-the-wheel).

## Catalog and release boundary

Frontend `src/data/englishCyclingExpansion.json` and API `assets/fillwords/en-ru.cycling-20261212.json` are byte-identical. The seed extends fresh installs additively; it does not overwrite existing authoritative server catalogs.

For an existing installation, obtain a fresh revisioned draft, merge additively, review, then use the normal save/publish flow when authorized:

~~~sh
node scripts/fillword-catalog.mjs merge current-draft.json assets/fillwords/en-ru.cycling-20261212.json cycling-draft.json
node scripts/fillword-catalog.mjs check cycling-draft.json
~~~

Work is confined to feature branches. No master merge, site deployment, live-catalog publication, production database writes or browser QA.

## Verification

- All 67 checks passed across seven selected frontend suites. Coverage includes generation of all 124 expansion boards, all accepted expression answers, dictionary deduplication and course separation, searchable reading and navigation, independently saved practice results, inline rule review and resumable dialogues. Used a single worker and a 30-second CLI test timeout; project defaults unchanged.
- Targeted ESLint and TypeScript passed. Baseline comparison preserved all 1,476 old seed meanings, all 71 old campaign chapters and the previous expression source unchanged. Every new word is explained in the linked lesson. Client/server packs are byte-identical and all 12 new spellings are absent from the previous seed.
- API build, isolated Mongo catalog integration and all three existing merge tests passed. Real offline CLI merge preserved fixture revisions 78/79, version/dirty metadata and an independent editor title edit, reproduced the seed, passed publication validation and was byte-idempotent on reimport. No server requests or production writes. The existing duplicate expiresAt index warning remains.
- Sequential web and Android web-asset builds and size checks passed: main JS 399.12 KiB web / 395.51 KiB Android (400 KiB limit), CSS 120.01 KiB (160 KiB limit). No budgets were raised. No APK, device or browser tests were run.

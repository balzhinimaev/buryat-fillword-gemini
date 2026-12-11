# English museum and art pack — 2026-12-11

## Scope

- **Музей и искусство**: one B1 campaign chapter, one module and two six-word fillwords linked to textbook chapters 18 and 23. Extends the existing A2 museum visit without replacing its tickets, directions, paintings or everyday objects.
- 12 new spellings/meanings: curator, exhibit, admission, cloakroom, replica, artefact; sculpture, plinth, canvas, pottery, engraving, restoration. Existing exhibition, gallery, portrait and masterpiece meanings are retained without duplicate cards.
- Six expressions: on display, date back to, show someone around, catch someone's eye, take a closer look, bring history to life.
- One explanatory/reference section, one original six-turn bilingual dialogue, six gap questions and four situation/order questions. Russian explanations retained.
- Covers exhibit/exhibition, curator/guide, artefact/artifact, admission fee, contextual cloakroom/coat check, originals versus replicas, sculpture/plinth, canvas and pottery countability, engraving/restoration, date back to versus the passive, by versus material of, object pronouns in show us around, and irregular show/catch/bring. Figurative expressions include neutral alternatives.
- Specialist words and idioms are optional enrichment, not a mandatory B1 list. A2/B1 guides link the topic. No UI, dependencies, Buryat/Czech data/progress or recorded-audio changes.

## Compatibility

Uses existing multi-topic composition with stable new practice ID `en-18-museum-discovery-expressions`. Twenty core vocabulary lessons, 28 textbook chapters, previous content and progress IDs remain intact. Dialogue reading is searchable/resumable self-directed practice and does not award scores or chapter completion. The new source module imports its model type only; content stays outside the nearly-full main entry bundle.

Resulting bundled content: 63 campaign chapters, 235 games, 1,380 single-word seed meanings, 318 expressions across 53 topics, 238 reading sections, 68 reference tables and 1,002 scored questions.

## Editorial references

Checked Cambridge public HTML definition blocks on 2026-12-11 (the text extractor omitted some definitions, so the public HTML definition blocks were read directly). Explanations, translations, questions and dialogue are original.

- [date back](https://dictionary.cambridge.org/dictionary/english/date-back), [display](https://dictionary.cambridge.org/dictionary/english/display), [show around](https://dictionary.cambridge.org/dictionary/english/show-around), [catch someone's eye](https://dictionary.cambridge.org/dictionary/english/catch-eye), [bring to life](https://dictionary.cambridge.org/dictionary/english/bring-to-life).
- [curator](https://dictionary.cambridge.org/dictionary/english/curator), [exhibit](https://dictionary.cambridge.org/dictionary/english/exhibit), [artefact](https://dictionary.cambridge.org/dictionary/english/artefact), [admission](https://dictionary.cambridge.org/dictionary/english/admission), [cloakroom](https://dictionary.cambridge.org/dictionary/english/cloakroom), [replica](https://dictionary.cambridge.org/dictionary/english/replica).
- [sculpture](https://dictionary.cambridge.org/dictionary/english/sculpture), [plinth](https://dictionary.cambridge.org/dictionary/english/plinth), [canvas](https://dictionary.cambridge.org/dictionary/english/canvas), [pottery](https://dictionary.cambridge.org/dictionary/english/pottery), [engraving](https://dictionary.cambridge.org/dictionary/english/engraving), [restoration](https://dictionary.cambridge.org/dictionary/english/restoration).

## Catalog and release boundary

Frontend `src/data/englishMuseumExpansion.json` and API `assets/fillwords/en-ru.museum-20261211.json` are byte-identical. The seed extends fresh installs additively; it does not overwrite existing authoritative server catalogs.

For an existing installation, obtain a fresh revisioned draft, merge additively, review, then use the normal save/publish flow when authorized:

~~~sh
node scripts/fillword-catalog.mjs merge current-draft.json assets/fillwords/en-ru.museum-20261211.json museum-draft.json
node scripts/fillword-catalog.mjs check museum-draft.json
~~~

Work is confined to feature branches. No master merge, site deployment, live-catalog publication, production database writes or browser QA.

## Verification

- All 85 checks passed across seven selected frontend suites, including generation of all 106 expansion boards, dictionary deduplication/course separation, searchable reader content, keyed answers, independent practice progress, inline rule review and resumable dialogues. Single worker with CLI timeout 30 seconds; project defaults unchanged.
- Targeted ESLint passed. A baseline comparison preserved all 1,368 old seed meanings, all 62 old campaign chapters and the previous expression source unchanged. Every new word and expression occurs in the linked explanation; client and server packs match byte for byte.
- API build, isolated Mongo catalog integration and all three existing merge tests passed. Actual offline CLI merge preserved fixture revisions 61/62, version/dirty metadata and an independent editor title edit, reproduced the additive seed, passed publication validation and was byte-idempotent on reimport. No server requests or production writes. The existing duplicate expiresAt index warning remains.
- TypeScript, sequential web and Android web-asset builds and size checks passed: main JS 399.12 KiB web / 395.51 KiB Android (400 KiB limit), CSS 120.01 KiB (160 KiB limit). No budgets were raised. No APK, device or browser tests were run.

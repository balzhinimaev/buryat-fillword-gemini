# English photography pack — 2026-12-11

## Scope

- **Фотография: камера, резкость и свет** extends the existing «Фотопрогулка» with one B1 campaign chapter, one module and two six-word fillwords linked to textbook chapters 14 (modals) and 24 (collocations).
- 12 new meanings / 11 new spellings: camera, lens, tripod, shutter, aperture, flash; exposure, focus, foreground, snapshot, blurry, silhouette. The existing keyboard-input sense of focus is preserved. Earlier frame/subject/background/crop/caption entries and zoom in / zoom out expressions are reused in explanations, not duplicated.
- Six expressions: take a photo, hold still, in focus, out of focus, focus on, get the picture. One explanatory/reference section, one original six-turn bilingual dialogue, six gap questions and four situation/order questions. Explanations and translations remain Russian.
- Covers camera parts, exposure versus editing, foreground/background, motion blur versus missed focus, intentional background blur, zoom versus focus, take/took, could + bare infinitive, focus on them, and literal versus figurative meaning. Get the picture has a neutral alternative and a note on the potentially abrupt question form.
- Specialist vocabulary is optional enrichment, not a mandatory B1 list. A2/B1 guides link the topic. No UI, dependencies, Buryat/Czech data/progress or recorded-audio changes.

## Compatibility

Uses existing topic composition with stable new practice ID `en-24-photo-technique-expressions`. Twenty core vocabulary lessons, 28 textbook chapters, previous content and progress IDs remain intact. Dialogue reading is searchable/resumable self-directed practice and does not award scores or chapter completion. The new source module imports its model type only; content stays outside the nearly-full main entry bundle.

Resulting bundled content: 65 campaign chapters, 239 games, 1,404 single-word seed meanings, 330 expressions across 55 topics, 242 reading sections, 70 reference tables and 1,022 scored questions.

## Editorial references

Checked Cambridge public HTML definition blocks on 2026-12-11 after the readable extractor omitted definitions. Explanations, translations, exercises and dialogue are original.

- [get the picture](https://dictionary.cambridge.org/dictionary/english/get-the-picture), [focus](https://dictionary.cambridge.org/dictionary/english/focus), [exposure](https://dictionary.cambridge.org/dictionary/english/exposure), [aperture](https://dictionary.cambridge.org/dictionary/english/aperture).
- [shutter](https://dictionary.cambridge.org/dictionary/english/shutter), [snapshot](https://dictionary.cambridge.org/dictionary/english/snapshot), [foreground](https://dictionary.cambridge.org/dictionary/english/foreground), [blurry](https://dictionary.cambridge.org/dictionary/english/blurry).

## Catalog and release boundary

Frontend `src/data/englishPhotographyExpansion.json` and API `assets/fillwords/en-ru.photography-20261211.json` are byte-identical. The seed extends fresh installs additively; it does not overwrite existing authoritative server catalogs.

For an existing installation, obtain a fresh revisioned draft, merge additively, review, then use the normal save/publish flow when authorized:

~~~sh
node scripts/fillword-catalog.mjs merge current-draft.json assets/fillwords/en-ru.photography-20261211.json photography-draft.json
node scripts/fillword-catalog.mjs check photography-draft.json
~~~

Work is confined to feature branches. No master merge, site deployment, live-catalog publication, production database writes or browser QA.

## Verification

- All 73 checks passed across seven selected frontend suites, including generation of all 110 expansion boards, dictionary deduplication/course separation, both meanings of focus, non-game expression cards, searchable reader content and level navigation, keyed answers, independent practice progress, inline rule review and resumable dialogues. Single worker with CLI timeout 30 seconds; project defaults unchanged.
- Targeted ESLint passed. A baseline comparison preserved all 1,392 old seed meanings, all 64 old campaign chapters and the previous expression source unchanged. Every new word and expression occurs in the linked explanation; client and server packs match byte for byte.
- API build, isolated Mongo catalog integration and all three existing merge tests passed. Actual offline CLI merge preserved fixture revisions 65/66, version/dirty metadata and an independent editor title edit, reproduced the additive seed, passed publication validation and was byte-idempotent on reimport. No server requests or production writes. The existing duplicate expiresAt index warning remains.
- TypeScript, sequential web and Android web-asset builds and size checks passed: main JS 399.12 KiB web / 395.51 KiB Android (400 KiB limit), CSS 120.01 KiB (160 KiB limit). No budgets were raised. No APK, device or browser tests were run.

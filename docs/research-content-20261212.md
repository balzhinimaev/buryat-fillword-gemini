# English research and discovery pack — 2026-12-12

## Scope

- **Исследования и открытия** adds one B1 campaign chapter, one module and two six-word fillwords linked to textbook chapters 18 (passive), 24 (collocations) and 26 (idiomatic usage).
- 12 new meanings / 12 new spellings: research, experiment, laboratory, microscope, method, measure; observation, finding, discovery, conclusion, theory, analyse. Existing hypothesis, variable, sample and evidence are reviewed without duplicate cards.
- Six expressions: carry out, draw a conclusion, shed light on, break new ground, by trial and error, put something to the test. One explanatory/reference section, an original six-turn bilingual dialogue, six gap questions and four situation/order questions. Explanations and translations remain Russian.
- Covers uncountable research/evidence, study/project versus research, experiment versus research, observation versus inference, findings versus discoveries, scientific/everyday theory, British analyse versus American analyze, carry it out and passive was carried out, irregular verbs and literal/figurative meanings. Existing rule out and jump to conclusions cards are not duplicated. The plant-growth discussion models a cautious conclusion rather than claiming causation from two plants.
- Specialist vocabulary and idioms are optional B1/B2 enrichment. Both guides link the topic. No UI, dependencies, Buryat/Czech data/progress or recorded-audio changes.

## Compatibility

Uses existing topic composition with stable new practice ID `en-24-research-discovery-expressions`. Twenty core vocabulary lessons, 28 textbook chapters, previous content and progress IDs remain intact. Dialogue reading is searchable/resumable self-directed practice and does not award scores or chapter completion. The new source module imports its model type only; content stays outside the nearly-full main entry bundle.

Resulting bundled content: 70 campaign chapters, 249 games, 1,464 single-word seed meanings, 360 expressions across 60 topics, 252 reading sections, 75 reference tables and 1,072 scored questions.

## Editorial references

Checked Cambridge public HTML definition blocks on 2026-12-12; readable extraction omitted most definitions, so the public HTML was inspected directly. Explanations, translations, exercises and dialogue are original.

- [research](https://dictionary.cambridge.org/dictionary/english/research), [experiment](https://dictionary.cambridge.org/dictionary/english/experiment), [laboratory](https://dictionary.cambridge.org/dictionary/english/laboratory), [microscope](https://dictionary.cambridge.org/dictionary/english/microscope), [method](https://dictionary.cambridge.org/dictionary/english/method), [measure](https://dictionary.cambridge.org/dictionary/english/measure).
- [observation](https://dictionary.cambridge.org/dictionary/english/observation), [finding](https://dictionary.cambridge.org/dictionary/english/finding), [discovery](https://dictionary.cambridge.org/dictionary/english/discovery), [conclusion](https://dictionary.cambridge.org/dictionary/english/conclusion), [theory](https://dictionary.cambridge.org/dictionary/english/theory), [analyse](https://dictionary.cambridge.org/dictionary/english/analyse).
- [carry out](https://dictionary.cambridge.org/dictionary/english/carry-out), [shed light on](https://dictionary.cambridge.org/dictionary/english/shed-light-on), [break new ground](https://dictionary.cambridge.org/dictionary/english/break-fresh-new-ground), [trial and error](https://dictionary.cambridge.org/dictionary/english/trial-and-error), [put something to the test](https://dictionary.cambridge.org/dictionary/english/put-to-the-test). Draw a conclusion uses the inference sense of conclusion above.

## Catalog and release boundary

Frontend `src/data/englishResearchExpansion.json` and API `assets/fillwords/en-ru.research-20261212.json` are byte-identical. The seed extends fresh installs additively; it does not overwrite existing authoritative server catalogs.

For an existing installation, obtain a fresh revisioned draft, merge additively, review, then use the normal save/publish flow when authorized:

~~~sh
node scripts/fillword-catalog.mjs merge current-draft.json assets/fillwords/en-ru.research-20261212.json research-draft.json
node scripts/fillword-catalog.mjs check research-draft.json
~~~

Work is confined to feature branches. No master merge, site deployment, live-catalog publication, production database writes or browser QA.

## Verification

- All 92 checks passed across seven selected frontend suites. Coverage includes generation of all 120 expansion boards, all accepted expression answers, dictionary deduplication and course separation, searchable reading and navigation, independently saved practice results, inline rule review and resumable dialogues. Used a single worker and a 30-second CLI test timeout; project defaults unchanged.
- Targeted ESLint passed. Baseline comparison preserved all 1,452 old seed meanings, all 69 old campaign chapters and the previous expression source unchanged. Every new word is explained in the linked lesson. Client/server packs are byte-identical and all 12 new spellings are absent from the previous seed.
- API build, isolated Mongo catalog integration and all three existing merge tests passed. Real offline CLI merge preserved fixture revisions 74/75, version/dirty metadata and an independent editor title edit, reproduced the seed, passed publication validation and was byte-idempotent on reimport. No server requests or production writes. The existing duplicate expiresAt index warning remains.
- TypeScript, sequential web and Android web-asset builds and size checks passed: main JS 399.12 KiB web / 395.51 KiB Android (400 KiB limit), CSS 120.01 KiB (160 KiB limit). No budgets were raised. No APK, device or browser tests were run.

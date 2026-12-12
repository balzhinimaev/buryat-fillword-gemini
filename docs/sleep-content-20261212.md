# English sleep and evening routine pack — 2026-12-12

## Scope

- **Сон и вечерние привычки** adds one A2 campaign chapter, one module and two six-word fillwords. Links point to textbook chapters 9 (countability/articles), 23 (collocations/phrasal verbs) and 26 (discussing preferences).
- 12 new meanings / 12 new spellings: bedtime, mattress, duvet, alarm, nap, sleepy; dream, nightmare, yawn, snore, oversleep, awake. Existing pillow and blanket are reviewed without duplicate cards.
- Six expressions: doze off, sleep in, toss and turn, sleep on it, hit the sack, a light sleeper. One explanatory/reference section, an original six-turn bilingual dialogue, six gap questions and four situation/order questions. Explanations and translations remain Russian; hit the hay is also accepted in the explicitly prompted informal bedtime idiom.
- Distinguishes sleeping later than usual from sleeping later than intended, sleepy/tired, awake/wake up/get up, dream/nightmare and their separate figurative senses, alarm in a waking context, and duvet/comforter. Explains irregular past forms, article a with sleeper, both past forms in tossed and turned, and literal/figurative meanings. Sleep on it is explicitly not agreement with an invitation. No sleep-duration or medical claims.
- Everyday A2 vocabulary with optional B1 conversational enrichment. Both guides link the topic. No UI, dependencies, Buryat/Czech data/progress or recorded-audio changes.

## Compatibility

Uses existing topic composition with stable new practice ID `en-23-sleep-routine-expressions`. Twenty core vocabulary lessons, 28 textbook chapters, previous content and progress IDs remain intact. Dialogue reading is searchable/resumable self-directed practice and does not award scores or chapter completion. The new source module imports its model type only; content stays outside the nearly-full main entry bundle.

Resulting bundled content: 71 campaign chapters, 251 games, 1,476 single-word seed meanings, 366 expressions across 61 topics, 254 reading sections, 76 reference tables and 1,082 scored questions.

## Editorial references

Checked Cambridge public HTML definition blocks on 2026-12-12; readable extraction omitted definitions, so the public HTML was inspected directly. Explanations, translations, exercises and dialogue are original.

- [bedtime](https://dictionary.cambridge.org/dictionary/english/bedtime), [mattress](https://dictionary.cambridge.org/dictionary/english/mattress), [duvet](https://dictionary.cambridge.org/dictionary/english/duvet), [alarm](https://dictionary.cambridge.org/dictionary/english/alarm), [nap](https://dictionary.cambridge.org/dictionary/english/nap), [sleepy](https://dictionary.cambridge.org/dictionary/english/sleepy).
- [dream](https://dictionary.cambridge.org/dictionary/english/dream), [nightmare](https://dictionary.cambridge.org/dictionary/english/nightmare), [yawn](https://dictionary.cambridge.org/dictionary/english/yawn), [snore](https://dictionary.cambridge.org/dictionary/english/snore), [oversleep](https://dictionary.cambridge.org/dictionary/english/oversleep), [awake](https://dictionary.cambridge.org/dictionary/english/awake).
- [doze off](https://dictionary.cambridge.org/dictionary/english/doze-off), [sleep in](https://dictionary.cambridge.org/dictionary/english/sleep-in), [toss and turn](https://dictionary.cambridge.org/dictionary/english/toss-and-turn), [sleep on something](https://dictionary.cambridge.org/dictionary/english/sleep-on), [hit the sack](https://dictionary.cambridge.org/dictionary/english/hit-the-sack), [light sleeper](https://dictionary.cambridge.org/dictionary/english/light-sleeper).

## Catalog and release boundary

Frontend `src/data/englishSleepExpansion.json` and API `assets/fillwords/en-ru.sleep-20261212.json` are byte-identical. The seed extends fresh installs additively; it does not overwrite existing authoritative server catalogs.

For an existing installation, obtain a fresh revisioned draft, merge additively, review, then use the normal save/publish flow when authorized:

~~~sh
node scripts/fillword-catalog.mjs merge current-draft.json assets/fillwords/en-ru.sleep-20261212.json sleep-draft.json
node scripts/fillword-catalog.mjs check sleep-draft.json
~~~

Work is confined to feature branches. No master merge, site deployment, live-catalog publication, production database writes or browser QA.

## Verification

- All 66 checks passed across seven selected frontend suites. Coverage includes generation of all 122 expansion boards, all accepted expression answers, dictionary deduplication and course separation, searchable reading and navigation, independently saved practice results, inline rule review and resumable dialogues. Used a single worker and a 30-second CLI test timeout; project defaults unchanged.
- Targeted ESLint passed. Baseline comparison preserved all 1,464 old seed meanings, all 70 old campaign chapters and the previous expression source unchanged. Every new word is explained in the linked lesson. Client/server packs are byte-identical and all 12 new spellings are absent from the previous seed.
- API build, isolated Mongo catalog integration and all three existing merge tests passed. Real offline CLI merge preserved fixture revisions 76/77, version/dirty metadata and an independent editor title edit, reproduced the seed, passed publication validation and was byte-idempotent on reimport. No server requests or production writes. The existing duplicate expiresAt index warning remains.
- TypeScript, sequential web and Android web-asset builds and size checks passed: main JS 399.12 KiB web / 395.51 KiB Android (400 KiB limit), CSS 120.01 KiB (160 KiB limit). No budgets were raised. No APK, device or browser tests were run.

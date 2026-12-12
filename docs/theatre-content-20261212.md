# English theatre and performance pack — 2026-12-12

## Scope

- **Театр и спектакль** adds one B1 campaign chapter, one module and two six-word fillwords linked to textbook chapter 24 (reading, dialogue and writing).
- 12 new meanings / 12 new spellings: theatre, curtain, costume, actor, actress, playwright; script, spotlight, scenery, prop, premiere, understudy. Existing stage, rehearsal, rehearse, performance, cast, backstage and bow are reused in explanations without duplicate word cards.
- Six expressions: learn your lines, take a bow, break a leg, behind the scenes, in the spotlight, bring the house down. Includes an explanatory/reference section, an original six-turn bilingual dialogue, six gap questions and four situation/order questions. Russian explanations and translations throughout.
- Distinguishes costume/prop/scenery, rehearsal/premiere and literal/figurative meanings. Explains theatre/theater, gender-neutral actor versus actress, playwright spelling, uncountable scenery, theatre lines, bow pronunciation and took/brought. Existing steal the show is recalled rather than duplicated. Public attention is not necessarily praise; behind-the-scenes work is not necessarily dishonest; break a leg is a wish for good luck.
- B1/B2 guides link the reference, with the campaign chapter at B1. No UI, dependencies, Buryat/Czech data/progress or recorded-audio changes.

## Compatibility

Uses existing topic composition with stable new practice ID `en-24-theatre-performance-expressions`. Twenty core vocabulary lessons, 28 textbook chapters, previous content and progress IDs remain intact. Dialogue reading is searchable/resumable self-directed practice and does not award scores or chapter completion. The new source module imports its model type only; content stays outside the nearly-full main entry bundle.

Resulting bundled content: 73 campaign chapters, 255 games, 1,500 single-word seed meanings, 378 expressions across 63 topics, 258 reading sections, 78 reference tables and 1,102 scored questions.

## Editorial references

Checked Cambridge public HTML definition blocks on 2026-12-12. Explanations, translations, exercises and dialogue are original.

- [theatre](https://dictionary.cambridge.org/dictionary/english/theatre), [curtain](https://dictionary.cambridge.org/dictionary/english/curtain), [costume](https://dictionary.cambridge.org/dictionary/english/costume), [actor](https://dictionary.cambridge.org/dictionary/english/actor), [actress](https://dictionary.cambridge.org/dictionary/english/actress), [playwright](https://dictionary.cambridge.org/dictionary/english/playwright).
- [script](https://dictionary.cambridge.org/dictionary/english/script), [spotlight](https://dictionary.cambridge.org/dictionary/english/spotlight), [scenery](https://dictionary.cambridge.org/dictionary/english/scenery), [prop](https://dictionary.cambridge.org/dictionary/english/prop), [premiere](https://dictionary.cambridge.org/dictionary/english/premiere), [understudy](https://dictionary.cambridge.org/dictionary/english/understudy).
- [line](https://dictionary.cambridge.org/dictionary/english/line), [bow](https://dictionary.cambridge.org/dictionary/english/bow), [take a bow](https://dictionary.cambridge.org/dictionary/english/take-a-bow), [break a leg](https://dictionary.cambridge.org/dictionary/english/break-a-leg), [behind the scenes](https://dictionary.cambridge.org/dictionary/english/behind-the-scenes), [in the spotlight](https://dictionary.cambridge.org/dictionary/english/in-the-spotlight), [bring the house down](https://dictionary.cambridge.org/dictionary/english/bring-the-house-down).

## Catalog and release boundary

Frontend `src/data/englishTheatreExpansion.json` and API `assets/fillwords/en-ru.theatre-20261212.json` are byte-identical. The seed extends fresh installs additively; it does not overwrite existing authoritative server catalogs.

For an existing installation, obtain a fresh revisioned draft, merge additively, review, then use the normal save/publish flow when authorized:

~~~sh
node scripts/fillword-catalog.mjs merge current-draft.json assets/fillwords/en-ru.theatre-20261212.json theatre-draft.json
node scripts/fillword-catalog.mjs check theatre-draft.json
~~~

Work is confined to feature branches. No master merge, site deployment, live-catalog publication, production database writes or browser QA.

## Verification

- Baseline comparison preserved all 1,488 old seed meanings, all 72 old campaign chapters and the previous expression source unchanged. Every new word is explained in the linked lesson. Client/server packs are byte-identical and all 12 new spellings are absent from the previous seed.
- Real offline CLI merge preserved fixture revisions 80/81, version/dirty metadata and an independent editor title edit, reproduced the seed, passed publication validation and was byte-idempotent on reimport. No server requests or production writes.
- All 68 checks passed across seven selected frontend suites. Coverage includes generation of all 126 expansion boards, all accepted expression answers, dictionary deduplication and course separation, searchable reading/navigation, independently saved practice results, inline rule review and resumable dialogues. Used a single worker and a 30-second CLI test timeout; project defaults unchanged.
- Final editorial review narrowed the module's textbook link to chapter 24, where the complete new lesson lives, instead of linking an unrelated chapter. All 42 content checks and the API integration/real offline CLI import were rerun successfully after this metadata adjustment.
- Targeted ESLint, TypeScript, API build, isolated Mongo catalog integration and all three existing merge tests passed. The existing duplicate expiresAt index warning remains.
- Final sequential web and Android web-asset builds and size checks passed: main JS 399.12 KiB web / 395.51 KiB Android (400 KiB limit), CSS 120.01 KiB (160 KiB limit). No budgets were raised. No APK, device or browser tests were run.

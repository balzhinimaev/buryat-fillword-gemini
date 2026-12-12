# English sewing and alterations pack — 2026-12-12

## Scope

- **Шитьё и ремонт одежды** adds one B1 campaign chapter, one module and two six-word fillwords linked to textbook chapter 23, where the full lesson lives.
- 12 new meanings / spellings: thimble, bobbin, spool, pin, scissors, button; sew, tailor, ribbon, embroidery, knit, pattern. Existing needle, thread, stitch, seam, lining and sew on are reused without duplicate cards.
- Six expressions: thread a needle, take in, let out, on pins and needles, bursting at the seams, a stitch in time saves nine. Includes original Russian explanations, a reference section, six-turn bilingual dialogue, six gap questions and four situation/order questions.
- Covers tools versus materials, bobbin/spool overlap, scissors agreement and a pair of scissors, embroidery countability, sewing versus knitting, sew/knit/take/let forms, pattern as a sewing pattern, separable take it in / let it out and the difference between width alterations and shortening. Idioms and the proverb are distinguished from literal meanings, with neutral alternatives; the repair dialogue checks fabric allowance before promising an alteration.
- B1/B2 guides link the reference. Specialist vocabulary and idioms are optional extension material, not a mandatory CEFR inventory. No UI, dependencies, Buryat/Czech data/progress or recorded-audio changes.

## Compatibility

Uses existing composition with stable new practice ID `en-23-sewing-alterations-expressions`. Twenty core vocabulary lessons, 28 textbook chapters, previous content and progress IDs remain intact. Dialogue reading remains searchable/resumable self-directed practice and does not award scores or chapter completion. The new source module imports its model type only; content stays outside the nearly-full main entry bundle.

Resulting bundled content: 75 campaign chapters, 259 games, 1,524 single-word seed meanings, 390 expressions across 65 topics, 262 reading sections, 80 reference tables and 1,122 scored questions.

## Editorial references

Checked Cambridge public HTML definition blocks on 2026-12-12. Explanations, translations, exercises and dialogue are original. Readable-page extraction omitted some definitions, so the actual definition blocks were checked directly.

- [thimble](https://dictionary.cambridge.org/dictionary/english/thimble), [bobbin](https://dictionary.cambridge.org/dictionary/english/bobbin), [spool](https://dictionary.cambridge.org/dictionary/english/spool), [pin](https://dictionary.cambridge.org/dictionary/english/pin), [scissors](https://dictionary.cambridge.org/dictionary/english/scissors), [button](https://dictionary.cambridge.org/dictionary/english/button).
- [sew](https://dictionary.cambridge.org/dictionary/english/sew), [tailor](https://dictionary.cambridge.org/dictionary/english/tailor), [ribbon](https://dictionary.cambridge.org/dictionary/english/ribbon), [embroidery](https://dictionary.cambridge.org/dictionary/english/embroidery), [knit](https://dictionary.cambridge.org/dictionary/english/knit), [pattern](https://dictionary.cambridge.org/dictionary/english/pattern).
- [thread](https://dictionary.cambridge.org/dictionary/english/thread), [take in](https://dictionary.cambridge.org/dictionary/english/take-in), [let out](https://dictionary.cambridge.org/dictionary/english/let-out), [on pins and needles](https://dictionary.cambridge.org/dictionary/english/on-pins-and-needles), [bursting at the seams](https://dictionary.cambridge.org/dictionary/english/bursting-at-the-seams), [a stitch in time saves nine](https://dictionary.cambridge.org/dictionary/english/stitch-in-time-saves-nine).

## Catalog and release boundary

Frontend `src/data/englishSewingExpansion.json` and API `assets/fillwords/en-ru.sewing-20261212.json` are byte-identical. The seed extends fresh installs additively; it does not overwrite existing authoritative server catalogs.

For an existing installation, obtain a fresh revisioned draft, merge additively, review, then use the normal save/publish flow when authorized:

~~~sh
node scripts/fillword-catalog.mjs merge current-draft.json assets/fillwords/en-ru.sewing-20261212.json sewing-draft.json
node scripts/fillword-catalog.mjs check sewing-draft.json
~~~

Work is confined to feature branches. No master merge, site deployment, live-catalog publication, production database writes or browser QA.

## Verification

- Baseline audit preserved all 1,512 old meanings, all 74 old campaign chapters and prior expression source unchanged. All new words occur in the linked lesson. Client/server packs are byte-identical; all 12 new spellings are absent from the previous seed. Compact catalog: 261,717 UTF-8 bytes (850,000-byte limit).
- Real offline CLI merge preserved fixture revisions 84/85, version/dirty metadata and an independent editor title edit, reproduced the additive seed, passed publication validation and was byte-idempotent on reimport. No server requests or production writes.
- API build, isolated Mongo catalog integration and all three existing merge tests passed. The pre-existing duplicate expiresAt index warning remains.
- All 70 distinct frontend checks across seven selected suites passed, including all 130 expansion boards, all accepted expression answers, dictionary deduplication and course separation, searchable reading/navigation, independently saved practice results, inline rule review and resumable dialogues. The new pack is explicitly included in dictionary-card checks; expressions remain excluded from single-word game grids.
- Reader-shelf verification initially exceeded its default 5-second timeout (5.53s). An isolated retry with a 30-second CLI timeout passed in 4.81s; project defaults were not changed.
- Targeted ESLint and diff whitespace checks passed. Web production build (including TypeScript) and bundle budget passed: main JS 399.12 KiB / 400 KiB, CSS 120.01 KiB / 160 KiB. No budgets were raised.
- Android web-asset build (including TypeScript) and bundle budget passed: main JS 395.51 KiB / 400 KiB, CSS 120.01 KiB / 160 KiB. No APK, device or browser tests were run.

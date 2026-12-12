# English size and space pack — 2026-12-12

## Scope

**Размеры и пространство** adds one B1 campaign chapter, one module and two six-word fillwords linked to textbook chapter 10 (comparison).

- 12 new meanings / spellings: width, length, height, depth, shallow, narrow, spacious, cramped, bulky, compact, enormous, tiny.
- Six expressions: make room for, fill up, elbow room, a tight squeeze, room for manoeuvre, in a nutshell. The manoeuvre gap also accepts American maneuver.
- Original Russian explanation, reference table, six-turn bilingual dialogue, six gap questions and four situation/order questions. Covers dimensions versus capacity, noun/adjective pairs, measurement units and compound modifiers, shallow/narrow, bulky/heavy, comparison, enough/too, countability, separability, literal/figurative meanings and BrE/AmE spellings.
- Existing capacity and take up are reused without duplicate cards; the lesson contrasts taking up space with taking up a sport. B1/B2 guides link the reference. Optional enrichment, not a mandatory CEFR inventory.
- No UI, dependency, Buryat/Czech data/progress or recorded-audio changes. Type-only topic import keeps the lesson out of the near-full entry bundle.

## Compatibility

Stable new practice ID: `en-10-size-space-expressions`. Twenty core vocabulary lessons, 28 textbook chapters, all previous content and progress IDs stay intact. The dialogue is searchable/resumable self-directed practice without pronunciation scoring or chapter-completion credit.

Resulting bundled content: 83 campaign chapters, 275 games, 1,620 seed meanings, 438 expressions across 73 topics, 278 reading sections, 88 reference tables and 1,202 scored questions.

## Editorial references

Checked definitions and relevant usage on these 18 public Cambridge pages on 2026-12-12. Explanations, translations, dialogue and exercises are original. No claim is made that every item is required at B1. The phrase “a tight squeeze” is supported by the SPACE sense of squeeze; make room for by the uncountable SPACE sense of room.

- [width](https://dictionary.cambridge.org/dictionary/english/width), [length](https://dictionary.cambridge.org/dictionary/english/length), [height](https://dictionary.cambridge.org/dictionary/english/height), [depth](https://dictionary.cambridge.org/dictionary/english/depth)
- [shallow](https://dictionary.cambridge.org/dictionary/english/shallow), [narrow](https://dictionary.cambridge.org/dictionary/english/narrow), [spacious](https://dictionary.cambridge.org/dictionary/english/spacious), [cramped](https://dictionary.cambridge.org/dictionary/english/cramped)
- [bulky](https://dictionary.cambridge.org/dictionary/english/bulky), [compact](https://dictionary.cambridge.org/dictionary/english/compact), [enormous](https://dictionary.cambridge.org/dictionary/english/enormous), [tiny](https://dictionary.cambridge.org/dictionary/english/tiny)
- [room](https://dictionary.cambridge.org/dictionary/english/room), [fill up](https://dictionary.cambridge.org/dictionary/english/fill-up), [elbow room](https://dictionary.cambridge.org/dictionary/english/elbow-room)
- [squeeze](https://dictionary.cambridge.org/dictionary/english/squeeze), [room for manoeuvre](https://dictionary.cambridge.org/dictionary/english/room-for-manoeuvre), [in a nutshell](https://dictionary.cambridge.org/dictionary/english/in-a-nutshell)

## Catalog and release boundary

Frontend `src/data/englishSizeExpansion.json` and API `assets/fillwords/en-ru.size-20261212.json` are byte-identical. The seed extends fresh installs additively; it does not overwrite existing authoritative server catalogs.

For an existing installation, obtain a fresh revisioned draft, merge additively, review, then use the normal save/publish flow when authorized:

~~~sh
node scripts/fillword-catalog.mjs merge current-draft.json assets/fillwords/en-ru.size-20261212.json size-draft.json
node scripts/fillword-catalog.mjs check size-draft.json
~~~

Work is confined to feature branches. No master merge, site deployment, live-catalog publication, production database writes or browser QA.

## Verification

- Baseline audit preserved all 1,608 previous meanings, 82 previous chapters and the previous expression source unchanged. All twelve new spellings were absent from the previous seed and appear in the decoded lesson text. Client/server packs are byte-identical; compact catalog: 279,660 UTF-8 bytes (850,000-byte limit).
- All 91 frontend checks across seven suites passed, including all 146 expansion boards, all accepted expression answers, dictionary/course separation, searchable reader navigation, independently saved practice and resumable dialogues. Existing reader tests used a 30-second CLI timeout; defaults were not changed.
- Targeted ESLint and diff whitespace checks passed. After removing two authoring-process notes from the learner-facing explanation, all 52 content checks and targeted ESLint passed again. Final compiled web and Android assets were checked for the new topic and absence of those notes.
- API build, isolated Mongo catalog integration (HTTP, authorization, seed, concurrency, publication/restoration) and all three existing merge tests passed. The pre-existing duplicate expiresAt index warning remains.
- Real offline CLI merge preserved revisions 100/101, version/dirty metadata and an independent editor title edit, reproduced the additive seed, passed publication validation and was byte-idempotent on reimport. No server calls or production writes.
- TypeScript and sequential web/Android web-asset builds passed. The web bundle was refreshed after the final editorial cleanup. Final size checks passed: main JS 399.12 KiB (web) / 395.51 KiB (Android), below the unchanged 400 KiB limit; main CSS 120.01 KiB, below 160 KiB. No APK, device or browser tests were run.

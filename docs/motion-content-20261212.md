# English movement and walking pack — 2026-12-12

## Scope

**Движение и походка** adds one B1 campaign chapter, one module and two six-word fillwords linked to textbook chapter 23.

- 12 new meanings / spellings: stride, wander, crawl, tiptoe, stagger, pace, stumble, slip, leap, spin, sway, tilt.
- Six expressions: keep pace with, on the move, get a move on, drag your feet, take something in your stride, find your feet. The gap exercise accepts both feet and heels for drag your feet/heels.
- Original Russian explanation, reference table, six-turn bilingual dialogue, six gap questions and four situation/order questions. Covers manner of motion, stumble/slip versus falling, wander/wonder, prepositions, irregular verbs, tiptoeing/slipping/spinning spelling, literal/figurative meanings, register and BrE/AmE take something in (your) stride.
- Existing stroll and sprint reused without duplicate cards. B1/B2 guides link the reference. Optional enrichment, not a mandatory CEFR inventory.
- No UI, dependency, Buryat/Czech data/progress or recorded-audio changes. Type-only topic import keeps the lesson out of the near-full entry bundle.

## Compatibility

Stable new practice ID: `en-23-motion-walking-expressions`. Twenty core vocabulary lessons, 28 textbook chapters, all previous content and progress IDs stay intact. The dialogue is searchable/resumable self-directed practice without pronunciation scoring or chapter-completion credit.

Resulting bundled content: 82 campaign chapters, 273 games, 1,608 seed meanings, 432 expressions across 72 topics, 276 reading sections, 87 reference tables and 1,192 scored questions.

## Editorial references

Checked the definition blocks on all 18 public Cambridge pages on 2026-12-12. Explanations, translations, dialogue and exercises are original. No claim is made that every item is required at B1.

- [stride](https://dictionary.cambridge.org/dictionary/english/stride), [wander](https://dictionary.cambridge.org/dictionary/english/wander), [crawl](https://dictionary.cambridge.org/dictionary/english/crawl)
- [tiptoe](https://dictionary.cambridge.org/dictionary/english/tiptoe), [stagger](https://dictionary.cambridge.org/dictionary/english/stagger), [pace](https://dictionary.cambridge.org/dictionary/english/pace)
- [stumble](https://dictionary.cambridge.org/dictionary/english/stumble), [slip](https://dictionary.cambridge.org/dictionary/english/slip), [leap](https://dictionary.cambridge.org/dictionary/english/leap)
- [spin](https://dictionary.cambridge.org/dictionary/english/spin), [sway](https://dictionary.cambridge.org/dictionary/english/sway), [tilt](https://dictionary.cambridge.org/dictionary/english/tilt)
- [keep pace](https://dictionary.cambridge.org/dictionary/english/keep-pace), [be on the move](https://dictionary.cambridge.org/dictionary/english/be-on-the-move), [get a move on](https://dictionary.cambridge.org/dictionary/english/get-a-move-on)
- [drag heels/feet](https://dictionary.cambridge.org/dictionary/english/drag-heels-feet), [take in stride](https://dictionary.cambridge.org/dictionary/english/take-in-stride), [find feet](https://dictionary.cambridge.org/dictionary/english/find-feet)

## Catalog and release boundary

Frontend `src/data/englishMotionExpansion.json` and API `assets/fillwords/en-ru.motion-20261212.json` are byte-identical. The seed extends fresh installs additively; it does not overwrite existing authoritative server catalogs.

For an existing installation, obtain a fresh revisioned draft, merge additively, review, then use the normal save/publish flow when authorized:

~~~sh
node scripts/fillword-catalog.mjs merge current-draft.json assets/fillwords/en-ru.motion-20261212.json motion-draft.json
node scripts/fillword-catalog.mjs check motion-draft.json
~~~

Work is confined to feature branches. No master merge, site deployment, live-catalog publication, production database writes or browser QA.

## Verification

- Baseline audit preserved all 1,596 previous meanings, 81 previous chapters and the prior expression source unchanged. All twelve new spellings were absent from the previous seed and appear in the decoded lesson text. Client/server packs are byte-identical; compact catalog: 277,622 UTF-8 bytes (850,000-byte limit).
- All 87 frontend checks across seven suites passed, including all 144 expansion boards, all accepted expression answers, dictionary/course separation, searchable reader navigation, independently saved practice and resumable dialogues. Used a 30-second CLI timeout for existing reader tests; no defaults changed.
- Targeted ESLint and diff whitespace checks passed. Final editorial review removed an answer-revealing hint from the drag-your-feet exercise; both accepted variants remain documented in its explanatory note.
- API build, isolated Mongo catalog integration (HTTP, authorization, seed, concurrency, publication/restoration) and all three existing merge tests passed. The pre-existing duplicate expiresAt index warning remains.
- Real offline CLI merge preserved revisions 98/99, version/dirty metadata and an independent editor title edit, reproduced the additive seed, passed publication validation and was byte-idempotent on reimport. No server calls or production writes.
- TypeScript and sequential web/Android web-asset builds passed. After the final hint-only correction, all 51 content checks and targeted ESLint passed again, and both asset profiles were rebuilt. Final bundle checks passed: main JS 399.12 KiB (web) / 395.51 KiB (Android), below the unchanged 400 KiB limit; main CSS 120.01 KiB, below 160 KiB. No APK, device or browser tests were run.

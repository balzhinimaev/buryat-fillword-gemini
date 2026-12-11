# English library and reading pack — 2026-12-11

## Scope

- **Библиотека и чтение**: one B1 campaign chapter, one module and two six-word fillwords linked to textbook chapters 7 and 23.
- 12 new spellings/meanings: librarian, borrower, renewal, bookmark, bookshelf, manuscript; glossary, index, preface, appendix, excerpt, anthology. Existing catalogue, overdue and edition entries are reused in explanations, not duplicated.
- Six expressions: leaf through, dip into a book, look up, on loan, read from cover to cover, lose yourself in a book.
- One explanatory/reference section, one original six-turn bilingual dialogue, six gap questions and four situation/order questions. Russian explanations retained.
- Covers borrow versus lend, renewal versus a new purchase, on loan versus overdue, glossary versus index/table of contents, book-related meanings of manuscript/appendix/bookmark, anthology versus excerpt, bookshelves, look it up versus leaf through it / dip into it, reading all versus skimming, and reflexive pronouns in lose yourself in a book.
- Specialist vocabulary and the figurative expression are optional enrichment, not a mandatory B1 list. The A2 and B1 guides both link the topic. No UI, dependencies, Buryat/Czech data/progress or recorded-audio changes.

## Compatibility

Uses existing multi-topic composition with stable new practice ID `en-23-reading-library-expressions`. Twenty core vocabulary lessons, 28 textbook chapters, previous content and progress IDs remain intact. Dialogue reading is searchable/resumable self-directed practice and does not award scores or chapter completion. The new source module imports its model type only; content stays outside the nearly-full main entry bundle.

Resulting bundled content: 62 campaign chapters, 233 games, 1,368 single-word seed meanings, 312 expressions across 52 topics, 236 reading sections, 67 reference tables and 992 scored questions.

## Editorial references

Checked Cambridge public HTML definition blocks on 2026-12-11 for the terms and phrasal verbs below. Explanations, translations, questions and dialogue are original.

- [borrow](https://dictionary.cambridge.org/dictionary/english/borrow), [lend](https://dictionary.cambridge.org/dictionary/english/lend), [renew](https://dictionary.cambridge.org/dictionary/english/renew), [renewal](https://dictionary.cambridge.org/dictionary/english/renewal), [on loan](https://dictionary.cambridge.org/dictionary/english/on-loan).
- [leaf through](https://dictionary.cambridge.org/dictionary/english/leaf-through), [dip into](https://dictionary.cambridge.org/dictionary/english/dip-into), [look up](https://dictionary.cambridge.org/dictionary/english/look-up), [from cover to cover](https://dictionary.cambridge.org/dictionary/english/from-cover-to-cover).
- [manuscript](https://dictionary.cambridge.org/dictionary/english/manuscript), [glossary](https://dictionary.cambridge.org/dictionary/english/glossary), [index](https://dictionary.cambridge.org/dictionary/english/index), [preface](https://dictionary.cambridge.org/dictionary/english/preface), [appendix](https://dictionary.cambridge.org/dictionary/english/appendix), [excerpt](https://dictionary.cambridge.org/dictionary/english/excerpt), [anthology](https://dictionary.cambridge.org/dictionary/english/anthology).

## Catalog and release boundary

Frontend `src/data/englishReadingExpansion.json` and API `assets/fillwords/en-ru.reading-20261211.json` are byte-identical. The seed extends fresh installs additively; it does not overwrite existing authoritative server catalogs.

For an existing installation, obtain a fresh revisioned draft, merge additively, review, then use the normal save/publish flow when authorized:

~~~sh
node scripts/fillword-catalog.mjs merge current-draft.json assets/fillwords/en-ru.reading-20261211.json reading-draft.json
node scripts/fillword-catalog.mjs check reading-draft.json
~~~

Work is confined to feature branches. No master merge, site deployment, live-catalog publication, production database writes or browser QA.

## Verification

- All 102 distinct checks passed across nine selected frontend suites, including generation of all 104 expansion boards, dictionary deduplication/course separation, searchable reader content, keyed answers, independent practice progress, inline rule review and resumable dialogues. The initial run had one stale section-count expectation (91/92 passed); updated the section/reference/question/game counts for the added content and all 19 affected-suite checks passed. Single worker with CLI timeout 30 seconds; project defaults unchanged.
- Targeted ESLint passed. A baseline comparison preserved all 1,356 old seed meanings, all 61 old campaign chapters and the previous expression source unchanged. Every new word and expression occurs in the linked explanation; client and server packs match byte for byte.
- API build, isolated Mongo catalog integration and all three existing merge tests passed. Actual offline CLI merge preserved fixture revisions 59/60, version/dirty metadata and an independent editor title edit, reproduced the additive seed, passed publication validation and was byte-idempotent on reimport. No server requests or production writes. The existing duplicate expiresAt index warning remains.
- TypeScript, sequential web and Android web-asset builds and size checks passed: main JS 399.12 KiB web / 395.51 KiB Android (400 KiB limit), CSS 120.01 KiB (160 KiB limit). No budgets were raised. No APK, device or browser tests were run.

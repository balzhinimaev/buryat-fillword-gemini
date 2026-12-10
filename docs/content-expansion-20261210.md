# English content expansion — 2026-12-10

## Content and entry points

- 8 additional fillwords, 48 word-meaning entries (47 new meanings and one reused meaning; 39 new spellings compared with the previous seed), 2 chapters and 4 modules: accounts/files, devices/settings, clear discussion, emotions/support.
- 24 expressions: 6 polite phrases, 6 phrasal verbs, 6 collocations, 6 conversational idioms. Each has an original bilingual example, a usage note and a contextual gap exercise.
- Four extra reading sections and independent practice sets in chapters 7, 23, 24 and 26; four reference tables in the corresponding level guides. The original 140 theory sections, 490 questions, 20 vocabulary lessons and their IDs remain intact. Total: 144 theory sections and 514 questions.
- The English dictionary now includes the active fillword catalog, not only the 120 core words, plus the 24 expressions. Meanings are deduplicated by spelling + Russian translation; existing core IDs take priority. Phrase entries have examples and `isActiveInGame=false`; the timed/daily puzzle word pools remain unchanged.
- New sections are searchable through the book's existing search. Expressions are searchable in the dictionary by English or Russian text. New practice scores do not complete the original chapter test.

## Sources and editorial scope

Russian explanations, examples and exercises are original. Meanings/usage were checked against these references on 2026-12-10:

- [British Council: phrasal verbs](https://learnenglish.britishcouncil.org/free-resources/grammar/b1-b2/phrasal-verbs) — separable verbs, pronoun position and inseparable `look into`.
- [Cambridge: break the ice](https://dictionary.cambridge.org/us/dictionary/learner-english/break-the-ice).
- [Cambridge: a piece of cake](https://dictionary.cambridge.org/dictionary/english/piece-of-cake).
- [Cambridge: be on the same page](https://dictionary.cambridge.org/dictionary/english/page?q=be+on+the+same+page).
- [Cambridge: under the weather](https://dictionary.cambridge.org/us/dictionary/english/under-the-weather).
- [Cambridge: once in a blue moon](https://dictionary.cambridge.org/us/dictionary/english/once-in-a-blue-moon).
- [Cambridge: call it a day](https://dictionary.cambridge.org/us/dictionary/english/call-it-a-day?topic=causing-something-to-end).

The idioms are optional conversational enrichment in the B2 reader, not a claim that every expression is officially CEFR B2. `Under the weather` and `call it a day` have C2 labels in the Cambridge entries. No new prerecorded audio is claimed; existing audio fallback remains available. Buryat/Czech data and progress are untouched.

## Catalog release

`src/data/englishExpansion.json` matches the API content pack `assets/fillwords/en-ru.expansion-20261210.json`. The API seed also includes the expansion for **new databases**. Seeding an existing installation intentionally does not replace the editor's catalog. The published server catalog remains authoritative over the bundled fallback; deploying the frontend alone does not publish these eight games to an existing catalog.

To prepare an existing installation, use the API CLI's offline additive merge on a fresh draft export, review it, then use the existing revision-checked save/publish flow. See the API's `docs/english-fillwords.md`. The merge keeps unrelated editor content, rejects reused IDs with different contents, reuses exact meanings and is idempotent. No live database writes, external publication or deployment were performed while preparing this expansion.

## Verification result

- Full frontend run: 65 files, 379 cases; 378 passed initially. The one failure was the previous dictionary-size expectation of 120. Replaced that assertion with preservation of all core word IDs; the affected original-engine suite plus the expansion suite passed on rerun (14/14). All 379 cases are therefore covered by successful runs.
- Targeted content/reader/catalog/game coverage passed (57/57 before the extra duplicate-meaning regression was added); the final expansion suite contains 5 passing cases.
- Updated the old fillword pointer test harness to deliver captured pointer events to the board and supply jsdom hit-testing. No production gesture handling changed.
- Frontend build, changed-file lint and bundle limits passed. Existing lint warnings remain in App.tsx and WordDetailScreen.tsx; no new lint errors. Browser/visual QA was not performed, per the user's preference.
- API build, catalog validation and MongoDB HTTP integration suite passed (authorization, seed, concurrency, publication, restore in an isolated test database). Three offline-merge unit tests passed.
- Actual old-seed + pack CLI merge matches the new seed, preserves revision 17 in the test fixture, and a second merge is identical. Frontend/API packs match. Final seed: 792 meanings, 34 chapters, 137 games; bundled dictionary: 816 entries including expressions.
- No deployment, push, live catalog publication or production-data writes.

# English books and cinema pack — 2026-12-11

## Scope

- **Книги и кино**: one B1 campaign chapter, two modules and four six-word fillwords. Reading links: chapter 20 (relative clauses) and chapter 15 (verb patterns).
- 24 new meanings and spellings: novel, paperback, hardback, genre, biography, fiction; nonfiction, sequel, adaptation, screenplay, spoiler, cliffhanger; subtitle, dubbing, cast, director, soundtrack, screening; review, critic, predictable, overrated, believable, masterpiece.
- 12 expressions, 20 scored exercises, two explanatory/reference sections and two original six-turn bilingual dialogues. Russian explanations and translations retained. Figurative expressions are optional thematic enrichment, not a required CEFR word list.
- Books: formats versus genres, fiction/nonfiction (also non-fiction), sequel/adaptation, screenplay, spoilers and cliffhangers. Distinguishes story setting from filming location, object versus subject relative pronouns and redundant object pronouns. Practices be based on, be set in, come out, give away, a page-turner and don't judge a book by its cover.
- Cinema: subtitles/dubbing, cast/director, soundtrack, screening, review/critic and reasoned opinions. Practices enjoy/recommend/worth + -ing, prefer doing to doing and would rather + base form. Expressions: worth watching, live up to expectations, steal the show, on the edge of your seat, sit through, grow on someone. Includes irregular forms, separability, register and neutral alternatives.
- Existing plot, narrator, character, setting, gripping and moving entries are reused in explanations rather than duplicated. No Buryat/Czech data or progress, recorded audio, dependency or UI changes.

## Compatibility

Uses unchanged multi-topic composition with stable new practice IDs:

- `en-20-culture-books-expressions`
- `en-15-culture-films-expressions`

The 20 core vocabulary lessons, 28 textbook chapters, prior sections, questions and progress IDs are retained. The source module imports its model type only. B1 guides link to both topics; B2 additionally links to cinema language. Dialogues are searchable/resumable self-directed speaking practice and do not award scores or chapter completion.

This run uses isolated frontend/API worktrees to preserve concurrent library-navigation work. New material stays outside the nearly-full main entry bundle.

## Editorial references

Checked Cambridge definition blocks on 2026-12-11 using direct public HTML where readable extraction omitted definitions. Teaching text, translations, questions and dialogues are original.

- [fiction](https://dictionary.cambridge.org/dictionary/english/fiction), [non-fiction](https://dictionary.cambridge.org/dictionary/english/non-fiction), [adaptation](https://dictionary.cambridge.org/dictionary/english/adaptation), [spoiler](https://dictionary.cambridge.org/dictionary/english/spoiler), [cliffhanger](https://dictionary.cambridge.org/dictionary/english/cliffhanger).
- [come out](https://dictionary.cambridge.org/dictionary/english/come-out), [give away](https://dictionary.cambridge.org/dictionary/english/give-away), [page-turner](https://dictionary.cambridge.org/dictionary/english/page-turner), [judge a book by its cover](https://dictionary.cambridge.org/dictionary/english/judge-a-book-by-its-cover).
- [screening](https://dictionary.cambridge.org/dictionary/english/screening), [overrated](https://dictionary.cambridge.org/dictionary/english/overrated), [worth](https://dictionary.cambridge.org/dictionary/english/worth).
- [live up to](https://dictionary.cambridge.org/dictionary/english/live-up-to), [steal the show](https://dictionary.cambridge.org/dictionary/english/steal-the-show), [on the edge of your seat](https://dictionary.cambridge.org/dictionary/english/on-the-edge-of-your-seat), [sit through](https://dictionary.cambridge.org/dictionary/english/sit-through), [grow on](https://dictionary.cambridge.org/dictionary/english/grow-on).

## Catalog and release boundary

Frontend `src/data/englishCultureExpansion.json` and API `assets/fillwords/en-ru.culture-20261211.json` are byte-identical. The seed extends fresh installs additively; it does not overwrite existing authoritative server catalogs.

For an existing installation, obtain a fresh revisioned draft, merge additively, review, then use the normal save/publish flow:

~~~sh
node scripts/fillword-catalog.mjs merge current-draft.json assets/fillwords/en-ru.culture-20261211.json culture-draft.json
node scripts/fillword-catalog.mjs check culture-draft.json
~~~

Work is confined to feature branches. No master merge, site deployment, live-catalog publication, production database writes or browser QA. Feature-branch pushes do not trigger release image workflows.

## Resulting bundled content

- 56 campaign chapters, 213 games and 1,248 single-word seed meanings.
- 252 expressions; 28 textbook chapters, 216 reading sections, 57 reference tables and 892 scored questions.

## Verification

- 86 selected frontend checks passed across eight suites, including generation of all 84 expansion boards, dictionary deduplication/search, reader links, practice isolation and resumable dialogue anchors. A temporary pre-run snapshot confirmed all 240 previous expressions, 40 topics, prior generated sections/practices, base chapter data, references and campaign content unchanged. Every new word appears in its linked explanation.
- Rebased onto completed compact-library navigation `551be98` without conflicts. All 20 post-rebase checks passed across the library display, navigation, shelves and repeated baseline suites. Combined coverage: 105 distinct selected checks across 11 suites; default test timeouts and size limits retained. The temporary baseline test was removed after verification.
- API build, isolated Mongo catalog integration and all three existing merge tests passed. The existing duplicate `expiresAt` index warning remains. Actual offline CLI merge preserved synthetic fixture revisions 47/48, version/dirty metadata and an independent editor title edit, reproduced the additive seed, passed publication validation and was byte-idempotent on reimport. Offline CLI checks made no network requests or server writes.
- Changed-file lint and web/TypeScript build passed; lint reports only two pre-existing unrelated hook warnings. Web main JS is 399.15 KiB / 400 KiB and main CSS 119.91 KiB / 160 KiB, unchanged from navigation-only. No size budget was raised.
- Android web-asset profile build and size check passed: main JS 395.56 KiB / 400 KiB, CSS 119.91 KiB / 160 KiB, unchanged from navigation-only. This is not an APK, device or browser test; none were run.

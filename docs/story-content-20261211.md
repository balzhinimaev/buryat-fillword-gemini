# English stories and memories pack — 2026-12-11

## Scope

- Four fillwords split into two campaign chapters: **Истории и впечатления: личные воспоминания** (A2 enrichment linked to textbook chapter 8) and **Истории и впечатления: главное в рассказе** (B2, linked to chapter 28). Two modules, six single words per game. Existing puzzle/progress IDs and twenty core vocabulary lessons stay unchanged.
- 24 additional meanings and 23 new spellings. Takeaway adds «главный вывод из услышанного или прочитанного» without replacing the existing food sense. All 24 words appear in the linked lesson explanations.
- 12 expressions with original bilingual examples, Russian usage notes and individual gap exercises. Eight further situation/order questions make 20 scored exercises, saved separately as en-08-expressions and en-28-expressions.
- Two theory sections/reference tables and two bilingual dialogues (twelve turns), accessible from the A1/A2 and B2 reference guides respectively. Reading anchors and expression practice retain their existing independent progress model.
- Past-story module teaches childhood, memories and souvenirs; stranger versus foreigner; encounters and coincidences; small mishaps versus serious events; memorable without implying pleasant; astonished/disappointed and the -ed/-ing distinction. Practises grow–grew–grown, did + base form, at first versus first, in the end versus at the end of, by chance versus by mistake, and turn out to be. A trip down memory lane is optional enrichment with a neutral explanation. A2 is a thematic campaign label, not a claim that every term is compulsory A1 vocabulary or belongs to an official CEFR word list.
- Story-focus module teaches anecdote (not necessarily a joke), narrator, flashback, suspense, climax/anticlimax, highlight, takeaway, recollection, recap, incident/occasion. Practises it was … who, what … was, emphatic did and sum it up. Contrasts a turning point with a climax/highlight, accidental by chance with unexpected out of the blue, and main point with every detail. Explains that Get to the point! can sound impatient and supplies a polite request. Both cut/make a long story short are accepted in the contextual gap. Believe it or not is not evidence that a claim is true.
- Introductory chapters keep their original route and questions. Idioms are optional enrichment. Text tasks do not assess pronunciation or oral performance. All situations, examples, explanations and dialogue are original; no source examples are reproduced.
- Russian explanations retained. Buryat/Czech data, progress and recorded audio are unchanged. No dependency or UI flow added; new vocabulary stays outside the nearly-full main entry bundle.

## Editorial references

Checked Cambridge public HTML definition blocks on 2026-12-11 after readable-page extraction omitted the definitions. Teaching text and translations are original:

- [turn out](https://dictionary.cambridge.org/dictionary/english/turn-out): an eventual result or surprising discovery; this pack teaches turn out to be, not the unrelated separable senses.
- [a trip down memory lane](https://dictionary.cambridge.org/dictionary/english/take-a-stroll-trip-walk-down-memory-lane): remembering happy times in the past.
- [anticlimax](https://dictionary.cambridge.org/dictionary/english/anticlimax): disappointment after expectation or something more exciting; not merely the end of a story.
- [takeaway](https://dictionary.cambridge.org/dictionary/english/takeaway): a main message or information learned from hearing/reading, separately from food to eat elsewhere.
- [cut a long story short](https://dictionary.cambridge.org/dictionary/english/cut-a-long-story-short): explaining briefly without all the details.
- [out of the blue](https://dictionary.cambridge.org/dictionary/english/out-of-the-blue): completely unexpectedly.

## Catalog and release boundary

Frontend src/data/englishStoryExpansion.json matches API assets/fillwords/en-ru.story-20261211.json byte for byte. The seed extends the previous catalog additively for new installations; earlier packs remain unchanged.

For an existing installation, use a freshly exported revisioned draft, additive import, review and the normal save/publish flow when releasing:

~~~sh
node scripts/fillword-catalog.mjs merge current-draft.json assets/fillwords/en-ru.story-20261211.json story-draft.json
node scripts/fillword-catalog.mjs check story-draft.json
~~~

A frontend deployment alone does not add games to an existing authoritative server catalog. This pack does not deploy the site, publish a live catalog, build an APK or write production data. No browser QA, per the user's preference.

## Resulting local content

- 47 campaign chapters, 185 games, 1,080 single-word meanings in the seed.
- 168 expressions; 1,248 bundled English dictionary entries.
- 28 textbook chapters, 188 reading sections, 43 reference tables, 752 scored questions across chapter tests and practice sets.

## Verification

- All 60 selected frontend tests passed across seven suites: content integration, offline dictionary, catalog fallback, reader/progress, reading navigation and applied reading situations. Four UI checks initially exceeded the unchanged 5-second timeout while builds/tests overlapped; the two affected suites then passed all 21 tests in a serial, single-worker run after builds finished. No application or test-timeout change was needed.
- Content checks generated all 56 expansion boards and verified letters, adjacency and non-overlapping paths. All 24 new words occur in the linked explanations. Expression practice and dialogue anchors remain separately saved without awarding chapter-test or reading completion.
- An additional data audit confirmed 168 unique expression texts, both accepted cut/make variants, 1,248 dictionary meanings including phrases and all 28 distinct chapter links. Prior expressions, dialogues and practice generation remain byte-for-byte unchanged; both takeaway senses are retained.
- Web/TypeScript build and changed-file lint passed (two existing unrelated hook warnings in App.tsx and WordDetailScreen.tsx). Main JS remains 399.04 KB / 400 KB; CSS 119.91 KB / 160 KB. No size budget was raised.
- Android web-asset profile build and size check passed: main JS 395.46 KB / 400 KB; CSS 119.91 KB / 160 KB. This is not an APK, device or browser test.
- API build, isolated Mongo replica-set catalog integration and all three existing merge tests passed. Integration covers HTTP authorization, initialization, concurrent edits, publication and restoration without production access. The existing duplicate expiresAt index warning remains outside this content change.
- Actual offline CLI merge of the pre-run seed and story pack exactly reproduced the new seed, retained revision 33/version/dirty metadata, and produced identical bytes on reimport. A separate revision-34 draft retained an independent editor's chapter-title change. Publication validation passed for both merged drafts. Every prior seed entry remains unchanged and frontend/API pack files are byte-identical.

## Source checkpoint

Task-scoped changes belong on the existing frontend/API feature branches. No master merge, deployment or live-catalog publication is part of this pack. Push-triggered releases target master (Android releases may also use release tags); these feature-branch pushes do not request a release.

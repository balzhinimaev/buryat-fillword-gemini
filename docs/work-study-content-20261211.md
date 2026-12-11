# English work and study planning pack — 2026-12-11

## Scope

- Four fillwords in **Работа и учёба: задачи и сроки**, with two modules for preparation/submission and shared work/deadlines. Both link to textbook chapters 15 (verb patterns) and 17 (perfect forms and duration).
- 24 additional meanings, 23 new spellings. `revise` adds the British exam-preparation sense without replacing the existing editing sense. Each game contains six single words. Earlier games and the twenty core vocabulary lessons retain their IDs.
- 12 expressions with original bilingual examples, Russian usage notes and individual gap exercises. Eight further situation/order questions make 20 scored exercises, saved separately as `en-15-expressions` and `en-17-expressions`.
- Two theory sections/reference tables and two bilingual role-play sections (twelve turns). References are linked from the B1 guide. Dialogues use the existing searchable reader and resumable anchors; practice questions link to theory and dialogue. Role-play is explicitly unscored and does not award chapter completion.
- Contrasts taught: countable assignment versus uncountable coursework; syllabus, worksheet and handout; British revise/revision for an exam versus revising a text; British prioritise versus American prioritize; a deadline with by versus duration with until; separable hand it in, put it off and take it on; put off writing and get down to planning; catching up versus keeping up; agenda versus minutes; process versus completed result and for versus since.
- Three new optional conversational idioms: learn the ropes, get the ball rolling and back to the drawing board, each with a contextual explanation and neutral alternative. B1 is the campaign route label, not a claim that every term belongs to an official CEFR word list. Existing idioms such as be on the same page and call it a day are not duplicated.
- Russian explanations retained. Buryat/Czech data, progress and recorded audio are unchanged. No dependency or UI flow added; new vocabulary is outside the nearly-full main entry bundle.

## Editorial references

Checked Cambridge definitions on 2026-12-11 with HTML definition extraction where readable-page extraction omitted definitions. All teaching examples, translations, dialogue and exercises are original:

- [revise](https://dictionary.cambridge.org/dictionary/english/revise): editing/improving versus British preparation for an exam.
- [put off](https://dictionary.cambridge.org/dictionary/english/put-off): delaying an activity/event; distinct from discouraging someone.
- [coursework](https://dictionary.cambridge.org/dictionary/english/coursework): work assigned during an educational course.
- [catch up](https://dictionary.cambridge.org/dictionary/english/catch-up) and [keep up](https://dictionary.cambridge.org/dictionary/english/keep-up): doing missed work versus maintaining the required pace.
- [get down to](https://dictionary.cambridge.org/dictionary/english/get-down-to): directing effort and attention towards an activity.
- [minutes](https://dictionary.cambridge.org/dictionary/english/minutes): the written record of a meeting.
- [learn the ropes](https://dictionary.cambridge.org/dictionary/english/learn-the-ropes): learning how to do a job or activity.
- [get the ball rolling](https://dictionary.cambridge.org/dictionary/english/get-the-ball-rolling): making something begin.
- [back to the drawing board](https://dictionary.cambridge.org/dictionary/english/back-to-the-drawing-board): restarting the planning process after a failed attempt.

## Catalog and release boundary

`src/data/englishWorkStudyExpansion.json` matches API `assets/fillwords/en-ru.work-study-20261211.json` byte for byte. The seed extends the previous catalog additively for new installations; earlier packs remain unchanged.

For an existing installation, use a freshly exported revisioned draft, additive import, review and the normal save/publish flow when releasing:

```sh
node scripts/fillword-catalog.mjs merge current-draft.json assets/fillwords/en-ru.work-study-20261211.json work-study-draft.json
node scripts/fillword-catalog.mjs check work-study-draft.json
```

A frontend deployment alone does not add games to an existing authoritative server catalog. This run does not deploy the site, publish a live catalog, build an APK or write production data. No browser QA, per the user's preference.

## Resulting local content

- 39 campaign chapters, 157 games, 912 single-word meanings in the seed.
- 84 expressions; 996 bundled English dictionary entries.
- 28 textbook chapters, 160 reading sections, 29 reference tables, 612 scored questions across chapter tests and practice sets.

## Verification

- All 50 frontend tests passed across seven suites: content integration, offline dictionary, catalog fallback, reader/progress, reading UI, applied reading situations and fillword navigation. Tests generate all 28 expansion boards and check letters, adjacency and non-overlapping paths. Every expression links to searchable reading and separately saved practice; dialogue anchors resume without awarding chapter-test or reading completion.
- Web/TypeScript build and changed-file lint passed (two existing unrelated hook warnings in App.tsx and WordDetailScreen.tsx). Main JS remains 399.04 KB / 400 KB; CSS 119.91 KB / 160 KB. No size budget was raised.
- API build, isolated Mongo replica-set catalog integration and all three existing merge tests passed. Integration covers HTTP authorization, initialization, concurrent edits, publication and restoration without production access.
- Actual offline CLI merge of the pre-run seed and work/study pack exactly reproduced the new seed, retained revision 23 and draft metadata, and produced identical bytes on reimport. A separate revision-24 draft with an independent editor's chapter-title change retained that change. Publication validation passed for both merged drafts. Every prior seed entry remains unchanged and frontend/API pack files are byte-identical.
- Android web-asset profile build and size check passed: main JS 395.46 KB / 400 KB; CSS 119.91 KB / 160 KB. This is not an APK, device or browser test.

## Source checkpoint

Task-scoped changes belong on the existing frontend/API feature branches. No master merge, deployment or live-catalog publication is part of this pack.

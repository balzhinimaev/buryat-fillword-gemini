# English leisure and meetups pack — 2026-12-11

## Scope

- Four fillwords in **Досуг и встречи: приглашения и планы**, with two modules for choosing activities/events and arranging company/changing plans. Both link to textbook chapters 13 (experience versus a finished past time) and 27 (conditions and backup plans).
- 24 additional meanings, 23 new spellings. `decline` adds declining an invitation/offer without replacing the existing downward-trend sense. Each game contains six single words. Earlier games and the twenty core vocabulary lessons retain their IDs.
- 12 expressions with original bilingual examples, Russian usage notes and individual gap exercises. Eight further situation/order questions make 20 scored exercises, saved separately as `en-13-expressions` and `en-27-expressions`.
- Two theory sections/reference tables and two bilingual role-play sections (twelve turns). The invitation reference is linked from A2/B1 guides; the plans reference from B1/B2. Dialogues use the existing searchable reader and resumable anchors. Practice questions link to theory and dialogue. Role-play is explicitly unscored and does not award chapter completion.
- Teaches Present Perfect for experience versus Past Simple with last summer; leisure versus an outing; hike versus stroll; performance/rehearsal and British interval (US intermission); feel like going, be up for going, look forward to seeing; join us versus join in a game; meet up with someone; informal hang out/show up; accepting/declining an invitation; postponing versus cancelling; separable call it off; unless versus if not, and preparation with in case.
- Three optional conversational idioms: take a rain check, play it by ear and the more the merrier. Each has a contextual explanation and neutral alternative. Rain check does not confirm a new date, play it by ear does not settle all details, and the more the merrier is an invitation from a willing host, not blanket permission to bring uninvited guests. B1 is the campaign route label, not a claim that every term is in an official CEFR word list. The chapter-27 material is optional practice of its conditions/backup-plan topic.
- Russian explanations retained. Buryat/Czech data, progress and recorded audio are unchanged. No dependency or UI flow added; new vocabulary stays outside the nearly-full main entry bundle.

## Editorial references

Checked Cambridge definitions on 2026-12-11, extracting definition blocks from HTML where readable-page extraction omitted them. All teaching examples, translations, dialogue and exercises are original:

- [leisure](https://dictionary.cambridge.org/dictionary/english/leisure): time free from work or duties.
- [interval](https://dictionary.cambridge.org/dictionary/english/interval): break between parts of a performance; British theatre usage.
- [up for](https://dictionary.cambridge.org/dictionary/english/up-for): willing and able to participate, distinct from other meanings of up for.
- [join in](https://dictionary.cambridge.org/dictionary/english/join-in): becoming involved in a shared activity.
- [look forward to](https://dictionary.cambridge.org/dictionary/english/look-forward-to): happy anticipation of a future event.
- [decline](https://dictionary.cambridge.org/dictionary/english/decline): refusing versus decreasing.
- [call off](https://dictionary.cambridge.org/dictionary/english/call-off): cancellation of a planned event, distinct from calling off an attacking dog.
- [take a rain check](https://dictionary.cambridge.org/dictionary/english/take-a-rain-check-on): declining now while expressing interest in a later invitation.
- [play it by ear](https://dictionary.cambridge.org/dictionary/english/play-it-by-ear): deciding as circumstances develop.
- [the more the merrier](https://dictionary.cambridge.org/dictionary/english/more-the-merrier): welcoming more people to an occasion.

## Catalog and release boundary

`src/data/englishLeisureExpansion.json` matches API `assets/fillwords/en-ru.leisure-20261211.json` byte for byte. The seed extends the previous catalog additively for new installations; earlier packs remain unchanged.

For an existing installation, use a freshly exported revisioned draft, additive import, review and the normal save/publish flow when releasing:

```sh
node scripts/fillword-catalog.mjs merge current-draft.json assets/fillwords/en-ru.leisure-20261211.json leisure-draft.json
node scripts/fillword-catalog.mjs check leisure-draft.json
```

A frontend deployment alone does not add games to an existing authoritative server catalog. This run does not deploy the site, publish a live catalog, build an APK or write production data. No browser QA, per the user's preference.

## Resulting local content

- 40 campaign chapters, 161 games, 936 single-word meanings in the seed.
- 96 expressions; 1,032 bundled English dictionary entries.
- 28 textbook chapters, 164 reading sections, 31 reference tables, 632 scored questions across chapter tests and practice sets.

## Verification

- All 49 frontend tests passed across seven suites: content integration, offline dictionary, catalog fallback, reader/progress, reading UI, applied reading situations and fillword navigation. Tests generate all 32 expansion boards and check letters, adjacency and non-overlapping paths. Every expression links to searchable reading and separately saved practice; dialogue anchors resume without awarding chapter-test or reading completion.
- Web/TypeScript build and changed-file lint passed (two existing unrelated hook warnings in App.tsx and WordDetailScreen.tsx). Main JS remains 399.04 KB / 400 KB; CSS 119.91 KB / 160 KB. No size budget was raised.
- API build, isolated Mongo replica-set catalog integration and all three existing merge tests passed. Integration covers HTTP authorization, initialization, concurrent edits, publication and restoration without production access.
- Actual offline CLI merge of the pre-run seed and leisure pack exactly reproduced the new seed, retained revision 23 and draft metadata, and produced identical bytes on reimport. A separate revision-24 draft with an independent editor's chapter-title change retained that change. Publication validation passed for both merged drafts. Every prior seed entry remains unchanged and frontend/API pack files are byte-identical.

- Android web-asset profile build and size check passed: main JS 395.46 KB / 400 KB; CSS 119.91 KB / 160 KB. This is not an APK, device or browser test.

## Source checkpoint

Task-scoped changes belong on the existing frontend/API feature branches. No master merge, deployment or live-catalog publication is part of this pack.

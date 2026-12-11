# English health and wellbeing pack — 2026-12-11

## Scope

- Four fillwords in **Здоровье и самочувствие: симптомы и приём**, with two modules for describing symptoms and navigating appointments/examinations. Both link to textbook chapters 12 (background actions and past events) and 18 (passive voice).
- 24 additional meanings, 23 new spellings. `cold` adds the illness noun without replacing the existing temperature adjective. Each game contains six single words. Earlier games and the twenty core vocabulary lessons retain their IDs.
- 12 expressions with original bilingual examples, Russian usage notes and individual gap exercises. Eight further situation/order questions make 20 scored exercises, saved separately as `en-12-expressions` and `en-18-expressions`.
- Two theory sections/reference tables and two bilingual role-play sections (twelve turns). The symptom-story reference is linked from A2/B1 guides and the appointment reference from B1. Dialogues use the existing searchable reader and resumable anchors. Practice questions link to theory and dialogue. Role-play is unscored and does not award chapter completion.
- Teaches a cold versus cold, sore/painful/ache, nausea and contextual British/American meanings of feel sick; catch–caught, come down with, get over, on the mend; background Past Continuous versus a new Past Simple event; make an appointment versus a referral; prescription versus recipe; check-up/checkup versus check up on; take–took–taken; passive be referred to, agent by versus instrument with; be off sick and back on your feet.
- On the mend and back on your feet have contextual explanations and neutral alternatives. Under the weather already exists in the conversation-idiom pack and is not duplicated. The material practises communicating symptoms, clarifying meaning and booking an appointment, without assigning diagnoses or prescribing treatment. B1 is the campaign route label, not a claim that every term belongs to an official CEFR word list.
- Russian explanations retained. Buryat/Czech data, progress and recorded audio are unchanged. No dependency or UI flow added; new vocabulary stays outside the nearly-full main entry bundle.

## Editorial references

Checked Cambridge definitions on 2026-12-11, extracting definition blocks from HTML where readable-page extraction omitted them. All teaching examples, translations, dialogue and exercises are original:

- [sick](https://dictionary.cambridge.org/dictionary/english/sick): illness versus feeling nauseous; feeling sick versus actually vomiting.
- [sore](https://dictionary.cambridge.org/dictionary/english/sore): painful and uncomfortable, including a body part.
- [come down with](https://dictionary.cambridge.org/dictionary/english/come-down-with): beginning to suffer from an illness.
- [get over](https://dictionary.cambridge.org/dictionary/english/get-over): returning to health or recovering emotionally, distinguished by context.
- [on the mend](https://dictionary.cambridge.org/dictionary/english/on-the-mend): becoming healthy after an illness.
- [check-up](https://dictionary.cambridge.org/dictionary/english/check-up): a medical examination of general health.
- [refer](https://dictionary.cambridge.org/dictionary/english/refer): sending a patient to a hospital or specialist.
- [sprain](https://dictionary.cambridge.org/dictionary/english/sprain): a joint injury involving stretched or torn supporting tissue.
- [back on your feet](https://dictionary.cambridge.org/dictionary/english/back-on-feet): healthy again after illness/injury, distinct from recovering from other difficulties.

## Catalog and release boundary

`src/data/englishHealthExpansion.json` matches API `assets/fillwords/en-ru.health-20261211.json` byte for byte. The seed extends the previous catalog additively for new installations; earlier packs remain unchanged.

For an existing installation, use a freshly exported revisioned draft, additive import, review and the normal save/publish flow when releasing:

```sh
node scripts/fillword-catalog.mjs merge current-draft.json assets/fillwords/en-ru.health-20261211.json health-draft.json
node scripts/fillword-catalog.mjs check health-draft.json
```

A frontend deployment alone does not add games to an existing authoritative server catalog. This run does not deploy the site, publish a live catalog, build an APK or write production data. No browser QA, per the user's preference.

## Resulting local content

- 41 campaign chapters, 165 games, 960 single-word meanings in the seed.
- 108 expressions; 1,068 bundled English dictionary entries.
- 28 textbook chapters, 168 reading sections, 33 reference tables, 652 scored questions across chapter tests and practice sets.

## Verification

- 47 frontend tests covered by passing runs across seven suites: content integration, offline dictionary, catalog fallback, reader/progress, reading navigation and applied reading situations. The initial combined run passed 46/47; one existing account-switch reading test exceeded its five-second timeout while API checks ran concurrently. All seven tests in that suite passed when repeated alone, without changing code or timeouts.
- Content checks generated all 36 expansion boards and verified letters, adjacency and non-overlapping paths. Every expression links to searchable reading and separately saved practice; dialogue anchors resume without awarding chapter-test or reading completion.
- Web/TypeScript build and changed-file lint passed (two existing unrelated hook warnings in App.tsx and WordDetailScreen.tsx). Main JS remains 399.04 KB / 400 KB; CSS 119.91 KB / 160 KB. No size budget was raised.
- API build, isolated Mongo replica-set catalog integration and all three existing merge tests passed. Integration covers HTTP authorization, initialization, concurrent edits, publication and restoration without production access.
- Actual offline CLI merge of the pre-run seed and health pack exactly reproduced the new seed, retained revision 23 and draft metadata, and produced identical bytes on reimport. A separate revision-24 draft with an independent editor's chapter-title change retained that change. Publication validation passed for both merged drafts. Every prior seed entry remains unchanged and frontend/API pack files are byte-identical.
- Android web-asset profile build and size check passed: main JS 395.46 KB / 400 KB; CSS 119.91 KB / 160 KB. This is not an APK, device or browser test.

## Source checkpoint

Task-scoped changes belong on the existing frontend/API feature branches. No master merge, deployment or live-catalog publication is part of this pack. Push-triggered releases target master (Android releases may also use release tags); these feature-branch pushes do not request a release.

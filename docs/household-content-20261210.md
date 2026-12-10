# English home and household chores pack — 2026-12-10

## Scope

- Four fillwords in **Дом и бытовые дела**, arranged in two modules: cleaning/laundry supplies and household actions/cooperation. Both link to textbook chapters 4 (Present Simple) and 6 (Present Continuous).
- 24 additional word meanings, 23 new spellings. `peg` adds the British clothes-peg sense without changing the existing tent-peg meaning. Each game contains six single words; earlier games and the twenty core vocabulary lessons keep their IDs.
- 12 expressions with original bilingual examples, Russian usage notes and individual gap exercises. Eight further situation/order questions make 20 scored exercises, saved separately as `en-04-expressions` and `en-06-expressions`.
- Two theory sections/reference tables and two bilingual role-play sections (twelve dialogue turns). Dialogues use the existing searchable reader and resumable anchors. Practice questions link to theory and dialogue. Role-play is explicitly unscored and does not award chapter completion.
- Contrasts taught: housework versus homework and countable chores; doing laundry versus washing-up; British washing-up versus American dishes; tidying versus cleaning; separable put them away / hang it up / turn it down; inseparable run out of it; turning music down versus off; regular routines versus actions in progress; taking turns and cleaning up after yourself.
- Optional conversational idioms: give someone a hand, pull your weight and make yourself at home. Notes explain register, context, changing pronouns and a neutral alternative to accusatory language. A2 is the campaign route label, not a claim that every term is on an official CEFR list. Materials attached to foundational chapters explicitly identify themselves as additional practice; idioms are not presented as mandatory A1 vocabulary.
- Russian explanations retained. Buryat/Czech data, progress and recorded audio are unchanged. No dependency or UI flow added; new vocabulary is outside the nearly-full main entry bundle.

## Editorial references

Checked Cambridge definitions on 2026-12-10 using HTML definition extraction because the readable-page extractor returned navigation or corpus examples. All teaching examples, translations, dialogue and exercises are original:

- [washing-up](https://dictionary.cambridge.org/dictionary/english/washing-up): washing dishes, or the dishes to be washed.
- [run out](https://dictionary.cambridge.org/dictionary/english/run-out): finishing a supply; distinguishes a person running out of something from the supply itself running out.
- [pull your weight](https://dictionary.cambridge.org/dictionary/english/pull-weight): doing a fair share of shared work.
- [make yourself at home](https://dictionary.cambridge.org/dictionary/english/make-yourself-at-home): being comfortable as a guest in another person's home.
- [peg](https://dictionary.cambridge.org/dictionary/english/peg): a fastening device; the existing tent-peg meaning is not replaced.
- [housework](https://dictionary.cambridge.org/dictionary/english/housework): work around the home, including cleaning, cooking and washing clothes.

## Catalog and release boundary

`src/data/englishHouseholdExpansion.json` matches API `assets/fillwords/en-ru.household-20261210.json` byte for byte. The seed extends the previous catalog additively for new installations; earlier packs remain unchanged.

For an existing installation, use a freshly exported revisioned draft, additive import, review and the normal save/publish flow when releasing:

```sh
node scripts/fillword-catalog.mjs merge current-draft.json assets/fillwords/en-ru.household-20261210.json household-draft.json
node scripts/fillword-catalog.mjs check household-draft.json
```

A frontend deployment alone does not add games to an existing authoritative server catalog. This run does not deploy the site, publish a live catalog, build an APK or write production data. No browser QA, per the user's preference.

## Resulting local content

- 38 campaign chapters, 153 games, 888 single-word meanings in the seed.
- 72 expressions; 960 bundled English dictionary entries.
- 28 textbook chapters, 156 reading sections, 27 reference tables, 592 scored questions across chapter tests and practice sets.

## Verification

- All 47 frontend tests passed across seven suites: content integration, offline dictionary, catalog fallback, reader/progress, reading UI, applied reading situations and fillword navigation. Tests generate all 24 boards from the five expansion packs and check letters, adjacency and non-overlapping paths. All expression practices, learning links and dialogue anchors remain valid; practice does not award chapter-test or reading completion.
- Web/TypeScript build and changed-file lint passed (two existing unrelated hook warnings in App.tsx and WordDetailScreen.tsx). Main JS remains 399.04 KB / 400 KB; CSS 119.91 KB / 160 KB. No size budget was raised.
- API build, isolated Mongo replica-set catalog integration and all three existing merge tests passed. Integration covers HTTP authorization, initialization, concurrent edits, publication and restoration without production access.
- Actual offline CLI merge of the pre-run seed and household pack exactly reproduced the new seed, retained revision 23 and draft metadata, and produced identical bytes on reimport. A separate revision-24 draft with an independent editor's chapter-title change retained that change. Publication validation passed for both merged drafts. Every prior seed entry remains unchanged and frontend/API pack files are byte-identical.

- Android web-asset profile build and size check passed: main JS 395.46 KB / 400 KB; CSS 119.91 KB / 160 KB. This is not an APK, device or browser test.

## Source checkpoint

Task-scoped changes belong on the existing frontend/API feature branches. No master merge, deployment or live-catalog publication is part of this pack.

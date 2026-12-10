# English café and restaurant pack — 2026-12-10

## Scope

- Four fillwords in **Кафе и ресторан**, arranged in two modules: menu/cooking and ingredients/service. Both link to textbook chapters 9 (quantities) and 14 (modals and polite requests).
- 24 additional word meanings, 23 new spellings. `refill` adds a noun sense (another serving of a drink) alongside the existing verb; neither replaces the other. Six words per puzzle; all earlier games and the twenty core vocabulary lessons retain their IDs.
- 12 expressions with original bilingual examples, Russian usage explanations and individual gap exercises. Eight further situation/order questions make 20 scored exercises, stored separately as `en-09-expressions` and `en-14-expressions`.
- Two expression sections/reference tables plus two bilingual role-play sections (ten dialogue turns in total). The dialogues are ordinary searchable reading sections with resumable anchors. Situation questions link back to both theory and dialogue. Role-play tasks are explicitly unscored and do not award chapter completion.
- Distinctions taught: substance versus serving (`water`, `a jug of water`, restaurant `two coffees`); `eat out` versus `eat outside`; British `takeaway` versus American `to go`; dressing `on the side`; water source versus carbonation; splitting a bill equally versus paying for one's own order; `vegetarian` versus `vegan`; preference versus an explicit allergy statement; separable `send it back`; `could + subject + base verb`.
- Conversational enrichment: `dig in`, `not my cup of tea`, `bite off more than you can chew`. Neutral alternatives, context and register are explained. A2 is the campaign route label, not a claim that every term is on an official CEFR A2 vocabulary list.
- All explanations remain in Russian. Existing Buryat/Czech data, progress and recorded audio are unchanged. No new dependency or UI flow.

## Editorial references

Checked Cambridge definitions on 2026-12-10 using HTML definition extraction because the readable-page extractor returned navigation for some entries. All teaching examples, translations, dialogue and exercises are original:

- [on the side](https://dictionary.cambridge.org/dictionary/english/on-the-side): food served separately; other non-food senses depend on context.
- [to go](https://dictionary.cambridge.org/dictionary/english/to-go): food packed to take away rather than eat in the restaurant.
- [help](https://dictionary.cambridge.org/dictionary/english/help): the `help yourself` sense of taking something for yourself.
- [dig in](https://dictionary.cambridge.org/dictionary/english/dig-in): start eating; context distinguishes it from military uses.
- [not be someone's cup of tea](https://dictionary.cambridge.org/dictionary/english/not-be-cup-of-tea): not be the type of thing someone likes.
- [bite off more than you can chew](https://dictionary.cambridge.org/dictionary/english/bite-off-more-than-can-chew): attempt something too difficult.
- [refill](https://dictionary.cambridge.org/dictionary/english/refill): both noun and verb senses.
- [savoury](https://dictionary.cambridge.org/dictionary/english/savoury): not sweet; does not by itself specify chilli heat.

## Catalog and release boundary

`src/data/englishDiningExpansion.json` matches API `assets/fillwords/en-ru.dining-20261210.json` byte for byte. The server seed is extended additively for new installations; earlier packs are unchanged.

An existing installation still needs a freshly exported revisioned draft, additive import, review and the normal save/publish flow when releasing:

```sh
node scripts/fillword-catalog.mjs merge current-draft.json assets/fillwords/en-ru.dining-20261210.json dining-draft.json
node scripts/fillword-catalog.mjs check dining-draft.json
```

A frontend deployment alone does not add games to an existing authoritative server catalog. This run does not deploy the site, publish the live catalog, build an APK or write production data. No browser QA, per the user's preference.

## Resulting local content

- 37 campaign chapters, 149 games, 864 single-word meanings in the seed.
- 60 expressions; 924 bundled English dictionary entries.
- 28 textbook chapters, 152 reading sections, 25 reference tables, 572 scored questions across chapter tests and practice sets.

## Verification

- 42 frontend cases across six suites are covered by passing runs: content integration, offline dictionary, catalog fallback, book integrity/progress, reading UI and fillword navigation. The initial run had two stale count assertions (145 games and 148 sections); updated the expected totals/reference count and allowed seven sections in chapters with a role-play. All 12 cases in those two suites then passed.
- Actual boards are generated for all twenty games across the four expansion packs; tests verify letters, adjacency and non-overlapping paths. All 60 expressions are searchable and their practice scores remain independent of chapter-test scores. New dialogue anchors persist without awarding reading/test completion; each situation's learning links resolve.
- Web/TypeScript build and changed-file lint passed (two existing hook warnings in App.tsx and WordDetailScreen.tsx). Main JS remains 399.04 KB / 400 KB; CSS 119.91 KB / 160 KB. No size budget was raised.
- API build and isolated Mongo replica-set catalog integration passed, including authorization, seed initialization, concurrent edits, publication and restoration.
- Actual offline CLI merge of the pre-run seed and dining pack exactly matched the new seed, retained revision 23 and extra draft metadata, and produced identical bytes on reimport. A second draft with an independent editor's chapter-title change and revision 24 retained both. Prior seed entries are unchanged and frontend/API packs are byte-identical.
- Android web-asset profile build and size check passed: main JS 395.46 KB / 400 KB; CSS 119.91 KB / 160 KB. This is not an APK build or device/browser test.

## Source checkpoint

Task-scoped changes belong on the existing frontend/API feature branches. No master merge, deployment or live-catalog publication is part of this pack.

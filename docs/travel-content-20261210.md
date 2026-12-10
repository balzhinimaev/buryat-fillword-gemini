# English travel and accommodation pack — 2026-12-10

## Scope

- Four new fillwords in **Поездки и заселение**, with two modules: airport/connections and booking/hotel facilities. Linked textbook chapters: 9, 11, 14, 16 and 19. Existing games, word IDs and the twenty core vocabulary lessons are unchanged.
- 24 additional word meanings, including 23 previously absent spellings. `vacancy` adds the hotel-room meaning alongside the existing employment meaning; neither replaces the other. `twin` describes a room with two separate beds.
- 12 new expressions, each with a Russian usage explanation, an original bilingual example and a gap exercise. Two reader sections and reference tables link them to future arrangements (chapter 11, A2) and backup plans/conditionals (chapter 16, B1).
- Eight further situation/order questions: on time versus in time; get in a taxi; hotel check-in; future time clauses; pick me up; missing an opportunity; a real future condition; uncountable accommodation. Total: 20 scored exercises, saved separately as `en-11-expressions` and `en-16-expressions`.
- Explicit distinctions: verb `check in` versus noun/attributive `check-in`; registration versus boarding; arrival versus hotel checkout; pick up versus drop off; literal versus figurative `miss the boat`; ordinary British uncountable `accommodation` and `luggage`.
- `hit the road` and `miss the boat` are optional conversational enrichment. The campaign level is a route label, not a claim that every term belongs to an official CEFR B1 vocabulary list. Russian explanations retained. No Buryat/Czech data or progress changes; no new recorded audio.

## Editorial references

Checked Cambridge definitions on 2026-12-10 (HTML definition extraction; the generic readable-page extractor returned navigation/corpus text for some pages). Examples, explanations, translations and exercises are original:

- [check in](https://dictionary.cambridge.org/dictionary/english/check-in): report arrival at an airport or hotel; also check baggage in.
- [check out](https://dictionary.cambridge.org/dictionary/english/check-out): leave a hotel after completing checkout.
- [on time](https://dictionary.cambridge.org/dictionary/english/on-time): at the scheduled/expected time, not late.
- [in time](https://dictionary.cambridge.org/dictionary/english/in-time): early enough.
- [travel light](https://dictionary.cambridge.org/dictionary/english/travel-light): travel without taking many/heavy possessions.
- [hit the road](https://dictionary.cambridge.org/dictionary/english/hit-the-road): leave/start a journey; informal.
- [miss the boat](https://dictionary.cambridge.org/dictionary/english/miss-the-boat): lose an opportunity through delay.

## Catalog and release boundary

`src/data/englishTravelExpansion.json` is byte-identical to API `assets/fillwords/en-ru.travel-20261210.json`. The API seed extends the previous seed additively, only for new databases. Earlier expansion/shopping packs remain unchanged.

For an existing installation, use a freshly exported revisioned draft and the existing offline additive merge, then the normal catalog review/save/publish flow when releasing:

```sh
node scripts/fillword-catalog.mjs merge current-draft.json assets/fillwords/en-ru.travel-20261210.json travel-draft.json
node scripts/fillword-catalog.mjs check travel-draft.json
```

This change does not deploy the site, publish the live catalog or write production data. Frontend deployment alone does not add games to an existing authoritative server catalog. No browser QA, per the user's preference.

## Resulting local content

- 36 campaign chapters, 145 games, 840 single-word meanings in the seed.
- 48 expressions overall; 888 bundled English dictionary entries.
- 28 textbook chapters, 148 reading sections, 23 reference tables, 552 scored questions across chapter tests and practice sets.

## Verification

- 95 frontend test cases are covered by passing runs across 13 content/catalog/book suites. The initial run had one stale question-count assertion and six 5-second UI-test timeouts while builds were running concurrently. Updated content-size expectations; all 35 tests in the three affected suites passed when rerun alone with one worker, without raising timeouts. The other ten suites passed in the initial run.
- Content integration checks construct actual boards for all sixteen games across the three packs, verify every letter/path and reject overlapping cells. All 48 expressions link to searchable theory and independently persisted practice results. Choice answers are unique and ordering tokens reconstruct their answers.
- Web/TypeScript build and changed-file lint passed (only two existing hook warnings in App.tsx and WordDetailScreen.tsx). Main JS remains 399.04 KB / 400 KB; CSS 119.91 KB / 160 KB. Added content stays outside the main entry file; no bundle limit was raised.
- API build and isolated Mongo replica-set catalog integration passed, including authorization, seed initialization, concurrent edits, publication and restoration. All three merge CLI unit tests passed.
- An actual offline CLI merge of the pre-run seed plus the travel pack exactly matched the new seed, retained synthetic draft revision 23 and was byte-identical after a second import. Existing seed records and both earlier packs are unchanged; frontend/API travel packs match.

- Android web-asset profile build and its size check also passed: main JS 395.46 KB / 400 KB; CSS 119.91 KB / 160 KB. This is not an APK release or browser/device QA.

## Source checkpoint

Saved on the existing frontend/API feature branches, with no master merge, deployment or live-catalog publication. Only the travel pack, its course wiring, adjusted content assertions and this report are included.

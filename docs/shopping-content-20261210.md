# English shopping and after-sales pack — 2026-12-10

## Scope

- Four additional fillwords in one new B1 campaign chapter, **Покупка и после неё**, with two modules: choosing/returning goods and delivery/services. The module links lead to the relevant A2/B1 textbook chapters.
- 24 new word meanings, including 23 previously absent spellings. `bargain` already existed as the verb «торговаться»; its new noun sense is «выгодная покупка». Existing senses, puzzle IDs and the 20 core lessons are preserved.
- 12 new dictionary expressions, each with a Russian explanation, an original bilingual example and a gap exercise. Two optional reader sections in chapters 10 and 19 connect shopping language with comparisons and indirect questions; their reference tables appear in the A2/B1 guides.
- Six additional situation checks: distinguish refund from exchange, interpret `on sale` in context, position a pronoun in `try it on`, choose a neutral complaint, understand `money's worth`, and build an indirect warranty question.
- Idioms are optional enrichment, not a claim that every entry is officially CEFR A2/B1. `a rip-off` is explicitly marked as a strongly negative informal expression; the course supplies a neutral support request. `under warranty` does not promise a particular remedy.
- No new recorded audio. Buryat and Czech materials and progress are untouched. No browser QA, per the user's preference.

## Editorial references

Checked Cambridge dictionary definitions on 2026-12-10. Examples, explanations, translations and exercises here are original:

- [shop around](https://dictionary.cambridge.org/dictionary/english/shop-around): compare prices and quality before choosing.
- [try on](https://dictionary.cambridge.org/dictionary/english/try-on): put on clothing to check fit/appearance.
- [on sale](https://dictionary.cambridge.org/dictionary/english/on-sale): available to buy **or** reduced in price. The course does not equate every occurrence with a discount.
- [cost an arm and a leg](https://dictionary.cambridge.org/dictionary/english/cost-an-arm-and-a-leg): be very expensive.
- [get/have your money's worth](https://dictionary.cambridge.org/dictionary/english/get-have-money-s-worth): receive good value from a purchase, not receive a refund.
- [rip-off](https://dictionary.cambridge.org/dictionary/english/rip-off): something not worth its price; distinguish the hyphenated noun from the phrasal verb.
- [warranty](https://dictionary.cambridge.org/dictionary/english/warranty): a promise with specified conditions and duration.

## Catalog and release boundary

`src/data/englishShoppingExpansion.json` is byte-identical to API `assets/fillwords/en-ru.shopping-20261210.json`. The API seed includes this pack additively for **new databases**. For an existing installation, merge this pack into a fresh revisioned draft using the existing offline CLI, then use the normal review/save/publish flow when releasing. The earlier digital/communication pack remains independent and unchanged.

```sh
node scripts/fillword-catalog.mjs merge current-draft.json assets/fillwords/en-ru.shopping-20261210.json shopping-draft.json
node scripts/fillword-catalog.mjs check shopping-draft.json
```

This run does not publish to the live catalog, deploy the site, or write production data. Frontend deployment alone does not add these games to an existing authoritative server catalog.

## Resulting local content

- 35 campaign chapters, 141 games, 816 single-word meanings in the seed.
- 36 expressions overall; the bundled dictionary contains 852 entries.
- 28 textbook chapters, 146 reading sections, 21 reference tables and 532 scored questions (original questions plus all practice sets).
- New expression practice IDs: `en-10-expressions` and `en-19-expressions`. Existing chapter tests and scores are not replaced.

## Verification

- 50/50 targeted tests passed across content expansion, catalog fallback, reader structure, usage and practice/progress integration. The checks construct actual boards for all twelve games across both packs, verify every letter/path and reject overlapping cells. All 36 expressions are linked to theory and separately persisted results; the new situation questions have valid unique answers and reconstructable token sequences.
- Web build passed, including TypeScript. Changed-file lint passed with only the two pre-existing React hook warnings in `App.tsx` and `WordDetailScreen.tsx`.
- Bundle limits passed: main JS 399.04 KB / 400 KB; CSS 119.91 KB / 160 KB. Check this tight JS budget before adding more eagerly loaded content.
- API publication validation passed. An actual offline CLI merge of the pre-run seed plus the shopping pack exactly matched the new seed, retained revision 23, preserved earlier records and was identical after a second import. Frontend/API packs match.
- Existing production behavior was not retested in a browser and no live catalog writes or deployment were performed.

## Source checkpoint

The content changes from the preceding interactive run and this scheduled run are saved together on the existing frontend/API feature branches. No unrelated project files are included; master and the live deployment remain unchanged.

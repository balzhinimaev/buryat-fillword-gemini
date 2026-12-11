# English home cooking pack — 2026-12-11

## Scope

- Four six-word fillwords in **Готовим дома: рецепт, действия и вкус**, with two modules linked to textbook chapters 9 (countability) and 10 (adjectives/adverbs). The 20 core lessons and 28 textbook chapters retain their IDs.
- 24 new single-word meanings/spellings, checked against the previous seed: kitchen tools, preparation, cooking methods, texture and taste. Each word appears in the linked Russian explanation.
- 12 expressions with original bilingual examples, usage notes and gap questions; eight situation/order questions make 20 scored exercises. Two theory/reference sections, two six-turn dialogues and guide links connect the material to reading and practice.
- Contrasts recipe/receipt, a few carrots/a little water, simmer/boil over, roast/bake, raw/ripe, bland/bitter and adjective taste/adverb manner. Practises stir it in, chop them up, leave it out and tender enough.
- Accepts both bring to **the/a** boil; notes British/American usage. Teaches from scratch, follow a recipe, chop up, stir in, bring to the boil, boil over, heat up, season to taste, whip up and leave out.
- Adds spill the beans and too many cooks spoil the broth, with figurative meanings and neutral alternatives. The proverb also accepts soup. Existing a piece of cake, dig in and cool down entries are not duplicated.
- Specialist words and idioms are optional thematic enrichment, not a mandatory A2/B1 word list. Role-play remains unscored. Explanations/translations remain Russian; Buryat/Czech data, progress and recorded audio are unchanged.

## Compatibility

Uses existing multi-topic composition with stable new practice IDs:

- en-09-cooking-recipe-expressions
- en-10-cooking-taste-expressions

No legacy IDs, practice results, base questions or earlier content are replaced. The new topic module has a type-only model import. No dependency or UI flow is added.

## Editorial references

Checked the public Cambridge definition blocks on 2026-12-11 (public HTML where readable extraction omitted the definitions). Teaching text, examples and dialogues are original:

- [recipe](https://dictionary.cambridge.org/dictionary/english/recipe), [colander](https://dictionary.cambridge.org/dictionary/english/colander), [spatula](https://dictionary.cambridge.org/dictionary/english/spatula): instructions and utensils.
- [chop up](https://dictionary.cambridge.org/dictionary/english/chop-up), [stir](https://dictionary.cambridge.org/dictionary/english/stir), [knead](https://dictionary.cambridge.org/dictionary/english/knead), [simmer](https://dictionary.cambridge.org/dictionary/english/simmer): preparation and gentle cooking.
- [bring to the boil](https://dictionary.cambridge.org/dictionary/english/bring-to-the-boil), [boil over](https://dictionary.cambridge.org/dictionary/english/boil-over), [heat up](https://dictionary.cambridge.org/dictionary/english/heat-up), [preheat](https://dictionary.cambridge.org/dictionary/english/preheat): distinct heating actions.
- [season](https://dictionary.cambridge.org/dictionary/english/season), [tender](https://dictionary.cambridge.org/dictionary/english/tender), [bland](https://dictionary.cambridge.org/dictionary/english/bland): cooking/food senses, not unrelated meanings.
- [from scratch](https://dictionary.cambridge.org/dictionary/english/from-scratch), [whip up](https://dictionary.cambridge.org/dictionary/english/whip-up), [leave out](https://dictionary.cambridge.org/dictionary/english/leave-out): contextual expressions.
- [spill the beans](https://dictionary.cambridge.org/dictionary/english/spill-the-beans), [too many cooks spoil the broth](https://dictionary.cambridge.org/dictionary/english/too-many-cooks-spoil-the-broth): figurative meaning and scope.

## Catalog and release boundary

Frontend `src/data/englishCookingExpansion.json` and API `assets/fillwords/en-ru.cooking-20261211.json` contain the same additive pack. The seed extends fresh installations; it does not overwrite an existing authoritative server catalog.

For an existing installation, obtain a fresh revisioned draft, merge additively, review, then use the normal save/publish flow:

~~~sh
node scripts/fillword-catalog.mjs merge current-draft.json assets/fillwords/en-ru.cooking-20261211.json cooking-draft.json
node scripts/fillword-catalog.mjs check cooking-draft.json
~~~

Work is confined to the existing feature branches. No master merge, site deployment, live-catalog publication, production-data writes or browser QA. Feature-branch pushes do not trigger release image workflows.

## Resulting bundled content

- 53 campaign chapters, 201 games, 1,176 single-word meanings in the seed.
- 216 expressions; 1,392 bundled English dictionary meanings.
- 28 textbook chapters, 204 reading sections, 51 reference tables, 832 scored questions across base and practice sets.

## Verification

- Pre-run runtime snapshot comparison preserved all 204 earlier expressions, all 34 earlier topics, every earlier generated reading/practice section, all base chapters and reference entries. The API seed is strictly additive; frontend/API packs are byte-identical. All 24 new spellings occur in their linked chapter explanations, and every level-guide reference resolves.
- API build and isolated Mongo replica-set catalog integration passed. All three merge tests passed; the test invocation was corrected to the existing `scripts/merge-fillword-catalog.test.mjs` path. The existing duplicate `expiresAt` index warning is unchanged.
- Actual offline CLI merge reproduced the additive seed, retained synthetic draft revision 41/version/dirty metadata and produced identical bytes on reimport. A revision-42 fixture retained an independent chapter-title edit. Both outputs passed publication validation without any server writes.
- Web/TypeScript build and changed-file lint passed (two existing unrelated hook warnings). Main JS remains 399.04 KiB / 400 KiB; CSS 119.91 KiB / 160 KiB. No budget or timeout was raised.
- 65 distinct frontend tests across eight suites passed, including every expansion board's letters/adjacency/non-overlap, dictionary deduplication, searchable theory, independently saved practice, chapter navigation and multi-topic interaction. The first run overlapped builds and hit six 5-second DOM-test timeouts; the two affected suites passed all 21 tests when rerun alone with unchanged assertions and timeouts.
- Android web-asset profile build and size check passed: main JS 395.46 KiB / 400 KiB, CSS 119.91 KiB / 160 KiB. This is not an APK, device or browser test.

# English garden and plants pack — 2026-12-11

## Scope

- **Сад и растения**: one B1 campaign chapter, two modules and four six-word fillwords. Reading links: chapter 16 (conditions) and chapter 26 (idioms and register).
- 24 new spellings/meanings: seed, seedling, root, stem, leaf, petal; bud, blossom, soil, fertiliser, mulch, trowel; rake, spade, greenhouse, flowerbed, hedge, shrub; prune, sow, transplant, sprout, weed, harvest.
- 12 expressions, 20 scored exercises, two explanatory/reference sections and two original six-turn bilingual dialogues. Russian explanations and translations retained. Specialist vocabulary and idioms are optional thematic enrichment, not a mandatory B1 word list.
- Plant care: dig up, pull up, dry out, plant out, in bloom and have green fingers. Covers seed/seedling, leaf/leaves, soil countability, British fertiliser/American fertilizer, British green fingers/American green thumb, separable verbs and real future conditions. Growing examples are language practice, not universal plant-care instructions.
- Garden work and figurative growth: take root, spring up, bear fruit, nip something in the bud, branch out and reap the rewards. Covers singular rake, sow/sowed/sown, bear/bore/borne (not born), prune and weed as verbs, sow/transplant/harvest, literal versus figurative meaning and neutral alternatives.
- Existing compost and ripe meanings are reused in explanations without duplication. No Buryat/Czech data/progress, UI, dependencies or recorded-audio changes.

## Compatibility

Uses unchanged multi-topic composition with stable new practice IDs:

- `en-16-garden-care-expressions`
- `en-26-garden-growth-expressions`

The 20 core vocabulary lessons, 28 textbook chapters, earlier sections/questions and progress IDs remain intact. The new source module imports its model type only. B1 guides link both topics; B2 also links figurative growth. Dialogues are searchable/resumable self-directed speaking practice and award neither scores nor chapter completion.

Work is isolated in sibling frontend/API worktrees. Content stays outside the nearly-full main entry bundle.

## Editorial references

Checked Cambridge definition blocks on 2026-12-11 through public HTML. Explanations, translations, questions and dialogues are original.

- [sow](https://dictionary.cambridge.org/dictionary/english/sow), [fertilizer](https://dictionary.cambridge.org/dictionary/english/fertilizer), [green fingers](https://dictionary.cambridge.org/dictionary/english/green-fingers).
- [take root](https://dictionary.cambridge.org/dictionary/english/take-root), [spring up](https://dictionary.cambridge.org/dictionary/english/spring-up), [bear fruit](https://dictionary.cambridge.org/dictionary/english/bear-fruit).
- [nip something in the bud](https://dictionary.cambridge.org/dictionary/english/nip-something-in-the-bud), [branch out](https://dictionary.cambridge.org/dictionary/english/branch-out).

## Catalog and release boundary

Frontend `src/data/englishGardenExpansion.json` and API `assets/fillwords/en-ru.garden-20261211.json` are byte-identical. The seed extends fresh installs additively; it does not overwrite existing authoritative server catalogs.

For an existing installation, obtain a fresh revisioned draft, merge additively, review, then use the normal save/publish flow when authorized:

~~~sh
node scripts/fillword-catalog.mjs merge current-draft.json assets/fillwords/en-ru.garden-20261211.json garden-draft.json
node scripts/fillword-catalog.mjs check garden-draft.json
~~~

Work is confined to feature branches. No master merge, site deployment, live-catalog publication, production database writes or browser QA. Feature-branch pushes do not trigger release image workflows.

## Resulting bundled content

- 59 campaign chapters, 225 games and 1,320 single-word seed meanings.
- 288 expressions; 28 textbook chapters, 228 reading sections, 63 reference tables and 952 scored questions.

## Verification

- All 63 selected frontend checks passed across eight suites, including generation of all 96 expansion boards, dictionary deduplication/search, answer keys, reader navigation, inline rule review, independently saved practice and resumable dialogues. A temporary pre-run comparison preserved all 276 previous expressions, 46 topics, earlier generated sections/practices, base chapter data, references and campaign content. Every new word occurs in its linked explanation; guide references resolve. The temporary baseline test was removed after verification. Tests used one worker and the established CLI timeout of 30 seconds; project defaults and budgets were unchanged.
- API build, isolated Mongo catalog integration and all three existing merge tests passed. Actual offline CLI merge preserved synthetic fixture revisions 53/54, version/dirty metadata and an independent editor title edit, reproduced the additive seed, passed publication validation and was byte-idempotent on reimport. Frontend/API packs match byte for byte. No server requests or production writes were used for CLI checks. The existing duplicate `expiresAt` index warning remains.
- Targeted ESLint, TypeScript, web and Android web-asset builds and size checks passed. Main JS is 399.20 KiB web / 395.60 KiB Android (400 KiB limit), main CSS 119.91 KiB (160 KiB limit), unchanged from the previous frontend revision. No size budget was raised. This is not an APK, device or browser test; none were run.

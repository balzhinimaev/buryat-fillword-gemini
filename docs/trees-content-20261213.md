# English trees and woodland pack — 2026-12-13

## Scope

**Деревья и лес** adds one B1 campaign chapter, one module and two six-word fillwords linked to textbook chapter 23.

- 12 new meanings / spellings: oak, pine, birch, maple, willow, acorn, trunk, bark, branch, twig, sapling, stump.
- Six expressions: cut down, put down roots, bark up the wrong tree, go out on a limb, touch wood, can't see the wood for the trees.
- Original Russian explanation, reference table, six-turn bilingual dialogue, six gap questions and four situation/order questions. Covers tree/material countability, bark versus a bark, trunk/stump, branch/twig, natural versus planted saplings, plurals, cut/put/go forms, separability, literal/figurative meanings and register.
- Reuses root, leaf, prune and related garden vocabulary without duplicate cards. Distinguishes cut down a tree from cut down on paper, and put down roots about settling from take root about an idea. British/American touch wood / knock on wood and wood / forest variants are explained; the latter gap accepts both variants.
- The dialogue checks prioritising the purpose of a display over minor design choices. Idioms are not presented as literal claims about trees or as guarantees of luck.
- B1/B2 guides link the reference. Optional enrichment, not a mandatory CEFR inventory. No UI, dependency, Buryat/Czech data/progress or recorded-audio changes. Type-only topic import keeps the lesson out of the near-full entry bundle.

## Compatibility

Stable new practice ID: `en-23-trees-woodland-expressions`. Twenty core vocabulary lessons, 28 textbook chapters, previous content and progress IDs stay intact. The dialogue is searchable/resumable self-directed practice without pronunciation scoring or chapter-completion credit.

Resulting bundled content: 87 campaign chapters, 283 games, 1,668 seed meanings, 462 expressions across 77 topics, 286 reading sections, 92 reference tables and 1,242 scored questions.

## Editorial references

Checked definitions on these 18 public Cambridge pages on 2026-12-13. Explanations, translations, dialogue and exercises are original. The initial guessed bark idiom URL redirected to the dictionary homepage; the actual `be-barking-up-the-wrong-tree` entry was then checked. General dictionary descriptions of tree appearance are not turned into universal species-identification rules.

- [oak](https://dictionary.cambridge.org/dictionary/english/oak)
- [pine](https://dictionary.cambridge.org/dictionary/english/pine)
- [birch](https://dictionary.cambridge.org/dictionary/english/birch)
- [maple](https://dictionary.cambridge.org/dictionary/english/maple)
- [willow](https://dictionary.cambridge.org/dictionary/english/willow)
- [acorn](https://dictionary.cambridge.org/dictionary/english/acorn)
- [trunk](https://dictionary.cambridge.org/dictionary/english/trunk)
- [bark](https://dictionary.cambridge.org/dictionary/english/bark)
- [branch](https://dictionary.cambridge.org/dictionary/english/branch)
- [twig](https://dictionary.cambridge.org/dictionary/english/twig)
- [sapling](https://dictionary.cambridge.org/dictionary/english/sapling)
- [stump](https://dictionary.cambridge.org/dictionary/english/stump)
- [cut down](https://dictionary.cambridge.org/dictionary/english/cut-down)
- [put down roots](https://dictionary.cambridge.org/dictionary/english/put-down-roots)
- [be barking up the wrong tree](https://dictionary.cambridge.org/dictionary/english/be-barking-up-the-wrong-tree)
- [out on a limb](https://dictionary.cambridge.org/dictionary/english/out-on-a-limb)
- [touch wood](https://dictionary.cambridge.org/dictionary/english/touch-wood)
- [not see the wood for the trees](https://dictionary.cambridge.org/dictionary/english/not-see-the-wood-for-the-trees)

## Catalog and release boundary

Frontend `src/data/englishTreesExpansion.json` and API `assets/fillwords/en-ru.trees-20261213.json` are byte-identical. The seed extends fresh installs additively; it does not overwrite existing authoritative server catalogs.

For an existing installation, obtain a fresh revisioned draft, merge additively, review, then use the normal save/publish flow when authorized:

~~~sh
node scripts/fillword-catalog.mjs merge current-draft.json assets/fillwords/en-ru.trees-20261213.json trees-draft.json
node scripts/fillword-catalog.mjs check trees-draft.json
~~~

Work is confined to feature branches. No master merge, site deployment, live-catalog publication, production database writes or browser QA.

## Verification

- Baseline audit preserved all 1,656 previous meanings, 86 previous chapters and every previous expression source unchanged. The twelve new spellings were absent from the previous seed. All new words and six expressions occur in the lesson body. Client/server packs are byte-identical; compact catalog: 287,882 UTF-8 bytes (850,000-byte limit).
- Targeted ESLint and diff whitespace checks passed.
- All 96 frontend tests across eight suites passed, including all 154 expansion boards, all accepted expression answers, dictionary/course separation, searchable reader navigation, independently saved practice and resumable dialogues. Existing reader tests used a 30-second CLI timeout; defaults were not changed.
- API build, isolated Mongo catalog integration (HTTP, authorization, seed, concurrency, publication/restoration) and all three existing merge tests passed. The pre-existing duplicate expiresAt index warning remains.
- Real offline CLI merge preserved revisions 108/109, version/dirty metadata and an independent editor title edit, reproduced the additive seed, passed publication validation and was byte-idempotent on reimport. No server calls or production writes.
- TypeScript and sequential web/Android web-asset builds passed. Size checks: main JS 399.12 KiB (web) / 395.51 KiB (Android), below the unchanged 400 KiB limit; main CSS 120.01 KiB, below 160 KiB. New topic and expression IDs confirmed in both compiled profiles. No APK, device or browser tests were run.

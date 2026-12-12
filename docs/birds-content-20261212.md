# English birds and observation pack — 2026-12-12

## Scope

**Птицы и наблюдение за ними** adds one B1 campaign chapter, one module and two six-word fillwords linked to textbook chapter 23.

- 12 new meanings / spellings: sparrow, owl, eagle, feather, beak, wing, nest, flock, perch, hatch, migrate, chirp.
- Six expressions: take flight, spread your wings, a bird's-eye view, birds of a feather, an early bird, as free as a bird.
- Original Russian explanation, reference table, six-turn bilingual dialogue, six gap questions and four situation/order questions. Covers a/an, countability, flock of, perch on, hatch versus lay eggs, migrate south/to, simple versus continuous descriptions, irregular forms, possessive pronouns, spelling, literal/figurative meanings and register.
- The dialogue checks whether the learner distinguishes observation from an unsupported conclusion about unseen chicks. The idiom birds of a feather is not automatically pejorative; early-bird tickets need not be for a morning event. B1/B2 guides link the reference. Optional enrichment, not a mandatory CEFR inventory.
- No UI, dependency, Buryat/Czech data/progress or recorded-audio changes. Type-only topic import keeps the lesson out of the near-full entry bundle.

## Compatibility

Stable new practice ID: `en-23-birds-watching-expressions`. Twenty core vocabulary lessons, 28 textbook chapters, previous content and progress IDs stay intact. The dialogue is searchable/resumable self-directed practice without pronunciation scoring or chapter-completion credit.

Resulting bundled content: 85 campaign chapters, 279 games, 1,644 seed meanings, 450 expressions across 75 topics, 282 reading sections, 90 reference tables and 1,222 scored questions.

## Editorial references

Checked definitions and relevant usage on these 18 public Cambridge pages on 2026-12-12. Explanations, translations, dialogue and exercises are original. Broad dictionary descriptions of birds are not treated as universal biological rules; the lesson avoids claiming that all owls are nocturnal or all birds migrate. No claim is made that every item is required at B1.

- [sparrow](https://dictionary.cambridge.org/dictionary/english/sparrow)
- [owl](https://dictionary.cambridge.org/dictionary/english/owl)
- [eagle](https://dictionary.cambridge.org/dictionary/english/eagle)
- [feather](https://dictionary.cambridge.org/dictionary/english/feather)
- [beak](https://dictionary.cambridge.org/dictionary/english/beak)
- [wing](https://dictionary.cambridge.org/dictionary/english/wing)
- [nest](https://dictionary.cambridge.org/dictionary/english/nest)
- [flock](https://dictionary.cambridge.org/dictionary/english/flock)
- [perch](https://dictionary.cambridge.org/dictionary/english/perch)
- [hatch](https://dictionary.cambridge.org/dictionary/english/hatch)
- [migrate](https://dictionary.cambridge.org/dictionary/english/migrate)
- [chirp](https://dictionary.cambridge.org/dictionary/english/chirp)
- [take-flight](https://dictionary.cambridge.org/dictionary/english/take-flight)
- [spread-your-wings](https://dictionary.cambridge.org/dictionary/english/spread-your-wings)
- [a-bird-s-eye-view](https://dictionary.cambridge.org/dictionary/english/a-bird-s-eye-view)
- [birds-of-a-feather](https://dictionary.cambridge.org/dictionary/english/birds-of-a-feather)
- [early-bird](https://dictionary.cambridge.org/dictionary/english/early-bird)
- [as-free-as-a-bird](https://dictionary.cambridge.org/dictionary/english/as-free-as-a-bird)

## Catalog and release boundary

Frontend `src/data/englishBirdsExpansion.json` and API `assets/fillwords/en-ru.birds-20261212.json` are byte-identical. The seed extends fresh installs additively; it does not overwrite existing authoritative server catalogs.

For an existing installation, obtain a fresh revisioned draft, merge additively, review, then use the normal save/publish flow when authorized:

~~~sh
node scripts/fillword-catalog.mjs merge current-draft.json assets/fillwords/en-ru.birds-20261212.json birds-draft.json
node scripts/fillword-catalog.mjs check birds-draft.json
~~~

Work is confined to feature branches. No master merge, site deployment, live-catalog publication, production database writes or browser QA.

## Verification

- Baseline audit preserved all 1,632 previous meanings, 84 previous chapters and the previous expression source unchanged. All twelve new spellings were absent from the previous seed and appear in the decoded lesson text, as do all six expressions. Client/server packs are byte-identical; compact catalog: 283,846 UTF-8 bytes (850,000-byte limit).
- Targeted ESLint and diff whitespace checks passed.
- All 93 frontend checks across seven suites passed, including all 150 expansion boards, all accepted expression answers, dictionary/course separation, searchable reader navigation, independently saved practice and resumable dialogues. Existing reader tests used a 30-second CLI timeout; defaults were not changed.
- API build, isolated Mongo catalog integration (HTTP, authorization, seed, concurrency, publication/restoration) and all three existing merge tests passed. The pre-existing duplicate expiresAt index warning remains.
- Real offline CLI merge preserved revisions 104/105, version/dirty metadata and an independent editor title edit, reproduced the additive seed, passed publication validation and was byte-idempotent on reimport. No server calls or production writes.
- TypeScript and sequential web/Android web-asset builds passed. Size checks: main JS 399.12 KiB (web) / 395.51 KiB (Android), below the unchanged 400 KiB limit; main CSS 120.01 KiB, below 160 KiB. No APK, device or browser tests were run.

# English reptiles and amphibians pack — 2026-12-13

## Scope

**Рептилии и земноводные** adds one B1 campaign chapter, one module and two six-word fillwords linked to textbook chapter 23.

- 12 new meanings and spellings: snake, lizard, tortoise, crocodile, reptile, scale, frog, toad, newt, tadpole, amphibian, salamander. Existing turtle is reused in explanations without another dictionary card.
- Six expressions: come out of your shell, stick your neck out, have a frog in your throat, crocodile tears, a snake in the grass, leap at a chance.
- Original Russian explanation, reference table, six-turn bilingual dialogue, six gap questions and four situation/order questions. Covers countability, a/an, plurals, present simple/continuous, pronoun agreement, come/came, stick/stuck, shed/shed and leapt/leaped; explanations distinguish literal observations from figurative meanings and evaluative language.
- Explains turtle/tortoise usage in British and American English, scales as individual pieces of the skin covering, newts as amphibians rather than lizards, typical but non-universal frog/toad features and variation in amphibian life cycles. The shell idiom is not a claim that a tortoise can leave its shell. A frog in your throat describes difficulty speaking, not unwillingness to answer.
- Dialogue asks the learner to identify uncertainty about an animal, explain a request to read aloud and accept a club activity. Three choices test classification, regional vocabulary and dialogue comprehension; the order question tests came out of her shell.
- B1/B2 guides link the reference. Optional enrichment, not a mandatory CEFR inventory. No UI, dependency, Buryat/Czech data/progress or recorded-audio changes. A type-only topic import keeps the lesson out of the near-full entry bundle.

## Compatibility

Stable new practice ID: `en-23-reptiles-amphibians-expressions`. Twenty core vocabulary lessons, 28 textbook chapters, previous content and progress IDs stay intact. The dialogue is searchable/resumable self-directed practice without pronunciation scoring or chapter-completion credit.

Resulting bundled content: 90 campaign chapters, 289 games, 1,704 seed meanings, 480 expressions across 80 topics, 292 reading sections, 95 reference tables and 1,272 scored questions.

## Editorial references

Checked definitions on these 19 public Cambridge pages on 2026-12-13. Explanations, translations, dialogue and exercises are original. Initial possessive/legacy idiom URLs redirected to the canonical entries below. Checked the animal-covering sense of scale separately from its measurement and musical senses; checked turtle for the broader American usage.

- [snake](https://dictionary.cambridge.org/dictionary/english/snake)
- [lizard](https://dictionary.cambridge.org/dictionary/english/lizard)
- [tortoise](https://dictionary.cambridge.org/dictionary/english/tortoise)
- [crocodile](https://dictionary.cambridge.org/dictionary/english/crocodile)
- [reptile](https://dictionary.cambridge.org/dictionary/english/reptile)
- [scale](https://dictionary.cambridge.org/dictionary/english/scale)
- [frog](https://dictionary.cambridge.org/dictionary/english/frog)
- [toad](https://dictionary.cambridge.org/dictionary/english/toad)
- [newt](https://dictionary.cambridge.org/dictionary/english/newt)
- [tadpole](https://dictionary.cambridge.org/dictionary/english/tadpole)
- [amphibian](https://dictionary.cambridge.org/dictionary/english/amphibian)
- [salamander](https://dictionary.cambridge.org/dictionary/english/salamander)
- [turtle](https://dictionary.cambridge.org/dictionary/english/turtle)
- [come out of shell](https://dictionary.cambridge.org/dictionary/english/come-out-of-shell)
- [stick neck out](https://dictionary.cambridge.org/dictionary/english/stick-neck-out)
- [frog in throat](https://dictionary.cambridge.org/dictionary/english/frog-in-throat)
- [crocodile tears](https://dictionary.cambridge.org/dictionary/english/crocodile-tears)
- [snake in the grass](https://dictionary.cambridge.org/dictionary/english/snake-in-the-grass)
- [leap at](https://dictionary.cambridge.org/dictionary/english/leap-at)

## Catalog and release boundary

Frontend `src/data/englishReptilesExpansion.json` and API `assets/fillwords/en-ru.reptiles-20261213.json` are byte-identical. The seed extends fresh installs additively; it does not overwrite existing authoritative server catalogs.

For an existing installation, obtain a fresh revisioned draft, merge additively, review, then use the normal save/publish flow when authorized:

~~~sh
node scripts/fillword-catalog.mjs merge current-draft.json assets/fillwords/en-ru.reptiles-20261213.json reptiles-draft.json
node scripts/fillword-catalog.mjs check reptiles-draft.json
~~~

Work is confined to feature branches. No master merge, site deployment, live-catalog publication, production database writes or browser QA.

## Verification

- Baseline audit preserved all 1,692 previous meanings, 89 previous chapters and every previous expression topic file unchanged. All twelve new spellings were absent from the seed. All words and six expression names occur in the lesson body. Client/server packs are byte-identical; compact catalog: 294,021 UTF-8 bytes (850,000-byte limit).
- Targeted ESLint and diff whitespace checks passed.
- API build, isolated Mongo catalog integration (HTTP, authorization, seed, concurrency, publication/restoration) and all three existing merge tests passed. The pre-existing duplicate expiresAt index warning remains.
- Real offline CLI merge preserved revisions 114/115, version/dirty metadata and an independent editor title edit, reproduced the additive seed, passed publication validation and was byte-idempotent on reimport. No server calls or production writes.
- All 99 targeted frontend tests across eight suites passed in aggregate. The initial run identified the unchanged 474-expression count assertion; updated both count assertions to 480, then all 59 content tests passed. The other seven suites had passed unchanged. Coverage includes all 160 expansion boards, all accepted expression answers, dictionary/course separation, searchable reader navigation, independently saved practice and resumable dialogues. Existing reader tests used a 30-second CLI timeout; defaults were not changed.
- TypeScript and sequential web/Android web-asset builds passed. Size checks: main JS 399.12 KiB (web) / 395.51 KiB (Android), below the unchanged 400 KiB limit; main CSS 120.01 KiB, below 160 KiB. New topic, expression and puzzle IDs confirmed in both compiled profiles. No APK, device or browser tests were run.

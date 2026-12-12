# English sound and listening pack — 2026-12-12

## Scope

**Звуки вокруг нас** adds one B1 campaign chapter, one module and two six-word fillwords linked to textbook chapter 23, where the full lesson lives.

- 12 new meanings / spellings: whisper, murmur, rustle, rattle, squeak, creak, buzz, hiss, hum, roar, volume, deafening.
- Six expressions: speak up, keep your voice down, make a noise, loud and clear, as quiet as a mouse, fall on deaf ears.
- Original Russian explanation, reference table, six-turn bilingual dialogue, six gap questions and four situation/order questions. Covers sound versus noise, volume versus pitch, overlapping sources of squeaks/creaks, whisper versus murmur, hum/hummed/humming, literal and figurative meanings, irregular spoke/kept/fell, and polite requests about volume rather than speech speed.
- Existing echo, ring a bell and music to your ears are reused, not duplicated. B1/B2 guides link the reference. Specialist vocabulary and idioms are optional extension material, not a mandatory CEFR inventory.
- No UI, dependencies, Buryat/Czech data/progress or recorded-audio changes. The topic imports its model type only; content stays outside the nearly-full main entry bundle.

## Compatibility

Stable new practice ID: `en-23-sound-listening-expressions`. Twenty core vocabulary lessons, 28 textbook chapters, previous content and progress IDs stay intact. The dialogue is searchable/resumable self-directed practice without automatic pronunciation scoring or chapter-completion credit.

Resulting bundled content: 78 campaign chapters, 265 games, 1,560 seed meanings, 408 expressions across 68 topics, 268 reading sections, 83 reference tables and 1,152 scored questions.

## Editorial references

Checked Cambridge public HTML definitions on 2026-12-12 for the twelve vocabulary entries and the five supplementary pages below. The quiet page also supplies the as quiet as a mouse example. Explanations, translations, dialogue and exercises are original. No claim is made that every vocabulary item is required at B1.

- [whisper](https://dictionary.cambridge.org/dictionary/english/whisper)
- [murmur](https://dictionary.cambridge.org/dictionary/english/murmur)
- [rustle](https://dictionary.cambridge.org/dictionary/english/rustle)
- [rattle](https://dictionary.cambridge.org/dictionary/english/rattle)
- [squeak](https://dictionary.cambridge.org/dictionary/english/squeak)
- [creak](https://dictionary.cambridge.org/dictionary/english/creak)
- [buzz](https://dictionary.cambridge.org/dictionary/english/buzz)
- [hiss](https://dictionary.cambridge.org/dictionary/english/hiss)
- [hum](https://dictionary.cambridge.org/dictionary/english/hum)
- [roar](https://dictionary.cambridge.org/dictionary/english/roar)
- [volume](https://dictionary.cambridge.org/dictionary/english/volume)
- [deafening](https://dictionary.cambridge.org/dictionary/english/deafening)
- [speak-up](https://dictionary.cambridge.org/dictionary/english/speak-up)
- [loud-and-clear](https://dictionary.cambridge.org/dictionary/english/loud-and-clear)
- [fall-on-deaf-ears](https://dictionary.cambridge.org/dictionary/english/fall-on-deaf-ears)
- [quiet](https://dictionary.cambridge.org/dictionary/english/quiet)
- [noise](https://dictionary.cambridge.org/dictionary/english/noise)

## Catalog and release boundary

Frontend `src/data/englishSoundExpansion.json` and API `assets/fillwords/en-ru.sound-20261212.json` are byte-identical. The seed extends fresh installs additively; it does not overwrite existing authoritative server catalogs.

For an existing installation, obtain a fresh revisioned draft, merge additively, review, then use the normal save/publish flow when authorized:

~~~sh
node scripts/fillword-catalog.mjs merge current-draft.json assets/fillwords/en-ru.sound-20261212.json sound-draft.json
node scripts/fillword-catalog.mjs check sound-draft.json
~~~

Work is confined to feature branches. No master merge, site deployment, live-catalog publication, production database writes or browser QA.

## Verification

- Baseline audit preserved all 1,548 previous meanings, 77 previous chapters and the prior expression source unchanged. Twelve new spellings were absent from the previous seed and appear in the linked lesson. Client/server packs are byte-identical; compact catalog: 268,474 UTF-8 bytes (850,000-byte limit).
- API build, isolated Mongo catalog integration (HTTP, authorization, seed, concurrency, publication/restoration) and all three existing merge tests passed. The pre-existing duplicate expiresAt index warning remains.
- Real offline CLI merge preserved revisions 90/91, version/dirty metadata and an independent editor title edit, reproduced the additive seed, passed publication validation and was byte-idempotent on reimport. No server calls or production writes.
- All 73 distinct frontend checks across seven selected suites passed, including all 136 expansion boards, all accepted expression answers, dictionary/course separation, searchable reader navigation, independently saved practice and resumable dialogues. The first run exposed one stale expected expression count (402 versus 408); after updating the count, all 47 content checks passed on retry. Used a 30-second CLI test timeout for the established reader test; no defaults changed.
- Targeted ESLint passed.
- TypeScript and sequential web/Android web-asset builds passed. Bundle checks passed: main JS 399.12 KiB (web) / 395.51 KiB (Android), below the unchanged 400 KiB limit; main CSS 120.01 KiB, below 160 KiB. No APK, device or browser tests were run. Diff whitespace check passed.

# English clothing and care pack — 2026-12-11

## Scope

- **Одежда и уход за вещами**: one B1 campaign chapter, two modules and four six-word fillwords linked to textbook chapters 10 (comparison) and 18 (passive).
- 24 new meanings / 21 new spellings: cotton, wool, silk, linen, denim, fabric; sleeve, cuff, collar, hem, seam, zip; striped, checked, plain, tight, loose, lining; shrink, fade, mend, stitch, needle, thread.
- Existing linen (household linen), collar (pet collar) and fade (musical fade) senses remain. Existing laundry, detergent, stain, rinse, iron, try on and hang up are reused, not duplicated.
- 12 expressions, 20 scored exercises, two explanatory/reference sections and two original six-turn bilingual dialogues. Russian explanations retained. Specialist vocabulary and idioms are optional thematic enrichment, not a mandatory B1 word list.
- Explains materials/countability, zip/zipper, fit/suit/match, too/enough, put on/take off/wear, dress up, fit like a glove, roll up your sleeves and wear your heart on your sleeve, including neutral alternatives and literal/figurative contexts.
- Covers checked/plain/striped, loose/lose, shrink/shrank/shrunk, wash out, sew on, turn inside out, zip up, button up, wear thin, separable verbs, sew/sewed/sewn (also sewed as participle), Present Perfect Passive and having repairs done. Garment-care examples defer to the garment label.
- No UI, dependencies, Buryat/Czech data/progress or recorded-audio changes.

## Compatibility

Uses existing multi-topic composition with stable new practice IDs:

- `en-10-clothing-fit-expressions`
- `en-18-clothing-care-expressions`

Twenty core vocabulary lessons, 28 textbook chapters, previous content and progress IDs remain intact. A2 guides link clothing/fit as enrichment; B1 guides link both topics. Dialogues are searchable/resumable self-directed practice and do not award scores or chapter completion. The new source module imports its model type only; content stays outside the nearly-full main entry bundle.

## Editorial references

Checked Cambridge definition blocks from public HTML on 2026-12-11. Explanations, translations, questions and dialogues are original. Readability extraction omitted some definitions, so the checks used the actual definition blocks, not the dictionary navigation or corpus examples.

- [linen](https://dictionary.cambridge.org/dictionary/english/linen), [shrink](https://dictionary.cambridge.org/dictionary/english/shrink), [sew](https://dictionary.cambridge.org/dictionary/english/sew).
- [dress up](https://dictionary.cambridge.org/dictionary/english/dress-up), [fit like a glove](https://dictionary.cambridge.org/dictionary/english/fit-like-a-glove).
- [roll up your sleeves](https://dictionary.cambridge.org/dictionary/english/roll-up-sleeves), [wear your heart on your sleeve](https://dictionary.cambridge.org/dictionary/english/wear-heart-on-sleeve).
- [wash out](https://dictionary.cambridge.org/dictionary/english/wash-out), [wear thin](https://dictionary.cambridge.org/dictionary/english/wear-thin).

## Catalog and release boundary

Frontend `src/data/englishClothingExpansion.json` and API `assets/fillwords/en-ru.clothing-20261211.json` are byte-identical. The seed extends fresh installs additively; it does not overwrite existing authoritative server catalogs.

For an existing installation, obtain a fresh revisioned draft, merge additively, review, then use the normal save/publish flow when authorized:

~~~sh
node scripts/fillword-catalog.mjs merge current-draft.json assets/fillwords/en-ru.clothing-20261211.json clothing-draft.json
node scripts/fillword-catalog.mjs check clothing-draft.json
~~~

Work is confined to feature branches. No master merge, site deployment, live-catalog publication, production database writes or browser QA. Feature-branch pushes do not trigger release image workflows.

## Resulting bundled content

- 60 campaign chapters, 229 games and 1,344 single-word seed meanings.
- 300 expressions; 28 textbook chapters, 232 reading sections, 65 reference tables and 972 scored questions.

## Verification

- All 81 distinct checks passed across eight selected frontend suites, which exercised dictionary deduplication/search, generation of all 100 expansion boards, answer keys, reader navigation, inline rule review, independently saved practice and resumable dialogues. The initial run passed 80/81 checks; the remaining check expected the established wording «самостоятельная» in the new dialogue task. The copy was aligned to «самостоятельная речевая практика» and all 29 checks in the affected suite passed on rerun. Project timeouts and budgets were unchanged; one worker and the established CLI timeout of 30 seconds were used.
- A temporary baseline comparison preserved all 288 previous expressions, 48 topics, generated sections/practices, base chapter data, references and campaign content. Every new word occurs in its linked explanation; guide references resolve. The temporary test was removed after passing.
- API build, isolated Mongo catalog integration and all three existing merge tests passed. Actual offline CLI merge preserved synthetic fixture revisions 55/56, version/dirty metadata and an independent editor title edit, reproduced the additive seed, passed publication validation and was byte-idempotent on reimport. Client/server packs match byte for byte; previous seed entries remain unchanged. No server requests or production writes were used for CLI checks. The existing duplicate `expiresAt` index warning remains.
- Targeted ESLint, TypeScript, web and Android web-asset builds and size checks passed. Main JS is 399.20 KiB web / 395.60 KiB Android (400 KiB limit); main CSS is 119.94 KiB (160 KiB limit). No budgets were raised. No APK, device or browser tests were run.

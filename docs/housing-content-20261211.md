# English housing and neighbourhood pack — 2026-12-11

## Scope

- Four fillwords in **Жильё и район: переезд и ориентиры**, with two modules linked to chapter 3 (nouns, articles and possession) and chapter 5 (there is/are and location).
- 24 additional meanings and 23 new spellings. The noun flat adds «квартира» without replacing the existing adjective «ровный». Six single words per game; previous games, progress IDs and twenty core vocabulary lessons stay unchanged.
- 12 expressions with original bilingual examples, Russian usage notes and individual gap exercises. Eight further situation/order questions make 20 scored exercises, saved separately as en-03-expressions and en-05-expressions.
- Two theory sections/reference tables and two bilingual dialogues (twelve turns), accessible from the A1/A2 reference guides. Reading anchors and expression practice retain their existing independent progress model.
- Housing module explains flat/apartment, studio, bungalow/cottage, building/property, lodger/landlord/tenant, lease/tenancy/rental and unfurnished. Practises a/an by the next sound, an unfurnished studio, first versus subsequent mention and my without an article. Distinguishes look for/find, move in/move into, move out/move out of and settle in. Feel at home is contrasted with the already-existing invitation make yourself at home; that invitation is not duplicated. A roof over your head includes a neutral alternative and changing pronouns/plurals.
- Location module teaches attic/basement/hallway/driveway, upstairs/downstairs without to, British pavement versus American sidewalk, singular/plural crossroads, underpass/alley and suburb/neighbourhood. Practises there is/are and Is there…?, across from, next door to, around the corner and within walking distance of. Get your bearings and a stone’s throw from have neutral explanations; an idiom does not promise an exact distance. Downstairs does not necessarily mean in the basement.
- Introductory chapters keep their original route and questions. A2 is a thematic campaign label, not a claim that every term belongs to an official CEFR word list. Rental terminology and idioms are explicitly optional enrichment, not compulsory A1 vocabulary. Text tasks do not assess pronunciation or oral performance.
- All situations, examples and dialogue are original. Russian explanations retained. Buryat/Czech data, progress and recorded audio are unchanged. No dependency or UI flow added; new vocabulary stays outside the nearly-full main entry bundle.

## Editorial references

Checked Cambridge definition blocks on 2026-12-11. Readable-page extraction omitted the definitions, so the public HTML definition blocks were inspected. Teaching text, translations and exercises are original:

- [settle in](https://dictionary.cambridge.org/dictionary/english/settle-in): becoming familiar and comfortable in a new place, not merely moving belongings.
- [a roof over your head](https://dictionary.cambridge.org/dictionary/english/roof-over-head): a place to live, not a guarantee of ownership.
- [bearings](https://dictionary.cambridge.org/dictionary/english/bearings): understanding directions and positions, knowing where you are.
- [a stone’s throw](https://dictionary.cambridge.org/dictionary/english/stone-s-throw): a very short distance, not a precise measurement.
- [lodger](https://dictionary.cambridge.org/dictionary/english/lodger): someone paying for a place to sleep in someone else’s home; not the landlord.
- [upstairs](https://dictionary.cambridge.org/dictionary/english/upstairs): towards or on the upper floor(s); used here as an adverb.

## Catalog and release boundary

Frontend src/data/englishHousingExpansion.json matches API assets/fillwords/en-ru.housing-20261211.json byte for byte. The seed extends the previous catalog additively for new installations; earlier packs remain unchanged.

For an existing installation, use a freshly exported revisioned draft, additive import, review and the normal save/publish flow when releasing:

~~~sh
node scripts/fillword-catalog.mjs merge current-draft.json assets/fillwords/en-ru.housing-20261211.json housing-draft.json
node scripts/fillword-catalog.mjs check housing-draft.json
~~~

A frontend deployment alone does not add games to an existing authoritative server catalog. This pack does not deploy the site, publish a live catalog, build an APK or write production data. No browser QA, per the user’s preference.

## Resulting local content

- 45 campaign chapters, 181 games, 1,056 single-word meanings in the seed.
- 156 expressions; 1,212 bundled English dictionary entries.
- 28 textbook chapters, 184 reading sections, 41 reference tables, 732 scored questions across chapter tests and practice sets.

## Verification

- All 61 frontend tests passed across seven suites: content integration, offline dictionary, catalog fallback, reader/progress, reading navigation and applied reading situations.
- Content checks generated all 52 expansion boards and verified letters, adjacency and non-overlapping paths. All 24 new words occur in the linked explanations. Expression practice and dialogue anchors remain separately saved without awarding chapter-test or reading completion.
- Web/TypeScript build and changed-file lint passed (two existing unrelated hook warnings in App.tsx and WordDetailScreen.tsx). Main JS remains 399.04 KB / 400 KB; CSS 119.91 KB / 160 KB. No size budget was raised.
- Android web-asset profile build and size check passed: main JS 395.46 KB / 400 KB; CSS 119.91 KB / 160 KB. This is not an APK, device or browser test.
- API build, isolated Mongo replica-set catalog integration and all three existing merge tests passed. Integration covers HTTP authorization, initialization, concurrent edits, publication and restoration without production access. The existing duplicate expiresAt index warning remains outside this content change.
- Actual offline CLI merge of the pre-run seed and housing pack exactly reproduced the new seed, retained revision 31 and draft metadata, and produced identical bytes on reimport. A separate revision-32 draft retained an independent editor’s chapter-title change. Publication validation passed for both merged drafts. Every prior seed entry remains unchanged and frontend/API pack files are byte-identical.

## Source checkpoint

Task-scoped changes belong on the existing frontend/API feature branches. No master merge, deployment or live-catalog publication is part of this pack. Push-triggered releases target master (Android releases may also use release tags); these feature-branch pushes do not request a release.

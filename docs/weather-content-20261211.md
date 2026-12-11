# English weather and plans pack — 2026-12-11

## Scope

- Four fillwords in two campaign chapters: **Погода и планы: понять прогноз** (A2 enrichment, textbook chapter 11) and **Погода и планы: выбрать занятие** (B1, chapter 16). Two modules, six single words per game. Existing puzzle IDs and twenty core vocabulary lessons stay unchanged.
- 24 additional meanings and 23 new spellings. Shower adds the rainfall sense without replacing «душ». All new words occur in the linked Russian lesson explanations. Frontend and API pack files are byte-identical; the seed is strictly additive.
- 12 expressions with original bilingual examples, usage notes and gap exercises; eight further situation/order questions make 20 scored exercises. Two theory/reference sections and two bilingual dialogues (twelve turns) are linked from the A2/B1 guides.
- Distinguishes drizzle/downpour/showers, breeze/gust, lightning/thunder, fog/mist, hail/sleet; explains British/American sleet usage and uncountable weather. Practises weather changes, forecasts with will/going to and present observations. Heatwave/drought are periods, not simply one hot/dry moment; humid does not necessarily mean rainy.
- Contrasts weather permitting with come rain or shine; practises real and imagined conditions, caught as the participle of catch, and wrap up warm/warmly. Optional idioms include every cloud has a silver lining and a storm in a teacup, with neutral explanations and register notes. Technical weather words and idioms are enrichment, not a compulsory CEFR word list. Oral role-play is unscored.
- Russian explanations retained. Buryat/Czech data, progress and recorded audio are unchanged. No dependency or browser flow added.

## Multiple expression topics per chapter

The previous composition used find by chapter and silently omitted any second topic. It now includes every matching topic, appending distinct reading sections and separately scored practice sets.

All 28 existing topics explicitly retain their legacy practiceId (en-NN-expressions). Their generated sections, question sets, titles and persisted keys are unchanged. New topics omit that override and receive a stable topic-derived key:

- en-11-weather-forecast-expressions
- en-16-weather-plans-expressions

New practice buttons include the topic title. IDs do not depend on array position, so reordering topics does not rename saved results. Keep existing chapter/topic/item IDs and legacy overrides stable when editing. New topic, section and practice IDs must be unique. New content lives in weatherExpressions.ts with a type-only model import; there is no runtime circular dependency.

## Editorial references

Checked Cambridge public HTML definition/usage blocks on 2026-12-11. Readable extraction omitted several definitions, so the public HTML was used. Examples, dialogues and Russian teaching text are original:

- [cloud over](https://dictionary.cambridge.org/dictionary/english/cloud-over): the sky becomes covered with clouds; the face-related sense is separate.
- [clear up](https://dictionary.cambridge.org/dictionary/english/clear-up): weather improves as cloud and rain disappear; other senses concern tidying or explaining.
- [warm up](https://dictionary.cambridge.org/dictionary/english/warm-up) and [brighten up](https://dictionary.cambridge.org/dictionary/english/brighten-up): temperature increase versus lighter, less cloudy weather.
- [weather](https://dictionary.cambridge.org/dictionary/english/weather): usage block explains weather permitting as if the weather is good enough.
- [come rain or shine](https://dictionary.cambridge.org/dictionary/english/come-rain-or-shine): whatever happens.
- [every cloud has a silver lining](https://dictionary.cambridge.org/dictionary/english/every-cloud-has-a-silver-lining): a positive aspect of an unpleasant situation.
- [a storm in a teacup](https://dictionary.cambridge.org/dictionary/english/storm-in-a-teacup): unnecessary anger or worry about something unimportant.
- [sleet](https://dictionary.cambridge.org/dictionary/english/sleet): wet, partly melted falling snow / partly frozen rain.

## Catalog and release boundary

Frontend src/data/englishWeatherExpansion.json matches API assets/fillwords/en-ru.weather-20261211.json. The seed extends the catalog for new installations; an existing authoritative server catalog is not overwritten by a seed or frontend deployment.

For an existing installation, use a fresh revisioned draft, additive import, review and the normal save/publish flow when releasing:

~~~sh
node scripts/fillword-catalog.mjs merge current-draft.json assets/fillwords/en-ru.weather-20261211.json weather-draft.json
node scripts/fillword-catalog.mjs check weather-draft.json
~~~

Work is confined to the existing feature branches. No master merge, site deployment, live-catalog publication, production-data writes or browser QA. Android web assets are not an APK/device test. Feature-branch pushes do not trigger release workflows.

## Resulting local content

- 49 campaign chapters, 189 games, 1,104 single-word meanings in the seed.
- 180 expressions; 1,284 bundled English dictionary meanings.
- 28 textbook chapters, 192 reading sections, 45 reference tables, 772 scored questions across base and practice sets.

## Verification

- 85 frontend tests passed across eight suites: dictionary, catalog, generated boards, book content/progress, reading navigation, existing expanded practice and the new multi-topic interaction. Tests generated all 60 expansion boards and checked letters, adjacency and non-overlapping paths.
- Regression checks cover separate old/new scores and errors, account isolation, old/new reading anchors, direct opening of the new practice, keeping unfinished answers when switching topics, unique DOM IDs, and stable practice IDs/question sets when topics are reordered.
- A comparison against the pre-run commit confirmed that all 168 earlier expressions and all 28 earlier generated practice sets/reading sections are unchanged. All 24 new words occur in the linked explanations; all 180 expression texts are unique.
- API build, isolated Mongo replica-set catalog integration and all three existing merge tests passed. No production service was used. The existing duplicate expiresAt index warning remains outside this change.
- Actual offline CLI merge of the pre-run seed and weather pack exactly reproduced the new seed, retained revision 35/version/dirty metadata and produced identical bytes on reimport. A revision-36 draft retained an independently edited chapter title. Both merged drafts passed publication validation; all previous seed entries remain unchanged.
- Web/TypeScript build and changed-file lint passed (two existing unrelated hook warnings). Main JS remains 399.04 KB / 400 KB; CSS 119.91 KB / 160 KB. No size budget was raised.
- Android web-asset profile build and size check passed: main JS 395.46 KB / 400 KB; CSS 119.91 KB / 160 KB. This is not an APK, device or browser test.

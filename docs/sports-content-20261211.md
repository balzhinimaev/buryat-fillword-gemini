# English sport and teamwork pack — 2026-12-11

## Scope

- Four six-word fillwords in **Спорт и командная игра**, with two modules linked to textbook chapters 15 (verb patterns) and 17 (result versus duration). The 20 core lessons and 28 textbook chapters retain their IDs.
- 24 new meanings / 23 new spellings: participants, training, venues, equipment and results. The noun **pitch** adds the British sports-field sense without replacing the existing verb «кратко представлять идею». Every new word appears in the linked Russian explanation.
- 12 expressions with original bilingual examples, usage notes and gap questions; eight situation/order questions make 20 scored exercises. Two theory/reference sections, two six-turn dialogues and guide links connect reading, practice and games.
- Teaches work out/workout, take up jogging, give up playing, decide to, enjoy training, take part in, British go in for and cheer them on. Distinguishes qualification from victory and win a match from beat an opponent; notes win–won–won and beat–beat–beaten.
- Contrasts have been training for two months / since October with have won three matches; finished yesterday requires Past Simple. Covers draw/tie, pitch/field, racket/racquet and fair play.
- Optional idioms: be in the running, throw in the towel, a level playing field, the ball is in your court and give it your best shot. Notes distinguish a chance from a result, equal conditions from equal outcomes, and making an effort from a promise of victory. Neutral alternatives are provided.
- Existing warm up, cool down, keep up with and get the ball rolling cards are not duplicated; sports usage is explained or reused in context. Specialist words and idioms are thematic enrichment, not a mandatory B1 list. Role-play remains unscored. Explanations/translations remain Russian; Buryat/Czech data, progress and recorded audio are unchanged.

## Compatibility

Uses existing multi-topic composition with stable new practice IDs:

- en-15-sports-training-expressions
- en-17-sports-results-expressions

No legacy IDs, practice results, base questions or earlier content are replaced. The new topic module has a type-only model import. No dependency or UI flow is added. References are linked from B1, with optional result/idiom enrichment also linked from B2.

## Editorial references

Checked the public Cambridge definition blocks on 2026-12-11; direct public HTML was used where readable extraction omitted definitions. Teaching text, examples and dialogues are original:

- [work out](https://dictionary.cambridge.org/dictionary/english/work-out), [take up](https://dictionary.cambridge.org/dictionary/english/take-up), [give up](https://dictionary.cambridge.org/dictionary/english/give-up): exercise, beginning an activity and stopping an activity/attempt.
- [take part in](https://dictionary.cambridge.org/dictionary/english/take-part-in), [go in for](https://dictionary.cambridge.org/dictionary/english/go-in-for), [cheer on](https://dictionary.cambridge.org/dictionary/english/cheer-on): participation, interests and encouragement.
- [qualify](https://dictionary.cambridge.org/dictionary/english/qualify), [stamina](https://dictionary.cambridge.org/dictionary/english/stamina), [draw](https://dictionary.cambridge.org/dictionary/english/draw): entry through qualification, endurance and tied scores.
- [pitch](https://dictionary.cambridge.org/dictionary/english/pitch), [court](https://dictionary.cambridge.org/dictionary/english/court), [track](https://dictionary.cambridge.org/dictionary/english/track), [racket](https://dictionary.cambridge.org/dictionary/english/racket): selected sports meanings rather than unrelated senses.
- [fair play](https://dictionary.cambridge.org/dictionary/english/fair-play), [in the running](https://dictionary.cambridge.org/dictionary/english/in-the-running), [throw in the towel](https://dictionary.cambridge.org/dictionary/english/throw-in-the-towel): fair treatment, continuing eligibility/chance and admitting defeat.
- [a level playing field](https://dictionary.cambridge.org/dictionary/english/level-playing-field), [the ball is in someone’s court](https://dictionary.cambridge.org/dictionary/english/ball-is-in-court), [give something your best shot](https://dictionary.cambridge.org/dictionary/english/give-your-best-shot): figurative meanings and scope.

## Catalog and release boundary

Frontend `src/data/englishSportsExpansion.json` and API `assets/fillwords/en-ru.sports-20261211.json` contain the same additive pack. The seed extends fresh installations; it does not overwrite an existing authoritative server catalog.

For an existing installation, obtain a fresh revisioned draft, merge additively, review, then use the normal save/publish flow:

~~~sh
node scripts/fillword-catalog.mjs merge current-draft.json assets/fillwords/en-ru.sports-20261211.json sports-draft.json
node scripts/fillword-catalog.mjs check sports-draft.json
~~~

Work is confined to the existing feature branches. No master merge, site deployment, live-catalog publication, production-data writes or browser QA. Feature-branch pushes do not trigger release image workflows.

## Resulting bundled content

- 54 campaign chapters, 205 games, 1,200 single-word meanings in the seed.
- 228 expressions.
- 28 textbook chapters, 208 reading sections, 53 reference tables, 852 scored questions across base and practice sets.

## Verification

- The pre-run runtime snapshot comparison preserved all 216 earlier expressions, all 36 earlier topics, every earlier generated reading/practice section, all base chapters and reference entries. The API seed is strictly additive; frontend/API packs are byte-identical. All 24 new meanings' spellings occur in their linked chapter explanations, and every level-guide reference resolves.
- All 89 frontend tests across eight relevant suites passed serially with one worker. This covers all 76 expansion boards' letters, adjacency and non-overlap; dictionary deduplication and course isolation; searchable theory; independently saved practice; reading navigation and multi-topic interaction. No browser QA was run.
- API build and isolated Mongo replica-set catalog integration passed, as did all three merge tests. The existing duplicate `expiresAt` index warning is unchanged.
- Actual offline CLI merge reproduced the additive seed, retained synthetic draft revision 43/version/dirty metadata and produced identical bytes on reimport. A revision-44 fixture retained an independent chapter-title edit. Both outputs passed publication validation without any server writes.
- Web/TypeScript build and changed-file lint passed (two existing unrelated hook warnings). Main JS remains 399.04 KiB / 400 KiB; CSS 119.91 KiB / 160 KiB. No budget or timeout was raised.
- Android web-asset profile build and size check passed: main JS 395.46 KiB / 400 KiB, CSS 119.91 KiB / 160 KiB. This is not an APK, device or browser test.

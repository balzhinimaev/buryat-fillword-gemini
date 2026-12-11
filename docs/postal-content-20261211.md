# English postal and delivery pack — 2026-12-11

## Scope

- **Почта и доставка**: one B1 campaign chapter, two modules and four six-word fillwords. Linked reading chapters: 10 (comparison and prices) and 18 (passive process/result).
- 24 new meanings and spellings: postage, envelope, sender, recipient, mailbox, signature; seal, enclose, attach, padded, prepaid, postmark; shipment, depot, redirect, notify, collection, undelivered; fragile, dent, torn, intact, unwrap, padding.
- 12 new expressions, two original six-turn bilingual dialogues, two explanatory/reference sections and 20 scored exercises. Explanations and translations remain Russian. Postal terminology and idioms are optional thematic enrichment, not a mandatory CEFR vocabulary list.
- Sending: send off, sign for, return to sender, postage included, by post, proof of delivery. Distinguishes sender/recipient, postmark/delivery confirmation, enclosing/sealing/attaching, prepaid/tracked delivery, and postage included/free service. Explains British post/American mail and mailbox/postbox usage, cheaper than and as ... as.
- Receiving: in transit, hold up, track down, keep someone posted, safe and sound, lose track of. Distinguishes a delivery delay from a lost shipment, tracking from finding, and in transit from ready for collection/delivered. Contrasts is being checked / has been delivered / was delivered yesterday. Includes hold–held–held, tear–tore–torn, lose–lost–lost, pronoun position and uncountable postage/padding.
- Pick up, drop off and send back already exist elsewhere; no duplicate expression cards are added. Dialogues and role-play are original; spoken work remains self-directed, not automatically assessed.

## Compatibility

Uses unchanged multi-topic composition with new stable practice IDs:

- en-10-postal-sending-expressions
- en-18-postal-status-expressions

The 20 core vocabulary lessons, 28 textbook chapters, earlier sections/questions, previous expression cards and progress IDs are retained. The source module imports its model type only. No UI, dependency, recorded audio, Buryat or Czech course changes are included. A2 guides link to postal-sending; B1 guides link to both topics.

This scheduled run used isolated frontend/API worktrees because navigation was being edited concurrently in the main checkout. Navigation changes are outside this commit.

## Editorial references

Checked public Cambridge definition blocks on 2026-12-11 (direct HTML where readable extraction omitted definitions). Teaching text, translations, questions and dialogues are original. Postal examples illustrate language, not a promise of any carrier's terms.

- [postage](https://dictionary.cambridge.org/dictionary/english/postage), [postmark](https://dictionary.cambridge.org/dictionary/english/postmark), [enclose](https://dictionary.cambridge.org/dictionary/english/enclose), [padded](https://dictionary.cambridge.org/dictionary/english/padded), [prepaid](https://dictionary.cambridge.org/dictionary/english/prepaid).
- [send off](https://dictionary.cambridge.org/dictionary/english/send-off), [sign for](https://dictionary.cambridge.org/dictionary/english/sign-for).
- [shipment](https://dictionary.cambridge.org/dictionary/english/shipment), [depot](https://dictionary.cambridge.org/dictionary/english/depot), [redirect](https://dictionary.cambridge.org/dictionary/english/redirect), [transit](https://dictionary.cambridge.org/dictionary/english/transit), [notify](https://dictionary.cambridge.org/dictionary/english/notify).
- [hold up](https://dictionary.cambridge.org/dictionary/english/hold-up), [track down](https://dictionary.cambridge.org/dictionary/english/track-down), [keep someone posted](https://dictionary.cambridge.org/dictionary/english/keep-posted), [safe and sound](https://dictionary.cambridge.org/dictionary/english/safe-and-sound), [lose track](https://dictionary.cambridge.org/dictionary/english/lose-track).

## Catalog and release boundary

Frontend `src/data/englishPostalExpansion.json` and API `assets/fillwords/en-ru.postal-20261211.json` are byte-identical. The API seed extends fresh installs; it does not overwrite an existing authoritative server catalog.

For an existing installation, obtain a fresh revisioned draft, merge additively, review, then use the normal save/publish flow:

~~~sh
node scripts/fillword-catalog.mjs merge current-draft.json assets/fillwords/en-ru.postal-20261211.json postal-draft.json
node scripts/fillword-catalog.mjs check postal-draft.json
~~~

Work is confined to feature branches. No master merge, site deployment, live-catalog publication, production database writes or browser QA. Feature-branch pushes do not trigger release image workflows.

## Resulting bundled content

- 55 campaign chapters, 209 games, 1,224 single-word seed meanings.
- 240 expressions.
- 28 textbook chapters, 212 reading sections, 55 reference tables and 872 scored questions.

## Verification

- 43 content, dictionary, catalog and additive-snapshot tests passed; the snapshot retained all 228 previous expressions, 38 earlier topics, earlier generated sections/practices, base chapters, references and campaign data. All 24 new words occur in the linked explanations; guide references resolve. The expansion tests generated all 80 expansion boards and checked letters, adjacency and non-overlap.
- Nine topic/usage integration tests passed. After rebasing onto the completed navigation commit `e15dd35`, all 23 reader and library-navigation tests passed with the default 5-second test timeout. Earlier attempts on the old long-list reader hit timeout limits, aggravated by overlapping builds/tests; no timeout setting was increased for this pack. Total: 75 passing selected checks across nine suites, including the temporary baseline comparison.
- API build, isolated Mongo catalog integration and all three merge tests passed. The existing duplicate `expiresAt` index warning remains. Actual offline CLI merge preserved revisions 45/46, version/dirty metadata and an independent editor title edit, reproduced the additive seed, passed publication validation and was byte-idempotent on reimport. The offline CLI checks made no network requests or server writes; integration used an isolated Mongo instance.
- Changed-file lint passed with two existing unrelated hook warnings. Web/Android profile build and size results are recorded below; Android checks concern web assets, not an APK or device test. No browser QA was run.
- Final combined builds passed after navigation integration: web: main JS 399.10 KiB / 400 KiB, CSS 119.91 KiB / 160 KiB; android: main JS 395.51 KiB / 400 KiB, CSS 119.91 KiB / 160 KiB. Content adds nothing to the main entry bundle compared with the navigation-only build. No size budget was raised.

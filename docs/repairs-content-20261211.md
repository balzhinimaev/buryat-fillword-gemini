# English repairs and tools pack — 2026-12-11

## Scope

- **Ремонт и инструменты**: one B1 campaign chapter, two modules and four six-word fillwords. Reading links: chapter 20 (relative clauses) and chapter 18 (passive and have something done).
- 24 new spellings/meanings: hammer, screwdriver, spanner, pliers, drill, chisel; nail, screw, bolt, nut, washer, hinge; clamp, sandpaper, workbench, toolbox, ladder, vice; tighten, loosen, assemble, dismantle, worn, spare.
- 12 expressions, 20 scored exercises, two explanatory/reference sections and two original six-turn bilingual dialogues. Russian explanations and translations retained. Specialist vocabulary and idioms are optional thematic enrichment, not a mandatory B1 word list.
- Tools and assembly: take apart, put together, hold in place, by hand, spare part and a rule of thumb. Explains separable verbs, pronoun position, pliers agreement, spanner/wrench, context-sensitive nail/nut/washer/drill and defining relative clauses with subject/object pronouns.
- Maintenance: break down, wear out, come loose, in working order, cut corners and elbow grease. Distinguishes loose/lose, worn/wear, vice/vise, ladder/stairs and uncountable sandpaper. Contrasts self-performed repair, commissioned repair and passive reporting, with neutral idiom alternatives.
- Existing repair, faulty, leak and handle meanings are not duplicated or replaced. No Buryat/Czech data/progress, UI, dependencies or recorded-audio changes.

## Compatibility

Uses unchanged multi-topic composition with stable new practice IDs:

- `en-20-repair-tools-expressions`
- `en-18-repair-maintenance-expressions`

The 20 core vocabulary lessons, 28 textbook chapters, earlier sections/questions and progress IDs remain intact. The new source module imports its model type only. B1 guides link both topics. Dialogues are searchable/resumable self-directed speaking practice and award neither scores nor chapter completion.

Work is isolated in sibling frontend/API worktrees. Content stays outside the nearly-full main entry bundle.

## Editorial references

Checked Cambridge definition blocks on 2026-12-11 through public HTML. Explanations, translations, questions and dialogues are original.

- [pliers](https://dictionary.cambridge.org/dictionary/english/pliers), [spanner](https://dictionary.cambridge.org/dictionary/english/spanner), [vice](https://dictionary.cambridge.org/dictionary/english/vice), [washer](https://dictionary.cambridge.org/dictionary/english/washer).
- [take apart](https://dictionary.cambridge.org/dictionary/english/take-apart), [put together](https://dictionary.cambridge.org/dictionary/english/put-together), [rule of thumb](https://dictionary.cambridge.org/dictionary/english/rule-of-thumb).
- [break down](https://dictionary.cambridge.org/dictionary/english/break-down), [wear out](https://dictionary.cambridge.org/dictionary/english/wear-out), [in working order](https://dictionary.cambridge.org/dictionary/english/in-working-order), [cut corners](https://dictionary.cambridge.org/dictionary/english/cut-corners), [elbow grease](https://dictionary.cambridge.org/dictionary/english/elbow-grease).

## Catalog and release boundary

Frontend `src/data/englishRepairsExpansion.json` and API `assets/fillwords/en-ru.repairs-20261211.json` are byte-identical. The seed extends fresh installs additively; it does not overwrite existing authoritative server catalogs.

For an existing installation, obtain a fresh revisioned draft, merge additively, review, then use the normal save/publish flow when authorized:

~~~sh
node scripts/fillword-catalog.mjs merge current-draft.json assets/fillwords/en-ru.repairs-20261211.json repairs-draft.json
node scripts/fillword-catalog.mjs check repairs-draft.json
~~~

Work is confined to feature branches. No master merge, site deployment, live-catalog publication, production database writes or browser QA. Feature-branch pushes do not trigger release image workflows.

## Resulting bundled content

- 58 campaign chapters, 221 games and 1,296 single-word seed meanings.
- 276 expressions; 28 textbook chapters, 224 reading sections, 61 reference tables and 932 scored questions.

## Verification

- All 58 selected frontend checks passed across eight suites, including generation of all 92 expansion boards, dictionary deduplication/search, answer keys, reader links, independent practice progress and resumable dialogue anchors. A temporary pre-run comparison preserved all 264 previous expressions, 44 topics, prior generated sections/practices, base chapter data, references and campaign content. Every new word appears in its linked explanation; guide references resolve. The temporary baseline test was removed after verification. Tests used one worker and the established CLI timeout of 30 seconds; project defaults and budgets were unchanged.
- API build, isolated Mongo catalog integration and all three existing merge tests passed. Actual offline CLI merge preserved synthetic fixture revisions 51/52, version/dirty metadata and an independent editor title edit, reproduced the additive seed, passed publication validation and was byte-idempotent on reimport. Frontend/API packs match byte for byte. No server requests or production writes were used for CLI checks. The existing duplicate `expiresAt` index warning remains.
- Changed-file ESLint and web/TypeScript build passed. Main JS is 399.16 KiB / 400 KiB and main CSS 119.91 KiB / 160 KiB, unchanged from the previous frontend revision. No size budget was raised.
- Android web-asset profile build and size check passed: main JS 395.56 KiB / 400 KiB, CSS 119.91 KiB / 160 KiB, unchanged from the previous frontend revision. This is not an APK, device or browser test; none were run.

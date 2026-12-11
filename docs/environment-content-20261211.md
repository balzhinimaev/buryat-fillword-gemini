# English environment and everyday habits pack — 2026-12-11

## Scope

- Four fillwords in the B1 campaign chapter **Природа и бережные привычки**: two modules linked to textbook chapters 9 (countability) and 18 (passive voice), six words per puzzle. Existing puzzle IDs, twenty core vocabulary lessons and 28 textbook chapters stay unchanged.
- 24 new meanings and 24 new spellings, checked against the existing seed. All new words occur in the linked Russian lesson explanations. Frontend and API pack files are byte-identical; the seed is strictly additive.
- 12 expressions with original bilingual examples, usage notes and gap exercises; eight further situation/order questions make 20 scored exercises. Two theory/reference sections and two bilingual dialogues (twelve turns) are linked from the A2/B1 guides. Specialist vocabulary and idioms are optional thematic enrichment, not a mandatory CEFR list.
- Explains litter/rubbish/waste, less waste versus fewer cups, reusable/disposable, reuse versus material recycling, compost/landfill/sorting and the limits of the word biodegradable. Disposal instructions remain context-dependent; dispose of does not imply recycle.
- Practises throw it away, cut down on, switch it off, use it up and dispose of it. Cut back on was already taught; its synonymy is acknowledged without duplicating that entry. Turn over a new leaf is explained figuratively with a neutral alternative.
- Covers habitats, wildlife, biodiversity, ecosystems, conservation, renewable resources, pollution and conserve/restore. Contrasts endangered with extinct; one species is versus several species are; die out versus phase out; are being phased out versus have been phased out; and the passive agent introduced by by.
- Adds make a difference, do your bit, in the long run and a drop in the ocean (also accepts bucket). Notes clarify scope and register: a small contribution is not necessarily no contribution. Role-play is unscored.
- Russian explanations retained. Buryat/Czech data, progress and recorded audio are unchanged. No new dependency or browser flow.

## Compatibility

Uses existing multi-topic composition, with new stable practice IDs:

- en-09-environment-everyday-expressions
- en-18-environment-protection-expressions

The existing en-09-expressions and en-18-expressions remain separate and unchanged. Keep chapter/topic/item IDs and legacy overrides stable. The new topic module uses a type-only model import, so there is no runtime import cycle. Content stays outside the nearly-full main entry bundle.

A comparison with the pre-run JSON snapshot confirms all 192 previous expressions, all 32 earlier topics' generated practice/reading sections, all base chapters and earlier reference entries unchanged. The comparison normalizes both sides to JSON so omitted optional properties are treated consistently. New vocabulary occurs in linked explanations, and guide reference IDs resolve.

## Editorial references

Checked public Cambridge definition blocks on 2026-12-11. Readable extraction omitted definitions on some pages, so their public HTML was used. Examples, dialogues and Russian teaching text are original:

- [throw away](https://dictionary.cambridge.org/dictionary/english/throw-away), [cut down](https://dictionary.cambridge.org/dictionary/english/cut-down), [switch off](https://dictionary.cambridge.org/dictionary/english/switch-off), [use up](https://dictionary.cambridge.org/dictionary/english/use-up), [dispose of](https://dictionary.cambridge.org/dictionary/english/dispose-of): distinct everyday actions and constructions.
- [turn over a new leaf](https://dictionary.cambridge.org/dictionary/english/turn-over-a-new-leaf): changing behaviour for the better.
- [die out](https://dictionary.cambridge.org/dictionary/english/die-out) and [phase out](https://dictionary.cambridge.org/dictionary/english/phase-out): disappearing versus gradually stopping use.
- [make a difference](https://dictionary.cambridge.org/dictionary/english/make-a-difference), [in the long run](https://dictionary.cambridge.org/dictionary/english/in-the-long-run), [a drop in the ocean](https://dictionary.cambridge.org/dictionary/english/drop-in-the-ocean): impact, longer-term outcomes and small relative scale.
- [rubbish](https://dictionary.cambridge.org/dictionary/english/rubbish), [biodegradable](https://dictionary.cambridge.org/dictionary/english/biodegradable), [recycle](https://dictionary.cambridge.org/dictionary/english/recycle), [wildlife](https://dictionary.cambridge.org/dictionary/english/wildlife), [conservation](https://dictionary.cambridge.org/dictionary/english/conservation), [renewable](https://dictionary.cambridge.org/dictionary/english/renewable): the environmental senses used here, not their unrelated senses.
- [species](https://dictionary.cambridge.org/dictionary/english/species), [endangered](https://dictionary.cambridge.org/dictionary/english/endangered) and [extinct](https://dictionary.cambridge.org/dictionary/english/extinct): species and the distinction between risk and disappearance.

## Catalog and release boundary

Frontend src/data/englishEnvironmentExpansion.json matches API assets/fillwords/en-ru.environment-20261211.json. The seed extends the catalog for new installations; an existing authoritative server catalog is not overwritten by a seed or frontend deployment.

When releasing to an existing installation, use a fresh revisioned draft, additive import, review and the normal save/publish flow:

~~~sh
node scripts/fillword-catalog.mjs merge current-draft.json assets/fillwords/en-ru.environment-20261211.json environment-draft.json
node scripts/fillword-catalog.mjs check environment-draft.json
~~~

Work is confined to the existing feature branches. No master merge, site deployment, live-catalog publication, production-data writes or browser QA. Android web assets are not an APK/device test. Feature-branch pushes do not trigger release workflows.

## Resulting local content

- 52 campaign chapters, 197 games, 1,152 single-word meanings in the seed.
- 204 expressions; 1,356 bundled English dictionary meanings.
- 28 textbook chapters, 200 reading sections, 49 reference tables, 812 scored questions across base and practice sets.

## Verification

- 85 frontend tests passed across eight suites, serially with one worker. Coverage includes dictionary deduplication, all 68 expansion boards (letters, adjacency and non-overlapping paths), book/reference links, reading navigation, independently saved practice and multi-topic interaction.
- Pre-run snapshot comparison preserved all earlier authored materials. The new pack's 24 words occur in the linked explanations; guide links resolve. Runtime dictionary count is 1,356. Previous seed entries are unchanged and frontend/API packs are byte-identical.
- API build, isolated Mongo replica-set catalog integration and all three existing merge tests passed. No production service was used. The existing duplicate expiresAt index warning remains outside this change.
- Actual offline CLI merge exactly reproduced the additive seed, retained synthetic draft revision 39/version/dirty metadata and produced identical bytes on reimport. A revision-40 fixture retained an independently edited chapter title. Both merged drafts passed publication validation; neither made server requests.
- Web/TypeScript build and changed-file lint passed (two existing unrelated hook warnings). Main JS remains 399.04 KB / 400 KB; CSS 119.91 KB / 160 KB. No size budget was raised.
- Android web-asset profile build and size check passed: main JS 395.46 KB / 400 KB; CSS 119.91 KB / 160 KB. This is not an APK, device or browser test.

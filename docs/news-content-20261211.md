# English news and sources pack — 2026-12-11

## Scope

- Four fillwords in **Новости и источники: вопросы и степень уверенности**, with two modules linked to chapter 22 (precise questions and word order) and chapter 25 (sources and degrees of certainty).
- 24 additional meanings, 23 new spellings. **coverage** adds the media-reporting sense without replacing the existing «охват» sense. Six single words per game; previous games, progress IDs and twenty core vocabulary lessons are unchanged.
- 12 expressions with original bilingual examples, Russian usage notes and individual gap exercises. Eight further situation/order questions make 20 scored exercises, saved separately as en-22-expressions and en-25-expressions.
- Two theory sections/reference tables and two bilingual role-play sections (twelve turns), linked from the B2 guide. Dialogues use the existing searchable reader and resumable anchors. Practice links to theory and dialogue, without awarding chapter-test or reading completion for role-play.
- The first module contrasts a newsroom, bulletin, correspondent, columnist and editorial; quotation/testimony, rumour/allegation and rebuttal/retraction. It practises subject versus object questions, statement word order in indirect questions, singular news, uncountable information, hear from versus hear about, and pass it on / point it out.
- The second module distinguishes unverified from false, authentic from accurate in context, plausible from proven, and factual/impartial/balanced. It connects might have + participle to an explicitly uncertain explanation of the past. Idioms include hear through the grapevine, take something with a pinch of salt, jump to conclusions, read between the lines and give someone the benefit of the doubt, with neutral alternatives and contextual limits.
- Already-taught according to / as far as I know are reused in the explanation, not duplicated as new expression entries. British rumour / American rumor and pinch of salt / grain of salt are explained.
- B2 is a route label, not a claim that every term belongs to an official CEFR word list. Media vocabulary and idioms are thematic extensions. All events and dialogue are fictional language-learning situations.
- Russian explanations retained. Buryat/Czech data, progress and recorded audio are unchanged. No dependency or UI flow added; new vocabulary stays outside the nearly-full main entry bundle.

## Editorial references

Checked Cambridge definition blocks on 2026-12-11. Readable-page extraction omitted the definitions, so the definition blocks were extracted from the public HTML. Teaching examples, translations, dialogue and exercises are original:

- [take something with a pinch of salt](https://dictionary.cambridge.org/dictionary/english/take-with-a-pinch-of-salt): not completely believing a statement; not a declaration that all of it is false.
- [hear through/on the grapevine](https://dictionary.cambridge.org/dictionary/english/hear-through-on-the-grapevine): hearing news via people who heard it from others.
- [jump to conclusions](https://dictionary.cambridge.org/dictionary/english/jump-to-conclusions): forming a conclusion without enough information.
- [read between the lines](https://dictionary.cambridge.org/dictionary/english/read-between-the-lines): understanding implied meanings, feelings or intentions rather than a direct quotation.
- [give someone the benefit of the doubt](https://dictionary.cambridge.org/dictionary/english/give-the-benefit-of-the-doubt): choosing to believe someone while uncertain.
- [word of mouth](https://dictionary.cambridge.org/dictionary/english/word-of-mouth): information passed by people talking; no guarantee of truth or falsehood.
- [rebuttal](https://dictionary.cambridge.org/dictionary/english/rebuttal) / [retraction](https://dictionary.cambridge.org/dictionary/english/retraction): disputing a claim versus withdrawing a previous statement.
- [plausible](https://dictionary.cambridge.org/dictionary/english/plausible): seeming believable, not necessarily being true.

## Catalog and release boundary

Frontend src/data/englishNewsExpansion.json matches API assets/fillwords/en-ru.news-20261211.json byte for byte. The seed extends the previous catalog additively for new installations; earlier packs remain unchanged.

For an existing installation, use a freshly exported revisioned draft, additive import, review and the normal save/publish flow when releasing:

~~~sh
node scripts/fillword-catalog.mjs merge current-draft.json assets/fillwords/en-ru.news-20261211.json news-draft.json
node scripts/fillword-catalog.mjs check news-draft.json
~~~

A frontend deployment alone does not add games to an existing authoritative server catalog. This run does not deploy the site, publish a live catalog, build an APK or write production data. No browser QA, per the user's preference.

## Resulting local content

- 43 campaign chapters, 173 games, 1,008 single-word meanings in the seed.
- 132 expressions; 1,140 bundled English dictionary entries.
- 28 textbook chapters, 176 reading sections, 37 reference tables, 692 scored questions across chapter tests and practice sets.

## Verification

- All 59 frontend tests passed across seven suites: content integration, offline dictionary, catalog fallback, reader/progress, reading navigation and applied reading situations.
- Content checks generated all 44 expansion boards and verified letters, adjacency and non-overlapping paths. Every expression links to searchable reading and separately saved practice; dialogue anchors resume without awarding chapter-test or reading completion. All 24 new vocabulary items occur in their linked explanations or examples.
- Web/TypeScript build and changed-file lint passed (two existing unrelated hook warnings in App.tsx and WordDetailScreen.tsx). Main JS remains 399.04 KB / 400 KB; CSS 119.91 KB / 160 KB. No size budget was raised.
- API build, isolated Mongo replica-set catalog integration and all three existing merge tests passed. Integration covers HTTP authorization, initialization, concurrent edits, publication and restoration without production access.
- Actual offline CLI merge of the pre-run seed and news pack exactly reproduced the new seed, retained revision 27 and draft metadata, and produced identical bytes on reimport. A separate revision-28 draft retained an independent editor's chapter-title change. Publication validation passed for both merged drafts. Every prior seed entry remains unchanged and frontend/API pack files are byte-identical.
- Android web-asset profile build and size check passed: main JS 395.46 KB / 400 KB; CSS 119.91 KB / 160 KB. This is not an APK, device or browser test.

## Source checkpoint

Task-scoped changes belong on the existing frontend/API feature branches. No master merge, deployment or live-catalog publication is part of this pack. Push-triggered releases target master (Android releases may also use release tags); these feature-branch pushes do not request a release.

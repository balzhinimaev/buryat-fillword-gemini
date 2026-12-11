# English introductions and conversation pack — 2026-12-11

## Scope

- Four fillwords in **Знакомство и общение: имена и разговор**, with two modules linked to chapter 1 (names, spelling and pronunciation) and chapter 2 (introductions, be and personal pronouns).
- 24 additional meanings and 24 new spellings. Six single words per game; previous games, progress IDs and twenty core vocabulary lessons are unchanged. Existing surname, acquaintance, rapport and misunderstanding entries are not duplicated.
- 12 expressions with original bilingual examples, Russian usage notes and individual gap exercises. Eight further situation/order questions make 20 scored exercises, saved separately as en-01-expressions and en-02-expressions.
- Two theory sections/reference tables and two bilingual dialogues (twelve turns), accessible from the A1/A2 reference guides. Dialogues use the existing searchable reader and resumable anchors; completing expression practice does not award chapter-test or reading completion.
- Names module distinguishes forename/surname/nickname/initials, greeting/introduction/salutation, spelling/pronunciation and intonation/fluency. It teaches call me versus call I, short for, introduce myself versus yourself, first-meeting Nice to meet you versus repeat-meeting Nice to see you again. On first-name terms is optional enrichment, with neutral and American alternatives.
- Conversation module teaches classmate/neighbour/penfriend, courtesy and personality adjectives; reserved is not automatically unfriendly. It contrasts What do you do? with What are you doing?, practises be questions without do, and a/an with professions. Expressions include get to know, have something in common, keep in touch, ring a bell and hit it off, with neutral alternatives and context.
- Introductory chapters retain their original route and questions. A2 is the thematic campaign route label, not a claim that every term belongs to an official CEFR word list. More advanced vocabulary and idioms are explicitly optional extensions, not compulsory A1 vocabulary. Text tasks do not assess pronunciation or oral performance.
- All situations, examples and dialogue are original. Russian explanations retained. Buryat/Czech data, progress and recorded audio are unchanged. No dependency or UI flow added; new vocabulary stays outside the nearly-full main entry bundle.

## Editorial references

Checked Cambridge definition blocks on 2026-12-11. Readable-page extraction omitted the definitions, so the public HTML definition blocks were inspected. Teaching text, translations and exercises are original:

- [short for](https://dictionary.cambridge.org/dictionary/english/short-for): a shorter form of a word or name, not a person's height.
- [on first-name terms](https://dictionary.cambridge.org/dictionary/english/on-first-name-terms): familiar enough to address someone by their first name, not necessarily close friends.
- [get to know](https://dictionary.cambridge.org/dictionary/english/get-to-know): gradually learning more about someone through time together.
- [keep in touch](https://dictionary.cambridge.org/dictionary/english/be-get-keep-etc-in-touch): continuing communication, not necessarily daily contact.
- [ring a bell](https://dictionary.cambridge.org/dictionary/english/ring-a-bell): sounding familiar; precise recollection is not implied.
- [hit it off](https://dictionary.cambridge.org/dictionary/english/hit-it-off): liking each other and becoming friendly immediately; not necessarily romantic.

## Catalog and release boundary

Frontend src/data/englishIntroductionsExpansion.json matches API assets/fillwords/en-ru.introductions-20261211.json byte for byte. The seed extends the previous catalog additively for new installations; earlier packs remain unchanged.

For an existing installation, use a freshly exported revisioned draft, additive import, review and the normal save/publish flow when releasing:

~~~sh
node scripts/fillword-catalog.mjs merge current-draft.json assets/fillwords/en-ru.introductions-20261211.json introductions-draft.json
node scripts/fillword-catalog.mjs check introductions-draft.json
~~~

A frontend deployment alone does not add games to an existing authoritative server catalog. This pack does not deploy the site, publish a live catalog, build an APK or write production data. No browser QA, per the user's preference.

## Resulting local content

- 44 campaign chapters, 177 games, 1,032 single-word meanings in the seed.
- 144 expressions; 1,176 bundled English dictionary entries.
- 28 textbook chapters, 180 reading sections, 39 reference tables, 712 scored questions across chapter tests and practice sets.

## Verification

- All 60 frontend tests passed across seven suites: content integration, offline dictionary, catalog fallback, reader/progress, reading navigation and applied reading situations.
- Content checks generated all 48 expansion boards and verified letters, adjacency and non-overlapping paths. All new words occur in the linked explanations. Expression practice and dialogue anchors remain separately saved without awarding chapter-test or reading completion.
- Web/TypeScript build and changed-file lint passed (two existing unrelated hook warnings in App.tsx and WordDetailScreen.tsx). Main JS remains 399.04 KB / 400 KB; CSS 119.91 KB / 160 KB. No size budget was raised.
- API build, isolated Mongo replica-set catalog integration and all three existing merge tests passed. Integration covers HTTP authorization, initialization, concurrent edits, publication and restoration without production access.
- Actual offline CLI merge of the pre-run seed and introductions pack exactly reproduced the new seed, retained revision 29 and draft metadata, and produced identical bytes on reimport. A separate revision-30 draft retained an independent editor's chapter-title change. Publication validation passed for both merged drafts. Every prior seed entry remains unchanged and frontend/API pack files are byte-identical.

- Android web-asset profile build and size check passed: main JS 395.46 KB / 400 KB; CSS 119.91 KB / 160 KB. This is not an APK, device or browser test.

## Source checkpoint

Task-scoped changes belong on the existing frontend/API feature branches. No master merge, deployment or live-catalog publication is part of this pack. Push-triggered releases target master (Android releases may also use release tags); these feature-branch pushes do not request a release.

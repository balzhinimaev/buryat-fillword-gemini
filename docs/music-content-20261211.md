# English music and concerts pack — 2026-12-11

## Scope

- **Музыка и концерты**: one B1 campaign chapter, two modules and four six-word fillwords. Reading links: chapter 23 (collocations and phrasal verbs) and chapter 19 (reported speech).
- 24 new meanings / 23 new spellings: melody, chorus, lyrics, ballad, single, duet; accompanist, audition, soloist, conductor, orchestra, choir; gig, encore, applause, backstage, headliner, stage; acoustic, instrumental, catchy, tempo, harmony, vocalist. The musical noun single is separate from the existing adjective «одноместный».
- 12 expressions, 20 scored exercises, two explanatory/reference sections and two original six-turn bilingual dialogues. Russian explanations and translations retained. Idioms and less frequent vocabulary are optional thematic enrichment, not a mandatory B1 word list.
- Making music: lyrics/melody, chorus/choir, rehearsal/audition, accompanist/soloist/conductor, listen to versus hear, sing along, tune up, in/out of tune, get into and music to your ears. Explains separable and inseparable verbs, pronoun position and irregular forms.
- Live music: gigs, stage/backstage, headliners, encores, uncountable applause, acoustic/instrumental music, tempo/harmony and catchy melodies. Teaches sell out, turn up, be on tour, take the stage, strike a chord and face the music; distinguishes sold-out tickets from cancellation and idiomatic meanings from literal music. Practices said/told me, ask someone to do something and indirect-question word order, with contextual backshift.
- Existing album, rehearse, rehearsal, interval, venue, turn down, play it by ear and culture expressions are not duplicated as new entries. Buryat/Czech data and progress, recorded audio, dependencies and UI remain unchanged.

## Compatibility

Uses unchanged multi-topic composition with stable new practice IDs:

- `en-23-music-making-expressions`
- `en-19-music-live-expressions`

The 20 core vocabulary lessons, 28 textbook chapters, earlier sections/questions and progress IDs remain intact. The new source module imports its model type only. B1 guides link both topics; B2 additionally links the concert topic. Dialogues are searchable/resumable self-directed speaking practice and award neither scores nor chapter completion.

Work is isolated in sibling frontend/API worktrees. Content stays outside the nearly-full main entry bundle.

## Editorial references

Checked Cambridge definition blocks on 2026-12-11 through public HTML. Explanations, translations, questions and dialogues are original.

- [lyrics](https://dictionary.cambridge.org/dictionary/english/lyrics), [ballad](https://dictionary.cambridge.org/dictionary/english/ballad), [single](https://dictionary.cambridge.org/dictionary/english/single), [accompanist](https://dictionary.cambridge.org/dictionary/english/accompanist), [audition](https://dictionary.cambridge.org/dictionary/english/audition).
- [sing along](https://dictionary.cambridge.org/dictionary/english/sing-along), [tune up](https://dictionary.cambridge.org/dictionary/english/tune-up), [in tune](https://dictionary.cambridge.org/dictionary/english/in-tune), [out of tune](https://dictionary.cambridge.org/dictionary/english/out-of-tune), [get into](https://dictionary.cambridge.org/dictionary/english/get-into), [music to your ears](https://dictionary.cambridge.org/dictionary/english/music-to-your-ears).
- [headliner](https://dictionary.cambridge.org/dictionary/english/headliner), [encore](https://dictionary.cambridge.org/dictionary/english/encore), [acoustic](https://dictionary.cambridge.org/dictionary/english/acoustic), [sell out](https://dictionary.cambridge.org/dictionary/english/sell-out), [on tour](https://dictionary.cambridge.org/dictionary/english/on-tour), [take the stage](https://dictionary.cambridge.org/dictionary/english/take-the-stage), [strike a chord](https://dictionary.cambridge.org/dictionary/english/strike-a-chord), [face the music](https://dictionary.cambridge.org/dictionary/english/face-the-music).

## Catalog and release boundary

Frontend `src/data/englishMusicExpansion.json` and API `assets/fillwords/en-ru.music-20261211.json` are byte-identical. The seed extends fresh installs additively; it does not overwrite existing authoritative server catalogs.

For an existing installation, obtain a fresh revisioned draft, merge additively, review, then use the normal save/publish flow:

~~~sh
node scripts/fillword-catalog.mjs merge current-draft.json assets/fillwords/en-ru.music-20261211.json music-draft.json
node scripts/fillword-catalog.mjs check music-draft.json
~~~

Work is confined to feature branches. No master merge, site deployment, live-catalog publication, production database writes or browser QA. Feature-branch pushes do not trigger release image workflows.

## Resulting bundled content

- 57 campaign chapters, 217 games and 1,272 single-word seed meanings.
- 264 expressions; 28 textbook chapters, 220 reading sections, 59 reference tables and 912 scored questions.

## Verification

- All 87 selected frontend checks passed across eight suites, including generation of all 88 expansion boards, dictionary deduplication/search, reader links, independent practice progress and resumable dialogue anchors. A temporary pre-run snapshot confirmed all 252 previous expressions, 42 topics, prior generated sections/practices, base chapter data, references and campaign content unchanged. Every new word appears in its linked explanation; guide references resolve. The temporary baseline test was removed after verification. Default timeouts and bundle budgets were not changed.
- API build, isolated Mongo catalog integration and all three existing merge tests passed. Actual offline CLI merge preserved synthetic fixture revisions 49/50, version/dirty metadata and an independent editor title edit, reproduced the additive seed, passed publication validation and was byte-idempotent on reimport. Frontend/API packs match byte for byte; the musical single retains the older adjective. No server requests or production writes were used for CLI checks. The existing duplicate `expiresAt` index warning remains.
- Changed-file lint and web/TypeScript build passed. Main JS is 399.15 KiB / 400 KiB and main CSS 119.91 KiB / 160 KiB, unchanged from the previous pack. Lint reports only two pre-existing unrelated hook warnings. No size budget was raised.
- Android web-asset profile build and size check passed: main JS 395.56 KiB / 400 KiB, CSS 119.91 KiB / 160 KiB, unchanged from the previous pack. This is not an APK, device or browser test; none were run.

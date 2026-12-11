# English digital life pack — 2026-12-11

## Scope

- Four fillwords in two campaign chapters: **Цифровая жизнь: файлы и доступ** (B1, textbook chapter 23) and **Цифровая жизнь: технические неполадки** (B2, chapter 25). Two modules, six single words per puzzle. Existing puzzle IDs, twenty core vocabulary lessons and 28 textbook chapters stay unchanged.
- 24 additional meanings and 23 new spellings. Recovery adds account-access recovery without replacing the existing health meaning. All new words occur in the linked Russian lesson explanations. Frontend and API pack files are byte-identical; the seed is strictly additive.
- 12 expressions with original bilingual examples, usage notes and gap exercises; eight further situation/order questions make 20 scored exercises. Two theory/reference sections and two bilingual dialogues (twelve turns) are linked from the B1/B2 guides.
- Covers browser tabs, thumbnails, inbox/spam, passwords, devices and permissions. Contrasts signing up with logging in; resetting a password with ordinary login; and synchronisation with backup. Practises fill it in (also accepts out), zoom in/out and opt in to / opt out of. Opting out of emails is not account deletion.
- Covers freeze/crash, glitch/outage, bandwidth/latency, toggle, cache, clipboard, screenshot, reconnect and troubleshoot. Practises freeze–froze–frozen, past speculation with might have, rule it out / sort it out, and technical senses of go down / cut out. Separates observations from possible causes and does not infer a diagnosis from a symptom.
- Optional idioms **be up and running** and **be back on track** distinguish a functioning system from a project or lesson progressing normally again; neutral alternatives are provided. Technical vocabulary is thematic enrichment, not a compulsory CEFR list. Role-play is unscored.
- Russian explanations retained. Buryat/Czech data, progress and recorded audio are unchanged. No new dependency or browser flow.

## Compatibility

Uses the existing multi-topic composition without changing its code or any previous topic. New stable practice IDs:

- en-23-digital-files-expressions
- en-25-digital-repair-expressions

The existing en-23-expressions and en-25-expressions remain separate and unchanged. Keep chapter/topic/item IDs and legacy overrides stable. New topic, section and practice IDs must be unique. digitalExpressions.ts uses a type-only model import, so it adds no runtime circular dependency. Content stays outside the nearly-full main entry bundle.

## Editorial references

Checked Cambridge public HTML definition/usage blocks on 2026-12-11; readable extraction omitted the main definitions for some entries, so the public HTML was used. Examples, dialogues and Russian teaching text are original:

- [sign up](https://dictionary.cambridge.org/dictionary/english/sign-up): joining an activity or organisation.
- [fill in](https://dictionary.cambridge.org/dictionary/english/fill-in): writing the required information on a form; other senses are distinct.
- [opt in](https://dictionary.cambridge.org/dictionary/english/opt-in) and [opt out](https://dictionary.cambridge.org/dictionary/english/opt-out): choosing participation versus declining or stopping it.
- [zoom in](https://dictionary.cambridge.org/dictionary/english/zoom-in) and [zoom out](https://dictionary.cambridge.org/dictionary/english/zoom-out): making the subject appear larger/closer versus smaller/farther away.
- [go down](https://dictionary.cambridge.org/dictionary/english/go-down) and [cut out](https://dictionary.cambridge.org/dictionary/english/cut-out): computer systems stopping work and equipment suddenly stopping work.
- [rule out](https://dictionary.cambridge.org/dictionary/english/rule-out) and [sort out](https://dictionary.cambridge.org/dictionary/english/sort-out): excluding a possibility versus successfully dealing with a problem.
- [up and running](https://dictionary.cambridge.org/dictionary/english/up-and-running) and [on track](https://dictionary.cambridge.org/dictionary/english/on-track): operating versus developing as expected.
- [freeze](https://dictionary.cambridge.org/dictionary/english/freeze) and [crash](https://dictionary.cambridge.org/dictionary/english/crash): unresponsive computer/screen versus a system suddenly stopping operation.
- [bandwidth](https://dictionary.cambridge.org/dictionary/english/bandwidth) and [latency](https://dictionary.cambridge.org/dictionary/english/latency): transfer capacity versus transfer delay.
- [sync](https://dictionary.cambridge.org/dictionary/english/sync) and [reset](https://dictionary.cambridge.org/dictionary/english/reset): keeping device information current and changing settings/details.

## Catalog and release boundary

Frontend src/data/englishDigitalExpansion.json matches API assets/fillwords/en-ru.digital-20261211.json. The seed extends the catalog for new installations; an existing authoritative server catalog is not overwritten by a seed or frontend deployment.

For an existing installation, use a fresh revisioned draft, additive import, review and the normal save/publish flow when releasing:

~~~sh
node scripts/fillword-catalog.mjs merge current-draft.json assets/fillwords/en-ru.digital-20261211.json digital-draft.json
node scripts/fillword-catalog.mjs check digital-draft.json
~~~

Work is confined to the existing feature branches. No master merge, site deployment, live-catalog publication, production-data writes or browser QA. Android web assets are not an APK/device test. Feature-branch pushes do not trigger release workflows.

## Resulting local content

- 51 campaign chapters, 193 games, 1,128 single-word meanings in the seed.
- 192 expressions; 1,320 bundled English dictionary meanings.
- 28 textbook chapters, 196 reading sections, 47 reference tables, 792 scored questions across base and practice sets.

## Verification

- 76 frontend tests passed across eight suites, run serially with one worker: dictionary, catalog, generated boards, book content/progress, reading navigation, existing expanded practice and multi-topic interaction. Tests generated all 64 expansion boards and checked letters, adjacency and non-overlapping paths.
- A pre-run comparison confirmed all 180 previous expressions and all 30 earlier generated topic practice sets/reading sections unchanged. All new words occur in their linked explanations; guide references resolve. Existing seed entries are unchanged and frontend/API packs are byte-identical.
- API build, isolated Mongo replica-set catalog integration and all three existing merge tests passed. No production service was used. The existing duplicate expiresAt index warning remains outside this change.
- Actual offline CLI merge of the pre-run seed and digital pack exactly reproduced the new seed, retained revision 37/version/dirty metadata and produced identical bytes on reimport. A revision-38 draft retained an independently edited chapter title. Both merged drafts passed publication validation.
- Web/TypeScript build and changed-file lint passed (two existing unrelated hook warnings). Main JS remains 399.04 KB / 400 KB; CSS 119.91 KB / 160 KB. No size budget was raised.
- Android web-asset profile build and size check passed: main JS 395.46 KB / 400 KB; CSS 119.91 KB / 160 KB. This is not an APK, device or browser test.

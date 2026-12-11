# Unfinished fillword browsing — 2026-12-11

## User-facing changes

- **В процессе** provides one-click access to unfinished English fillwords, with a count for the current level/chapter/module.
- Started puzzle cards show **Продолжить**, the number of found words and a small progress bar. Selecting one uses the existing game entry and resumes its saved board.
- The unfinished filter composes with search, saved/recent collections, levels and available star filters. It remains usable when the campaign overview is unavailable.
- Returning after completion removes the puzzle from unfinished results. If the selected result disappears, focus returns to search.
- The filter is stored with existing account/course-scoped catalogue preferences. The UI explains that unfinished games are local to the current device.

## Data compatibility

- No changes to the draft format, gameplay, scores, API or curriculum. No dependencies added.
- `readClassicDraftSummary` validates an existing exact account/course-scoped draft and current lesson content without rewriting it, regenerating boards or claiming legacy data.
- Completed, malformed, outdated-content, unknown-lesson and other-account/course drafts are not shown. Old-format/content draft recovery remains in the existing game-opening path, not catalogue browsing.
- Summaries are memoized and refreshed on navigation/account/course changes; no per-keystroke draft parsing. Existing stars and local unfinished progress remain distinct.
- Existing theme tokens, wrapping controls and 44px targets are reused.
- Browser/visual/device QA is left to the user. Android checks cover web assets, not an APK; no deployment is included.

## Verification

- 19 summary-helper tests passed: incomplete/completed/corrupt/outdated drafts, unavailable storage, account/course separation and no draft migration/regeneration/writes.
- 36 integration tests passed across six suites: new unfinished browsing, fillword gameplay, catalogue navigation, compact/sorted display, filter controls and collections. Includes opening the actual game with its previous board/found words, focus after completion, offline use, composing saved/search/star filters and scope/account changes.
- The first five new integration tests passed; awaited navigation in their scope fixture removed React `act` warnings before the combined run. The final combined run passed all 36 without those warnings.
- TypeScript and changed-file ESLint passed. Integration tests used one worker with CLI timeout 30 seconds; project timeout settings were unchanged.
- Web and Android web-asset builds and size checks passed sequentially. Main JS: 399.20 KiB web / 395.60 KiB Android (400 KiB limit); main CSS: 119.91 KiB (160 KiB limit). Existing runtime-script, Browserslist and large-chunk warnings remain; budgets were not changed.

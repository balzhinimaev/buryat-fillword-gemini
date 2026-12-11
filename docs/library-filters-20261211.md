# Library filters and reader topic saves — 2026-12-11

## User-facing changes

- English fillwords and textbook topics keep search and collections visible. Secondary controls live in an initially collapsed **Фильтры и вид** panel with a summary of the selected display/order.
- Active search, level, collection and progress/chapter filters remain visible outside that panel. Each can be removed separately; resetting filters preserves the cards/list and sorting preferences.
- Topic search can be combined with chapters that have bookmarks or mistakes. Typing no longer silently clears that chapter criterion.
- Individual topics can be added to or removed from **На потом** directly in the reader, using the same collection as the topic catalog. This does not change chapter bookmarks or exercise results.
- Closing the controls with **Готово** or Escape returns keyboard focus to the panel toggle. Removing a filter focuses an adjacent chip or search. Returning after removing the last saved topic focuses search if the previous card is gone.

## Compatibility and scope

- Existing account/course-scoped library storage is reused, including saved-topic events. Panel-open preferences are stored separately from learning progress.
- Search, recent-order semantics, course/title sorting, pagination, game routing and chapter navigation remain in place.
- No dependencies, catalog content, API, progress migrations or deployment configuration were changed.
- Styles use existing light/dark theme tokens, wrapping labels and 44px minimum targets.
- Browser/visual QA was not performed, following the user's standing instruction. Android verification covers web assets, not an APK build.

## Verification

- Targeted ESLint and TypeScript project checks passed.
- Added integration coverage for independent filter removal/focus, collapsed-control persistence and account isolation, combined topic criteria, and reader-to-catalog topic saves without changing learning results.
- All 57 selected tests passed across 10 suites: library filters, reader topic saves, compact display, library navigation, collections, fillwords, textbook integration/UI, shelf storage and search highlighting. The first run passed 56/57; a new fixture incorrectly assigned `weather permitting` to chapter 11 instead of 16. After correcting that fixture, all three new filter tests passed. No production change was needed for that failure.
- Tests ran serially with one worker and CLI `--testTimeout=30000`; project timeout settings were unchanged.
- Web and Android web-asset builds and size checks passed sequentially. Main JS: 399.16 KiB web / 395.56 KiB Android (400 KiB limit); main CSS: 119.91 KiB (160 KiB limit). Existing runtime-script, Browserslist and large-chunk warnings remain; budgets were not changed.

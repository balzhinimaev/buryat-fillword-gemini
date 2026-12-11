# Dictionary detail return — 2026-12-11

## Scope

- Preserve query, category, learned-only filter, expanded row and visible count through actual detail navigation/unmount/remount. Save the originating word ID before navigation.
- Reuse `useLibraryView('dictionary')`: account/course-scoped navigation preferences only, separate from learning results. No word-cache snapshots, telemetry, content/API edits or new dependencies.
- Restore the originating row button's focus and centered scroll after two cancellable animation frames, following App's parent screen scroll reset. Wait for the saved visible window or existing filtered search to settle; do not request extra pages to chase a missing ID. Missing words/categories fall back to search; categories confirmed absent by a successful response are cleared; loading or failed category requests preserve the selection.
- Deliberate filter or expanded-row changes cancel pending restoration. Successful restoration/fallback consumes the anchor once, preserving other browsing preferences. Page errors retain pending return for retry. A keyed account/course screen boundary discards local pages and cancels word/category requests and animation frames from the old scope.
- Existing styling and named row buttons are retained, with an explicit keyboard-focus outline. Blocked/corrupt preferences do not prevent browsing; blocked storage cannot persist a return across unmount.

## Verification

- Focused non-browser DOM suite: `npx vitest run src/screens/DictionaryScreen.requests.test.tsx src/screens/DictionaryScreen.return.test.tsx --maxWorkers=1 --testTimeout=15000`.
- Twelve cases cover real detail unmount/remount with parent reset, filtered/learned/category context, >50 visible words, missing target without extra pagination, page failure/retry, account/course isolation and stale pending responses, typing cancellation, missing category, corrupt/blocked storage, cancelled frames and unchanged learning stats. Existing request tests now clear preference storage between cases.
- Changed-file ESLint and `npx tsc -b` passed. `git diff --check` passed.
- One earlier run hit the default five-second timeout under shared-host contention; the focused run uses a CLI-only 15-second timeout without changing project defaults.

- `npm run build:web && npm run size:check` and `npm run build:android && npm run size:check` passed sequentially, including TypeScript in both profiles. Web main JS: **399.25 KiB**; Android main JS: **395.65 KiB** (each +0.05 KiB versus the supplied baseline). Main CSS: **119.94 KiB**, unchanged. Budgets remain **400 / 160 KiB**, without overrides.
- Existing runtime-script, old Browserslist data and large lazy-chunk build warnings remain.

## Limits / delivery

No browser/visual QA, full-suite rerun, Android APK/device check or deployment. DOM tests verify focus and scroll calls/order, not physical viewport geometry. Isolated sibling worktree `dictionary-return-20261211`, branch `feat/dictionary-return-20261211`, originally based on `d8e7630`, rebased onto `542ded5` for final delivery. Parent authorized integration and push after verification.

## Parent acceptance follow-up

- Fixed failed category requests being mistaken for a confirmed empty category list; valid saved selection remains intact while loading or on failure.
- Expanded-row changes now cancel and persistently clear pending return in the same view patch. Added explicit one-shot revisit, row-change cancellation, and pending/failed category regressions.
- Follow-up focused suite: **12 tests passed** (including both existing request tests). Changed-file ESLint and TypeScript passed.
- Web/Android figures above describe the initial commit, not this follow-up. Both build reruns await parent coordination to avoid overlapping shared-host load; budgets remain unchanged.

## Course-loading audit follow-up

- Added English and Czech all-at-once catalogue regressions: empty categories, >50-row detail return, retained expansion, and exactly one word request per mount. Existing Buryat fixtures paginate by offset/limit and cover return after page failure/retry. These are service-boundary DOM mocks, not live API or browser checks.
- Bounded visible limits to integer 50–10,000; learned-only remains enabled only by numeric `1`. Added malformed negative/fractional limit and invalid learned-flag coverage.
- Focused suite: **15 tests passed**, including both existing request regressions. Changed-file ESLint, `npx tsc -b`, and `git diff --check` passed. Heavy web/Android builds remain paused at parent's request; previous measurements are not measurements of this revision.


## Final rebased verification

- Rebased without conflicts onto shared `542ded5d13432a9e4e7bbd01576cc0c7e72b16a3`. `git range-diff d8e7630..991b280 542ded5..9baa47b` confirms all three dictionary patches unchanged. Upstream changes affect BookHome and its tests only; the passing 15 focused dictionary tests and changed-file ESLint were not redundantly rerun.
- Sequential `npm run build:web && npm run size:check`, then `npm run build:android && npm run size:check`: both passed, including TypeScript in both profiles. Final main JS: **399.25 KiB web / 395.65 KiB Android**; CSS **119.94 KiB** in both. Unchanged default limits: **400 KiB JS / 160 KiB CSS**, no overrides. Existing build warnings remain.
- `git diff --check` passed; isolated and shared worktrees were clean before integration. Delivery uses a fast-forward to `feat/original-engine-courses-20261113`, preserving the prior return/practice commits; remote SHA is verified after push.

## Search-focus review fix

- Search focus now cancels and persistently clears pending detail return even without typing, retaining query, category, learned filter, expansion and visible count. Automatic fallback consumes its pending anchor before focusing search, avoiding a competing preference update.
- Added a real detail unmount/remount regression with page two deferred: focus search without changing its value, resolve pagination, and assert no focus/scroll theft or restoration on a later mount.
- Focused command above: **16 tests passed**, including existing request, retry and fallback cases. Changed-file ESLint (`npx eslint src/screens/DictionaryScreen.tsx src/screens/DictionaryScreen.return.test.tsx`) and `git diff --check` passed.
- Sequential web and Android builds plus size checks passed, including TypeScript in both. Main JS **399.25 / 395.65 KiB**, CSS **119.94 KiB**; unchanged **400 / 160 KiB** limits. No browser QA, deployment, content/API edits or new dependencies.

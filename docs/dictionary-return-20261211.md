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

No browser/visual QA, full-suite rerun, Android APK/device check, deployment, integration or push. DOM tests verify focus and scroll calls/order, not physical viewport geometry. Isolated sibling worktree `dictionary-return-20261211`, branch `feat/dictionary-return-20261211`, based on `d8e7630`. Shared frontend remains untouched; parent controls integration/push timing.

## Parent acceptance follow-up

- Fixed failed category requests being mistaken for a confirmed empty category list; valid saved selection remains intact while loading or on failure.
- Expanded-row changes now cancel and persistently clear pending return in the same view patch. Added explicit one-shot revisit, row-change cancellation, and pending/failed category regressions.
- Follow-up focused suite: **12 tests passed** (including both existing request tests). Changed-file ESLint and TypeScript passed.
- Web/Android figures above describe the initial commit, not this follow-up. Both build reruns await parent coordination to avoid overlapping shared-host load; budgets remain unchanged.

## Course-loading audit follow-up

- Added English and Czech all-at-once catalogue regressions: empty categories, >50-row detail return, retained expansion, and exactly one word request per mount. Existing Buryat fixtures paginate by offset/limit and cover return after page failure/retry. These are service-boundary DOM mocks, not live API or browser checks.
- Bounded visible limits to integer 50–10,000; learned-only remains enabled only by numeric `1`. Added malformed negative/fractional limit and invalid learned-flag coverage.
- Focused suite: **15 tests passed**, including both existing request regressions. Changed-file ESLint, `npx tsc -b`, and `git diff --check` passed. Heavy web/Android builds remain paused at parent's request; previous measurements are not measurements of this revision.

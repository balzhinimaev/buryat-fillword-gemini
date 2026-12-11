# Library return and practice continuity — 2026-12-11

- Chapter cards save a distinct `book-chapter-*` anchor and restore focus/scroll to the exact card on return from reading. Existing topic anchors remain compatible; unavailable cards fall back to search without clearing filters. Existing account/course-scoped library storage is unchanged.
- Catalog practice keeps one hub per chapter. The outer mixed-set picker and inner set buttons share selection, so revisiting a set retains unfinished input, partial word order and checked feedback without recording completed results again.
- Reader practice retains its existing initial-set behavior. Chapter changes and the existing account-keyed screen boundary discard unfinished attempts; closing the practice screen still does not persist drafts.
- No curriculum, API, dependencies, storage migrations or live deployment changes. Browser/visual QA is intentionally excluded; automated DOM tests exercise focus and scroll calls, not physical viewport geometry.

## Verification

- Full non-browser suite: 467 tests / 76 files passed, one worker, CLI timeout 30 seconds. Regression coverage includes chapter focus/scroll with filters, missing-card fallback, account/course separation, both practice pickers, repeated selection, checked feedback, draft text, partial word order, no duplicate result writes and chapter/account resets.
- Initial focused run exposed a test-fixture error: the draft targeted an already checked input. The final regression uses a separate checked choice and editable input; the complete suite passes.
- Changed-file ESLint, TypeScript (both build profiles), web and Android web-asset builds passed. `git diff --check` passed.
- Unchanged size budgets passed: web main JS 399.20 KiB; Android main JS 395.60 KiB; main CSS 119.94 KiB for both (limits 400 / 160 KiB).
- Existing build warnings about runtime scripts, old Browserslist data and large lazy chunks remain. Android verification covers web assets only, not an APK/device run. No browser QA or deployment performed.

## Review follow-up

- Return-anchor focus and scrolling now run in a cancellable animation frame, after the parent screen-change scroll reset. Missing chapter/topic targets explicitly scroll the still-filtered search field into view; leaving before the frame cancels restoration.
- The existing controlled `activeSet`/`onSetChange` contract already synchronizes both practice pickers. Additional assertions verify both pressed states after internal-to-outer reactivation and exactly one new result write after an explicit retry. Chapter identity, owner remount and invalid reader initial-set fallback are unchanged.
- Focused navigation/practice suite: 39 tests passed. Full suite: 465 passed and three legacy synchronous focus assertions failed; those assertions now await deferred focus, and all 11 tests in the three affected files passed on rerun (468 tests covered overall). One worker and CLI-only 30-second test timeout retained.
- Follow-up checks: changed-file lint passed (two existing unrelated warnings); TypeScript, web and Android web-assets builds and both size checks passed. Main JS remains 399.20 / 395.60 KiB (web / Android); CSS 119.94 KiB. No budget or timeout configuration changes, browser QA or deployment.

## Course-switch acceptance follow-up

- Added a regression switching an unfinished English practice to Czech and back through the existing course guard. Checked feedback and draft input reset, inactive practice controls disappear, and previously earned English scores remain unchanged. No production code changes were needed.
- Navigation and expanded-practice suites passed together: 40 tests, one worker, CLI-only 30-second timeout. This rerun includes the parent-scroll-reset ordering harness, animation-frame cancellation, both selectors, and explicit retry recording one additional result.
- Follow-up verification: changed-file lint passed (two existing unrelated warnings), TypeScript and both web/Android web-asset builds passed, and both unchanged size budgets passed (main JS 399.20 / 395.60 KiB, CSS 119.94 KiB). No browser QA or deployment.

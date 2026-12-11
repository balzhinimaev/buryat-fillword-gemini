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

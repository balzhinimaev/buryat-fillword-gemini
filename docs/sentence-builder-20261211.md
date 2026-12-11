# Sentence builder — 2026-12-11

## Scope and behavior

- Isolated sibling worktree `sentence-builder-20261211`, branch `feat/sentence-builder-20261211`, based on `20b12f0`.
- Answer words are removable chips. Each chip retains its original bank index, so removing one occurrence of a repeated word leaves every other occurrence and the remaining suffix in order. Returned words can be appended again.
- Russian instructions, assembled count, clear-all and compatible undo-last action. Existing theme variables, wrapping word/action rows, breakable long tokens and minimum 44px token/action heights; token widths are also at least 44px.
- Selection focuses the next available bank token (wrapping) or Check when complete. Removal focuses the next/previous answer chip, or the returned bank token when empty. Clear focuses the first bank token.
- A consumed, immediate layout-effect focus request is scoped to the current question. Hidden sets are excluded and a changed focus owner is respected. No timers or deferred focus queues survive a set/account switch.
- Checking focuses the feedback container, with existing inline review and next-question/result controls immediately available. Incomplete answers cannot be checked; checked bank/chips/undo/clear are locked.
- Exact grading, normalization, result calculation and attempt writes remain unchanged. No content, API, dependency, storage or budget changes. Existing visited sets remain mounted; existing chapter/account/course remount boundaries still reset drafts. No additional persistence.

## Automated coverage

- New focused DOM tests cover middle removal without suffix loss, exact duplicate identity, append/rebuild, count, incomplete-check prevention, locked edits, exactly-once result, focus after each editing action, feedback/next/result flow, hidden-set retention and keyed reset.
- Strengthened the real book integration test to retain an edited three-token order across set switches and verify the returned bank token remains available.
- Existing inline-rule, attempt persistence, account/chapter/course reset and question navigation tests remain pertinent.
- Native button keyboard activation is represented by explicitly focused button clicks in jsdom (jsdom does not synthesize Enter/Space default clicks). This checks focus transitions and native button semantics, not browser keyboard/visual behavior.
- Initial baseline run: inline rule review 4/4 passed; expanded practice had a nested-group count assertion and a 5s timeout in the existing long integration scenario. Count now explicitly selects fieldsets; rerun uses CLI-only 20s timeout, without changing project defaults.

## Boundaries

Read workspace AGENTS.md and USER.md; no additional AGENTS.md files found in the repository or intervening project directories. Reused the original checkout's installed node_modules through an ignored symlink; no install or dependency edits. One Vitest worker, no file parallelism, sequential heavy checks. No browser/visual QA, deployment, APK, Telegram, integration or push. Ready for parent review only; feature-branch integration/push remains for after that review.

## Verification results

All final checks passed on Node v24.22.1, with no production changes after the passing test runs:

| Check | Evidence |
| --- | --- |
| Focused sentence builder | 4/4 tests, 4.87s |
| Inline rule review baseline | 4/4 tests |
| Expanded practice + book UI + applied practice | 39/39 tests (28 + 5 + 6), 44.27s |
| Total pertinent coverage | 47 passing tests across 5 files |
| Changed-file ESLint | Passed for GrammarPractice.tsx and both changed test files |
| TypeScript | Both build profiles run and pass `tsc -b` before Vite |
| Web build + unchanged size check | Main JS `index-C5CVhfjN.js`: 399.12 KiB / 400; CSS: 120.01 KiB / 160 |
| Android web-assets build + unchanged size check | Main JS `index-COYilCEZ.js`: 395.51 KiB / 400; CSS: 120.01 KiB / 160 |
| Whitespace / scope | `git diff --check` passed; original checkout still clean |

Commands (heavy verification run sequentially):

```sh
npx vitest run src/learning/book/practiceRuleReview.test.tsx src/learning/book/expandedPractice.test.tsx --maxWorkers=1 --no-file-parallelism
npx vitest run src/learning/book/GrammarPractice.test.tsx --maxWorkers=1 --no-file-parallelism
npx vitest run src/learning/book/expandedPractice.test.tsx src/learning/book/bookUi.test.tsx src/learning/book/appliedPractice.test.tsx --maxWorkers=1 --no-file-parallelism --testTimeout=20000
npx eslint src/learning/book/GrammarPractice.tsx src/learning/book/GrammarPractice.test.tsx src/learning/book/expandedPractice.test.tsx
npm run build:web
npm run size:check
npm run build:android
npm run size:check
git diff --check
```

The first command's two failures and their resolution are documented above; its already-passing rule review suite was not repeated. Build/test warnings remain about old Browserslist data, esbuild/oxc options, classic runtime script tags, mixed static/dynamic API imports and large lazy chunks. No budgets were raised. Browser/mobile visual and actual browser Enter/Space activation QA remain unperformed by instruction. No unresolved automated-check failures.

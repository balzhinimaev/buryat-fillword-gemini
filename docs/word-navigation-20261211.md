# Word-detail navigation — 2026-12-11

Base: `4ac97e8`; isolated branch `feat/word-navigation-20261211`, sibling worktree `word-navigation-20261211`.

## Scope

- Retain `screenHistory: Screen[]` for existing source-screen consumers; an aligned runtime-only `wordHistory` captures `selectedWordId` on every push. Back restores both; replacement pops both; menu/reset clears both; neither history is persisted or restored.
- A → B → C unwinds C → B → A → original source without duplicate Back entries. Cycles remain navigable; activating the current word is a no-op. Dictionary browsing/return storage is untouched.
- Key the inner word-detail subtree by word ID (not the whole App). Drafts, dialogs, comment pagination, players and async state belong to one mounted word. Late reads/mutation refreshes cannot write into the next word, even when revisiting an ID.
- Release recording streams granted after unmount; detach recorder callbacks and stop active recording on departure. Release pronunciation/suggestion preview URLs. Existing player unmount cleanup pauses audio.
- Direct auth routing remains in App's `effectiveScreen`; AuthWrapper still remounts App by progress owner. Course selection still restarts the app. No auth/course routing changes, API/content/dependency changes, or size-budget changes.

## Verification

Logs: `/tmp/burlive-word-navigation-20261211/` (local, not committed).

Commands executed from this worktree:

```sh
npx vitest run src/store/gameStore.wordNavigation.test.tsx src/screens/WordDetailScreen.navigation.test.tsx src/components/WordNavigation.media.test.tsx src/screens/DictionaryScreen.return.test.tsx src/screens/LevelsScreen.navigation.test.tsx src/screens/LoreArticleScreen.navigation.test.tsx src/screens/CourseAccess.regression.test.tsx src/store/gameStore.settings.test.tsx --maxWorkers=1
npx vitest run src/store/gameStore.wordNavigation.test.tsx src/screens/WordDetailScreen.navigation.test.tsx src/components/WordNavigation.media.test.tsx src/screens/CourseAccess.regression.test.tsx --maxWorkers=1
npx eslint src/store/gameStore.ts src/types.ts src/screens/WordDetailScreen.tsx src/components/PronunciationControl.tsx src/components/contribution/AudioRecorderField.tsx src/components/contribution/SuggestPronunciation.tsx src/store/gameStore.wordNavigation.test.tsx src/screens/WordDetailScreen.navigation.test.tsx src/components/WordNavigation.media.test.tsx
npx tsc -b
npm run build:web
npm run size:check
npm run build:android
npm run size:check
git diff --check
```

- `regressions-final.log`: dictionary return 14, campaign navigation 5, lore navigation 4, settings 2 tests passed; new tests also passed. Existing course-access missing-word test hit its DOM wait timeout while loading its offline fixture.
- `final-changed-tests.log`: 20/20 passed (4 store, 3 word-detail DOM, 5 media, 8 course-access), after test-harness lint corrections. Together the focused files cover 45 tests. No production change was needed for the course-access retry. Earlier fixture failures were corrected before this final run.
- Covers same-word no-op, cycles, source context, replacement, reset/remount across owner/course, actual alternate-meaning/related-word buttons and Back hook, out-of-order success/error responses, pending comment refresh, draft reset, recording and pending microphone permission teardown, and audio pause.
- `lint-final.log`: zero errors; one existing `allComments` exhaustive-deps warning in WordDetailScreen.
- `types-final.log`: TypeScript passed; both profile build scripts also run `tsc -b`.
- `build-web.log`, `size-web.log`: passed; main JS **399.05 KiB / 400**, CSS **119.94 KiB / 160**.
- `build-android.log`, `size-android.log`: passed sequentially after web; main JS **395.44 KiB / 400**, CSS **119.94 KiB / 160**. Android web-assets only, no APK/deployment.
- `git diff --check`: passed. Shared frontend remains clean at `4ac97e8`.
- Builds emit existing classic-script/Browserslist/large-chunk warnings; budgets remain unchanged. No browser testing, visual QA, full suite, deployment, integration or push performed.

## Review handoff

Task-scoped commit only on the isolated branch. No known blocking issue; parent review/integration timing remains outstanding. The existing lint warning and one timed-out course fixture (passing on retry) are recorded above.

## Parent audit follow-up

- Confirmed the sidecar tracks every screen position, not word depth. Added the exact dictionary → A → lore → B → lore → A → dictionary regression and a replacement-pop assertion. Public screen history remains unchanged.
- App scroll and error-boundary reset keys now include word identity only while the effective screen is word detail. Kept the animation key unchanged, preserving direct auth/onboarding routing and avoiding exit-animation delays on word hops.
- Word detail focuses its root once on mount with preventScroll; pending responses and comment refreshes do not reclaim focus. DOM regression verifies focus on the new word and retention on its comment input after an old-word response.
- No audio feature additions; existing changes remain teardown-only.

Follow-up commands (all passed; logs under the same directory with prefix `followup-`):

```sh
npx vitest run src/store/gameStore.wordNavigation.test.tsx src/screens/WordDetailScreen.navigation.test.tsx --maxWorkers=1
npx eslint src/App.tsx src/screens/WordDetailScreen.tsx src/store/gameStore.wordNavigation.test.tsx src/screens/WordDetailScreen.navigation.test.tsx
npx tsc -b
npm run build:web
npm run size:check
npm run build:android
npm run size:check
git diff --check
```

Results: 8/8 tests; TypeScript clean; lint zero errors and two existing exhaustive-deps warnings (App vkLogin and WordDetail allComments). Sequential web/Android builds and unchanged budgets pass: main JS **399.12/395.51 KiB**, CSS **119.94 KiB**. No browser testing, integration, push or deployment. App scroll/error-boundary wiring was code-reviewed and build-checked, not exercised by an App-level DOM test.

## Accessible Back / Telegram follow-up

- Main header Back now has Russian accessible name «Назад» and explicit minimum 44×44px sizing with centered icon.
- Main header, StickyHeader and native Telegram Back all receive the same store goBack handler. Shared StickyHeader styling is unchanged.
- Replaced the word-detail Back-hook stub with Telegram's BackButton fixture pattern from the lore tests. Verified one registered handler across A → B → C and every Back hop, then hide/unregister on return to the source; also verified native Back during loading/error.
- DOM regression exercises both named main-header and revealed sticky-header controls against the same word/source history. Touch sizing is asserted through the CSS classes; no browser measurement or visual QA performed.

Exact verification commands:

```sh
npx vitest run src/screens/WordDetailScreen.navigation.test.tsx src/screens/LoreArticleScreen.navigation.test.tsx src/store/gameStore.wordNavigation.test.tsx --maxWorkers=1
npx eslint src/screens/WordDetailScreen.tsx src/screens/WordDetailScreen.navigation.test.tsx
npx tsc -b
npm run build:web
npm run size:check
npm run build:android
npm run size:check
git diff --check
```

All passed. Tests: 15/15. Lint: zero errors, one existing allComments exhaustive-deps warning. Sequential web/Android JS: **399.12/395.51 KiB / 400**; CSS: **120.01 KiB / 160**. Budgets unchanged. Logs: `/tmp/burlive-word-navigation-20261211/back-{tests,lint,types,build-web,size-web,build-android,size-android}.log`. No integration, push, deployment or browser testing.

## Final acceptance audit

- Made the detail subtree key explicitly owner/course/word, preserving the existing AuthWrapper owner remount and course restart boundaries.
- Added loaded-heading focus via cancellable RAF, once per mounted detail. Existing loading/error root focus remains; heading focus is skipped if the user has already moved to a control. Later refreshes never reclaim focus.
- Added explicit B pending → Back A → late B success/error regressions, pending A vote targeting/refresh isolation on B, and heading focus/cancellation coverage. Existing comment-refresh, multi-hop native Back and media teardown tests remain passing. Isolation is provided by React subtree remounts; requests are not network-aborted, and mutations already submitted still complete for the original word.

Exact final commands:

```sh
npx vitest run src/screens/WordDetailScreen.navigation.test.tsx src/store/gameStore.wordNavigation.test.tsx src/components/WordNavigation.media.test.tsx --maxWorkers=1
npx eslint src/screens/WordDetailScreen.tsx src/screens/WordDetailScreen.navigation.test.tsx
npx tsc -b
npm run build:web
npm run size:check
npm run build:android
npm run size:check
git diff --check
```

All passed: 20/20 focused tests, TypeScript, sequential web/Android builds and unchanged budgets. Lint: zero errors and the existing allComments warning. Main JS **399.12/395.51 KiB / 400**; CSS **120.01 KiB / 160**. Logs: `/tmp/burlive-word-navigation-20261211/acceptance-{tests,lint,types,build-web,size-web,build-android,size-android}.log`. The initial focus test matched both heading levels; corrected to select h1 before the final passing run. No browser testing, deployment, integration or push.

## Admin caller audit

- Removed the redundant `navigate('wordDetail')` before `navigateToWord(wordId)` in AdminScreen. Opening a pending word now pushes exactly one Admin source frame.
- Added an actual AdminScreen DOM regression clicking the pending row's view button, backed by the real store. Covers fresh Admin → B → Back → Admin → menu and prior A → Admin → B → Back → Admin → Back → A; no phantom detail/null or extra Back loop.

Exact verification commands:

```sh
npx vitest run src/screens/AdminScreen.navigation.test.tsx src/store/gameStore.wordNavigation.test.tsx --maxWorkers=1
npx eslint src/screens/AdminScreen.tsx src/screens/AdminScreen.navigation.test.tsx
npx tsc -b
npm run build:web
npm run size:check
npm run build:android
npm run size:check
git diff --check
```

All passed: 7/7 focused tests, lint without warnings/errors, TypeScript, sequential web/Android builds and unchanged budgets. Main JS **399.12/395.51 KiB / 400**; CSS **120.01 KiB / 160**. Logs: `/tmp/burlive-word-navigation-20261211/admin-{tests,lint,types,build-web,size-web,build-android,size-android}.log`. No browser testing, integration, push or deployment.

## Authorized integration verification

Parent authorized integration and push after the queued fixes; all were present through `69cf54b`. Merged into the clean shared `feat/original-engine-courses-20261113` as `ecc1e3cf3fb8d55d4f17ca67d51894d5ea380dec`, preserving concurrent vocabulary commit `bff6079f3b78b7fae742ef427ae21fc6086ae0c6` without conflicts. Earlier no-integration/push statements describe their respective checkpoints, not this final authorization.

Exact checks on the combined tree:

```sh
npx vitest run src/screens/AdminScreen.navigation.test.tsx src/screens/WordDetailScreen.navigation.test.tsx src/store/gameStore.wordNavigation.test.tsx src/components/WordNavigation.media.test.tsx src/screens/DictionaryScreen.return.test.tsx --maxWorkers=1
npx eslint src/App.tsx src/store/gameStore.ts src/types.ts src/screens/AdminScreen.tsx src/screens/WordDetailScreen.tsx src/components/PronunciationControl.tsx src/components/contribution/AudioRecorderField.tsx src/components/contribution/SuggestPronunciation.tsx
npm run build:web
npm run size:check
npm run build:android
npm run size:check
git diff --check
```

All passed: 36/36 tests in five files; lint zero errors and the two existing App/WordDetail warnings. Both sequential profile builds include `tsc -b` and passed. Web/Android JS **399.12/395.51 KiB / 400**; CSS **120.01 KiB / 160**, with budgets unchanged. Logs: `/tmp/burlive-word-navigation-20261211/integration-{tests,lint,build-web,size-web,build-android,size-android}.log`. No browser testing, full suite, deployment, or live publication. Documentation-only final record follows the verified merge; push outcome is reported separately after remote verification.

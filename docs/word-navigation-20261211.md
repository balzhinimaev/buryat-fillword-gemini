# Word-detail navigation — 2026-12-11

Base: `4ac97e8`; isolated branch `feat/word-navigation-20261211`, sibling worktree `word-navigation-20261211`.

## Scope

- Retain `screenHistory: Screen[]` for existing source-screen consumers; an aligned runtime-only `wordHistory` captures `selectedWordId` on every push. Back restores both; replacement pops both; menu/reset clears both; neither history is persisted or restored.
- A → B → C unwinds C → B → A → original source without duplicate Back entries. Cycles remain navigable; activating the current word is a no-op. Dictionary browsing/return storage is untouched.
- Key the inner word-detail subtree by word ID (not the whole App). Drafts, dialogs, comment pagination, players and async state belong to one mounted word. Late reads/mutation refreshes cannot write into the next word, even when revisiting an ID.
- Release recording streams granted after unmount; detach recorder callbacks and stop active recording on departure. Release pronunciation/suggestion preview URLs. Existing player unmount cleanup pauses audio.
- Direct auth routing remains in App's `effectiveScreen`; AuthWrapper still remounts App by progress owner. Course selection still restarts the app. No App/auth/course routing changes, API/content/dependency changes, or size-budget changes.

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

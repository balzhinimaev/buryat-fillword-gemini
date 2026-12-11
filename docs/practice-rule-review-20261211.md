# Inline practice rule review — 2026-12-11

## User-facing changes

- After checking an answer, learners can expand its referenced rule immediately below the feedback, including Russian explanation, table where present, and English examples with Russian translations.
- Links show the actual topic title, including expression topics, instead of chapter/topic numbers.
- Rules from other chapters no longer navigate away from the practice screen. Selected set, checked feedback, unfinished input and word-order answers remain mounted.
- Each question's preview has a **Вернуться к ответу** button. Closing or pressing Escape restores focus to the originating rule button; opening focuses the rule heading. Multiple linked rules switch within the same preview area.

## Compatibility and scope

- Reuses authored book sections and `BookTable`; no new curriculum, dependencies, API changes or storage migrations.
- Preview neither writes learning progress nor mounts a chapter reader. It has unique IDs and no `data-book-section`, preserving reader anchors and scroll tracking.
- Feedback remains in a live status region, while expandable rule content is outside it. Buttons expose expanded state and control IDs, with 44px minimum touch targets and existing theme tokens.
- Existing account/course boundaries remain in place. Switching accounts clears unfinished attempts and previews via the screen's existing owner key.
- Attempt persistence is unchanged: answers survive rule review and set switching on the current screen, not closing the screen or reloading.
- Browser/visual QA is left to the user per standing instruction. Android verification covers web assets, not an APK. No live deployment is included.

## Verification

- 51 selected tests passed across five suites: practice rule review, expanded practice, textbook integration, book UI, and expression-topic practice.
- New coverage includes cross-chapter review from catalog practice, local reader rules without duplicate anchors, wrong feedback plus an unfinished answer, partially assembled word order, completed results without repeated writes, rule switching, keyboard focus, and account switching while a preview is open.
- The initial batch passed 50/51. The new cross-chapter test initially used a helper that always solved order questions correctly despite requesting a wrong answer, then matched both the catalog and in-hub set controls. Corrected the fixture and scoped the control query; the affected scenario passed. No production changes were needed for those test failures.
- Tests ran with one worker and CLI `--testTimeout=30000`; project defaults were unchanged. Changed-file ESLint and TypeScript checks passed.
- Web build and size check passed: main JS 399.16 KiB, main CSS 119.91 KiB, within unchanged 400/160 KiB limits.
- Android web-asset build and size check passed: main JS 395.56 KiB, main CSS 119.91 KiB. Existing build warnings about runtime scripts, Browserslist data and large lazy chunks remain; budgets were not changed.

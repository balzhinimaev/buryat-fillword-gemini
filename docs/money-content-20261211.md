# English money and budgeting pack — 2026-12-11

## Scope

- Four fillwords in **Деньги и бюджет: счёт, платежи и накопления**, with two modules for banking transactions and personal budgeting. The first links to chapter 20 (relative clauses); the second to chapter 21 (past regrets and counterfactuals).
- 24 additional meanings, 20 new spellings. **account**, **deposit**, **transfer** and **loan** add financial senses without replacing the existing witness-account, security-deposit, transport-transfer or library-loan senses. Each game contains six single words. Earlier games and the twenty core vocabulary lessons retain their IDs.
- 12 expressions with original bilingual examples, Russian usage notes and individual gap exercises. Eight further situation/order questions make 20 scored exercises, saved separately as en-20-expressions and en-21-expressions.
- Two theory sections/reference tables and two bilingual role-play sections (twelve turns). The account reference is linked from the B1 guide and the budgeting reference from B2. Dialogues use the existing searchable reader and resumable anchors. Practice questions link to theory and dialogue. Role-play is unscored and does not award chapter completion.
- Teaches bank statement versus invoice/receipt, debit versus credit in a customer's bank statement, deposit/withdrawal/transfer, authorised overdrafts, British instalment/American installment, withdraw–withdrew–withdrawn, lend–lent–lent versus borrow, and pay someone back with a pronoun between pay and back.
- Contrasts income, earnings, savings, expense, debt, loan, repayment and interest; practises subject versus object relative pronouns, wish + Past Perfect, third conditional and should have + participle. Idioms include live within your means, make ends meet and save for a rainy day, with neutral alternatives. Existing shopping/return expressions and set aside are not duplicated.
- The B1 campaign label is a route label, not a claim that every term belongs to an official CEFR word list. The budget/regrets lesson is explicitly labelled B2 and links to the B2 chapter. Banking examples are fictional language-learning situations, not claims about the terms of a real bank.
- Russian explanations retained. Buryat/Czech data, progress and recorded audio are unchanged. No dependency or UI flow added; new vocabulary stays outside the nearly-full main entry bundle.

## Editorial references

Checked Cambridge definitions on 2026-12-11, extracting definition blocks from HTML because readable-page extraction omitted them. All teaching examples, translations, dialogue and exercises are original:

- [make ends meet](https://dictionary.cambridge.org/dictionary/english/make-ends-meet): having enough money for necessities, not becoming wealthy.
- [live within your means](https://dictionary.cambridge.org/dictionary/english/live-within-means): spending within one's income.
- [dip into](https://dictionary.cambridge.org/dictionary/english/dip-into): spending part of a reserve of money, distinguished from reading small parts of a book.
- [save/keep money for a rainy day](https://dictionary.cambridge.org/dictionary/english/save-keep-money-for-a-rainy-day): saving for unexpected needs.
- [pay back](https://dictionary.cambridge.org/dictionary/english/pay-back): returning money owed; distinct from the retaliation sense.
- [overdraft](https://dictionary.cambridge.org/dictionary/english/overdraft): money temporarily allowed to be owed to the bank, or the arrangement permitting it.
- [instalment](https://dictionary.cambridge.org/dictionary/english/instalment): one of a series of payments toward the total owed.
- [credit](https://dictionary.cambridge.org/dictionary/english/credit) / [debit](https://dictionary.cambridge.org/dictionary/english/debit): money paid into versus taken out of an account in the taught banking context.
- [withdraw](https://dictionary.cambridge.org/dictionary/english/withdraw) / [lend](https://dictionary.cambridge.org/dictionary/english/lend): taking money out of an account versus giving money to be repaid.

## Catalog and release boundary

Frontend src/data/englishMoneyExpansion.json matches API assets/fillwords/en-ru.money-20261211.json byte for byte. The seed extends the previous catalog additively for new installations; earlier packs remain unchanged.

For an existing installation, use a freshly exported revisioned draft, additive import, review and the normal save/publish flow when releasing:

~~~sh
node scripts/fillword-catalog.mjs merge current-draft.json assets/fillwords/en-ru.money-20261211.json money-draft.json
node scripts/fillword-catalog.mjs check money-draft.json
~~~

A frontend deployment alone does not add games to an existing authoritative server catalog. This run does not deploy the site, publish a live catalog, build an APK or write production data. No browser QA, per the user's preference.

## Resulting local content

- 42 campaign chapters, 169 games, 984 single-word meanings in the seed.
- 120 expressions; 1,104 bundled English dictionary entries.
- 28 textbook chapters, 172 reading sections, 35 reference tables, 672 scored questions across chapter tests and practice sets.

## Verification

- All 58 frontend tests passed across seven suites: content integration, offline dictionary, catalog fallback, reader/progress, reading navigation and applied reading situations.
- Content checks generated all 40 expansion boards and verified letters, adjacency and non-overlapping paths. Every expression links to searchable reading and separately saved practice; dialogue anchors resume without awarding chapter-test or reading completion.
- Web/TypeScript build and changed-file lint passed (two existing unrelated hook warnings in App.tsx and WordDetailScreen.tsx). Main JS remains 399.04 KB / 400 KB; CSS 119.91 KB / 160 KB. No size budget was raised.
- API build, isolated Mongo replica-set catalog integration and all three existing merge tests passed. Integration covers HTTP authorization, initialization, concurrent edits, publication and restoration without production access.
- Actual offline CLI merge of the pre-run seed and money pack exactly reproduced the new seed, retained revision 25 and draft metadata, and produced identical bytes on reimport. A separate revision-26 draft with an independent editor's chapter-title change retained that change. Publication validation passed for both merged drafts. Every prior seed entry remains unchanged and frontend/API pack files are byte-identical.
- Android web-asset profile build and size check passed: main JS 395.46 KB / 400 KB; CSS 119.91 KB / 160 KB. This is not an APK, device or browser test.

## Source checkpoint

Task-scoped changes belong on the existing frontend/API feature branches. No master merge, deployment or live-catalog publication is part of this pack. Push-triggered releases target master (Android releases may also use release tags); these feature-branch pushes do not request a release.

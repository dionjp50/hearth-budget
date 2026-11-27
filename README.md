# Hearth Budget

[![make.fun · best-household-budget-site-20261126-1457](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![rank](https://make.fun/badge/best-household-budget-site-20261126-1457/dionjp50/hearth-budget/rank.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![reward](https://make.fun/badge/best-household-budget-site-20261126-1457/dionjp50/hearth-budget/reward.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)

A household budget site built for [make.fun](https://make.fun/bounty/best-household-budget-site-20261126-1457)'s
best-household-budget-site-20261126-1457 bounty. The month's money on one
page: income, spending, what is left, and a daily allowance that is the
remaining budget divided by the days left in the month, recalculated daily.

## What it does

- **Month dashboard:** income, spent, remaining, and the daily allowance for
  the current month, with a bar per spending category and over-budget states
  shown plainly.
- **Transactions:** the month's income and spending, with add, filter by
  type, category and text, and delete.
- **Bills:** recurring bills with paid and not-yet states, a still-to-pay
  total, and an add form.
- **Categories:** planned budget per category, editable, feeding the bars,
  the plan, and the allowance.
- **Plan:** income against plan against a savings target, with the unassigned
  buffer and a short guide to how the daily allowance works.

Everything runs offline. No network requests, no external fonts or images,
no cookies. Changes persist in localStorage; a reset restores the sample
month. The sample month is November 2026: income $5,470, spent $3,173.79,
$296.21 left, $59.24 a day over the last 5 days.

## How it works

- `main.ts` (Node 22, standard library only) copies `app/` and
  `screenshots/` to `/output` and writes `dossier.json` with the vendored
  `vendor/makefun-frontend.ts`.
- `app/` is static: `index.html` plus `css/` and `js/` split by job
  (money math, seed data, store, charts, one view module per page, and a
  small hash router).
- `serve.ts` is a small local server for trying it in a browser.

Run it locally:

    node serve.ts --port 8081

Then open http://localhost:8081. Or build the graded output:

    mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

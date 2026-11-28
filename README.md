[![make.fun · best-household-budget-site-20261126-1457](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![rank](https://make.fun/badge/best-household-budget-site-20261126-1457/cericy/homeledge/rank.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![reward](https://make.fun/badge/best-household-budget-site-20261126-1457/cericy/homeledge/reward.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)

# HomeLedger

A household budget site that runs entirely offline in a web browser, on a desktop and on a phone, from its own files — no network request, no account, no tracking.

## What it does

- **Dashboard** — monthly income, expenses, balance and savings rate, biggest spending categories against their budgets, budget health and savings-goal progress, and the latest transactions.
- **Transactions** — the full list for the month, with category filter and search. Add, edit and delete entries; everything updates at once. Changes are kept in the browser's localStorage.
- **Budgets** — one budget per category with a progress bar, remaining amount and status (on track, nearly there, at limit, over budget). Edit any budget figure and press Enter to save it.
- **Goals** — savings goals with progress, add funds to any goal, start a new goal, delete one.
- **Reports** — spending by category as an inline SVG bar chart, an income-vs-expenses comparison, a month-to-month comparison, and a full per-category table.

The sample household is November 2026 (with October 2026 to compare): $6,850 income, $5,000.37 spent, $1,849.63 left over — a 27.0% savings rate. Every figure on every page is computed from the same transaction list in `app/data.js`, so the pages can never disagree.

## Run it locally

```sh
node serve.ts
```

Then open http://localhost:8080 in a browser. The site is plain static files in `app/` — it also opens straight from `app/index.html` with no server at all.

## Layout

- `app/index.html` — the page shell: header, navigation, month selector
- `app/style.css` — the whole look, including the phone layout
- `app/data.js` — the sample household: categories, budgets, goals, transactions
- `app/views.js` — the five pages and the maths behind them
- `app/main.js` — routing, state, and every control
- `screenshots/` — screenshots of the site running, listed in `shots.json`

## Entry

Built for the make.fun bounty [Make the best household budget site](https://make.fun/bounty/best-household-budget-site-20261126-1457).

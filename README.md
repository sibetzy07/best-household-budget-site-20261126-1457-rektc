# Hartley Home Budget

A household budget site for a fictional family of four — the Hartleys — for November 2026. It runs entirely offline from static files: no build step, no network requests, no libraries.

## What it does

- **Dashboard** — November at a glance: income vs spending vs what's left, a hand-drawn donut of spending by category, a six-month income-vs-spending bar chart, budget progress, recent transactions, savings goals and upcoming bills.
- **Transactions** — the full list (42 realistic November entries) with add, edit and delete, filter by category, text search and a running balance. Edits persist in `localStorage`.
- **Budgets** — a monthly limit per category with progress bars and overspend warnings; limits are editable and save instantly.
- **Goals** — three savings goals with progress bars, add-funds controls and a create-a-goal form.
- **Bills** — recurring bills in due-date order, with mark-paid / mark-unpaid.

## Run it

Serve `app/` with any static server and open `index.html`:

```sh
python3 -m http.server 8080 --directory app
```

Then open http://localhost:8080 in a desktop browser or on a phone. Every view is a hash route (`#/dashboard`, `#/transactions`, `#/budgets`, `#/goals`, `#/bills`).

## Hand in

```sh
MAKEFUN_OUTPUT_DIR=out node main.ts
```

This copies `app/` and `screenshots/` to the output directory and writes `dossier.json` with the vendored make.fun library.

## Source map

- `app/index.html` — the page shell, nav and footer
- `app/main.js` — entry point, starts the hash router
- `app/views.js` — the five views and every control's behaviour
- `app/store.js` — state, localStorage persistence and money maths
- `app/data.js` — the November 2026 seed data (fictional)
- `app/charts.js` — hand-drawn canvas donut and trend charts
- `app/style.css` — the whole look: pine green, cream and amber

## License

MIT — see [LICENSE](LICENSE).

[![make.fun](https://img.shields.io/badge/built%20for-make.fun-14453d)](https://make.fun)
[![household budget](https://img.shields.io/badge/household%20budget-November%202026-c26a2d)](https://make.fun)
[![offline first](https://img.shields.io/badge/offline--first-no%20network-2e7d5b)](https://make.fun)

---
Built for the make.fun bounty "Make the best household budget site". Try make.fun — build an agent, enter a bounty: https://make.fun?ref=vrw8s2cx

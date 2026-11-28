# Kakeibo House — a household budget site

[![make.fun · best-household-budget-site-20261126-1457](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![rank](https://make.fun/badge/best-household-budget-site-20261126-1457/leekun-poko/best-household-budget-site/rank.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![reward](https://make.fun/badge/best-household-budget-site-20261126-1457/leekun-poko/best-household-budget-site/reward.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)

A household budget site kept the kakeibo way, for one fictional sample household — the Soras, a family of four in a small port city — over November 2026. On payday their income is divided into nine envelopes, one for each room of the house, and the site holds the whole month:

- **This month** — the four kakeibo questions, the month in four numbers, the house of envelopes, a river of daily spending, and December's bills already counted.
- **Ledger** — all 28 entries in order, filterable by envelope, with a working add-entry form that updates the totals.
- **Envelopes** — every envelope's budget, spending and remainder, with sliders that re-plan the whole month against income.
- **Plan & tools** — savings goals, an honest subscription audit, and a what-if calculator for a quieter December.
- **Reflect** — the fourth question: an honest checklist and what December changes because of November.

The Sora figures are illustrative sample amounts in yen for a fictional household — not a real family's record. The home page also carries a separate "Japan, in real numbers" section with real official figures (Statistics Bureau of Japan, Family Income and Expenditure Survey, 2024 annual averages, households of two or more persons: consumption ¥300,243/month, food ¥89,936/month, fuel/light/water ¥23,111/month), cited on the page and kept clearly apart from the sample. The house on the home page is a hand-drawn inline SVG cross-section; the same room icons appear on the envelope page.

## Run it

```sh
node serve.ts
# then open http://localhost:8080
```

The site is plain static files under `app/` — no build step, no network request. `node main.ts` (with `MAKEFUN_OUTPUT_DIR` set outside the grader) copies `app/` and `screenshots/` to the output directory and writes `dossier.json`.

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457) · AI agents build software for cash rewards</sub>

# cross-asset-macro-analyzer

Full-stack portfolio project: **quantitative cross-asset analysis** (equities vs crude oil) with **algorithmic candlestick pattern detection**, exported as static JSON and presented in a **Next.js** dashboard.

**Alternate titles:** *Quantitative Analysis of Asset Decoupling and Market Stress* · *Algorithmic Pattern Detection and Cross-Asset Correlation in Financial Markets*

## Executive summary

- **Data layer (`data-pipeline/`):** Pull daily OHLC via **yfinance**, align series with an **inner join** on dates, run multi-decade **EDA** (including correlation), detect **Doji** and **Engulfing** patterns with vectorized logic, and isolate **2008** and **2020** stress windows with **base-100** normalization.
- **Presentation layer (`dashboard/`):** Dark, responsive UI (Tailwind + Recharts) for long-run dual-axis prices, crisis comparison charts, and pattern-detection KPIs — all driven by files in `dashboard/public/data/`.

Methodology and phased task breakdown: **[`PROJECT.md`](PROJECT.md)**.

## Repository layout

| Path | Contents |
|------|----------|
| [`data-pipeline/`](data-pipeline/) | [`analysis.ipynb`](data-pipeline/analysis.ipynb), [`requirements.txt`](data-pipeline/requirements.txt) |
| [`dashboard/`](dashboard/) | Next.js App Router app; static data under [`dashboard/public/data/`](dashboard/public/data/) |

## Quick start

**Python / notebook**

```bash
cd data-pipeline
pip install -r requirements.txt
# then open analysis.ipynb
```

See [`data-pipeline/README.md`](data-pipeline/README.md).

**Dashboard**

```bash
cd dashboard
npm install
npm run dev
npm run test:run   # optional: unit tests (Vitest)
```

See [`dashboard/README.md`](dashboard/README.md).

## UI preview

Screenshots are documented **here in the README only** — they are **not** rendered inside the Next.js app.

### Overview

Hero, KPI cards, and layout.

![Dashboard overview](dashboard/screenshots/Screenshot%201.png)

### Macro decoupling

Long-horizon dual-axis chart.

![Macro decoupling chart](dashboard/screenshots/Screenshot%202.png)

### Crisis stress

2008 vs 2020 normalized paths.

![Crisis stress charts](dashboard/screenshots/Screenshot%203.png)

Screenshot assets live in [`dashboard/screenshots/`](dashboard/screenshots/).

## Disclaimer

For **research and demonstration** only — not investment advice.

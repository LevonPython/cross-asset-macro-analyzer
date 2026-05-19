# Project scope & methodology

**Working titles**

- *Quantitative Analysis of Asset Decoupling and Market Stress*
- *Algorithmic Pattern Detection and Cross-Asset Correlation in Financial Markets*

This document describes the research and engineering workflow behind **cross-asset-macro-analyzer**. Implementation lives in two places:

| Area | Role |
|------|------|
| [`data-pipeline/`](data-pipeline/) | Python research: ingest, EDA, pattern detection, crisis windows, exports |
| [`dashboard/`](dashboard/) | Next.js UI: reads static JSON from [`dashboard/public/data/`](dashboard/public/data/) |

Static artifacts consumed by the dashboard (regenerate from the notebook / pipeline as needed):

- `macro_long_term.json` — aligned daily levels for long-horizon dual-axis chart  
- `crisis_2008.json`, `crisis_2020.json` — base-100 normalized crisis windows  
- `pattern_summary.json` — aggregate counts and detection rates  

---

## Phase 1: Multi-asset data pipeline

**Objective:** Fetch and sanitize historical financial data for reproducible analysis.

**Tasks**

- Use **yfinance** to pull daily **OHLC** for a major equity index (**S&P 500 proxy**) and a global commodity (**crude oil**) from **2005** through the analysis “present” (notebook-driven).
- Standardize dtypes (e.g. string → numeric), strip NaNs where appropriate, and validate series integrity.
- **Inner join on calendar dates** so equities and commodities share **exactly aligned trading rows**.

**Repo mapping:** [`data-pipeline/analysis.ipynb`](data-pipeline/analysis.ipynb) · dependencies in [`data-pipeline/requirements.txt`](data-pipeline/requirements.txt).

---

## Phase 2: Macro-level exploratory analysis (EDA)

**Objective:** Characterize baseline statistical relationships between equities and commodities over a multi-decade horizon.

**Tasks**

- Rolling and full-sample descriptive statistics (e.g. mean, volatility).
- **Pearson correlation** (and related intuition) for long-run linear co-movement.
- **Dual-axis time series** of price trajectories — mirrored in the dashboard as the macro decoupling chart ([`dashboard/app/page.tsx`](dashboard/app/page.tsx), [`dashboard/components/dashboard/charts.tsx`](dashboard/components/dashboard/charts.tsx)).

**Repo mapping:** notebook outputs inform interpretation; dashboard visualizes exported long-term series.

---

## Phase 3: Algorithmic price-action detection

**Objective:** Encode candlestick heuristics as explicit rules and measure their historical frequency.

**Tasks**

- Define **strict mathematical conditions** for:
  - **Doji** — small body vs range (indecision).
  - **Engulfing** — body engulfs prior body (potential momentum / reversal context).
- Implement **vectorized** scans (Pandas / NumPy-style operations) over aligned OHLC rows.
- Report historical **frequency** (counts and percentages).
- Use notebook plots (e.g. zoomed overlays / scatter-style checks) to **sanity-check** detections.

**Repo mapping:** aggregates surface as [`dashboard/public/data/pattern_summary.json`](dashboard/public/data/pattern_summary.json) and KPI cards on the home page.

---

## Phase 4: Crisis behavior normalization

**Objective:** Stress-test how the pair behaves during systemic shocks.

**Tasks**

- Isolate two macro-shock windows:
  - **2008 — Global Financial Crisis**
  - **2020 — COVID-19 crash**
- Apply **base-100 normalization** inside each window so paths are comparable in **percentage** terms (drawdown depth, recovery shape).
- Produce a **quantitative narrative** contrasting slower structural stress vs a sharp liquidity shock (details belong in notebook Markdown / findings).

**Repo mapping:** crisis series JSON → [`dashboard/public/data/crisis_2008.json`](dashboard/public/data/crisis_2008.json), [`dashboard/public/data/crisis_2020.json`](dashboard/public/data/crisis_2020.json); side-by-side charts in the dashboard.

---

## Phase 5: Portfolio-ready documentation

**Objective:** Keep the repo reproducible and easy for reviewers to navigate.

**Tasks**

- Maintain a clear **root [`README.md`](README.md)** with an executive summary and pointers into code.
- Keep **[`data-pipeline/requirements.txt`](data-pipeline/requirements.txt)** current for Python env reproduction.
- Ensure **[`data-pipeline/analysis.ipynb`](data-pipeline/analysis.ipynb)** uses well-structured **Markdown cells** explaining *why* each section exists, not only *what* the code does.
- Frontend setup documented in **[`dashboard/README.md`](dashboard/README.md)**.
- Dashboard unit tests (**Vitest** + Testing Library): `npm run test` / `npm run test:run` in [`dashboard/`](dashboard/).

---

## Disclaimer

This project is for **research and demonstration**. It is **not** investment advice.

# Data pipeline

Python research environment for downloading aligned equity vs commodity OHLC, exploratory analysis, candlestick pattern counts, crisis-window normalization, and JSON exports for the dashboard.

## Setup

```bash
python -m venv .venv
source .venv/bin/activate   # Windows: .venv\Scripts\activate
pip install -r requirements.txt
```

Open [`analysis.ipynb`](analysis.ipynb) in Jupyter or VS Code. Use Markdown cells to narrate methodology (Phase 5); export refreshed series into [`../dashboard/public/data/`](../dashboard/public/data/) when you change the analytics.

Broader project phases and repo mapping: [`../PROJECT.md`](../PROJECT.md).

## Outputs consumed by the frontend

| File | Purpose |
|------|---------|
| `macro_long_term.json` | Long-horizon aligned closes |
| `crisis_2008.json`, `crisis_2020.json` | Base-100 crisis windows |
| `pattern_summary.json` | Pattern detection aggregates |

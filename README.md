# Ho Hin (Adrian) Szeto — Equity Research & Financial Modeling Portfolio

**Live Portfolio:** [https://a-szto.github.io/aszto.github.io/](https://a-szto.github.io/aszto.github.io/)

Independent North American equity research initiation reports, segment-level DCF valuation models, and scenario analyses built with Excel/VBA and Python.

## Featured Coverage

| Company | Ticker | Rating | Base Target | Upside (vs. 30D Avg) | Deliverables |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Celestica Inc.** | TSX: CLS \| NYSE: CLS | **BUY** | $331.72 USD (C$470.88) | +43.0% | [PDF Report](Celestica_CLS_Equity_Research_Report_2026.pdf) · [6-Tab Excel DCF](Celestica_CLS_DCF_Model_2026-v3.xlsx) |

## Repository Structure

```text
.
├── index.html                                  # Main portfolio page (SEO + Open Graph + Lightbox)
├── h_szeto_resume.pdf                          # Resume (PDF)
├── Celestica_CLS_Equity_Research_Report_2026.pdf
├── Celestica_CLS_DCF_Model_2026-v3.xlsx
├── chart_revenue_mix.png
├── chart_fcf_inflection.png
└── assets/
    ├── branding/
    │   ├── favicon.svg                         # Custom "AS" institutional monogram favicon
    │   └── og-preview.png                      # 1200×630 LinkedIn / Open Graph share preview card
    ├── css/
    │   └── styles.css                          # Institutional navy/slate stylesheet
    └── js/
        ├── reports.js                          # Structured coverage data (single source of truth)
        └── main.js                             # Coverage table, filters, scenario switcher & lightbox
```

## Adding Future TSX / NYSE Initiation Reports

1. Place new report files (PDF, Excel model, high-res PNG charts) in a new folder such as `reports/<ticker>-<year>/`.
2. Add a new report object to the top of `PORTFOLIO_REPORTS` in `assets/js/reports.js`.
3. The Coverage Universe table, exchange filter pills (`TSX` / `NYSE`), Bull/Base/Bear scenario controls, and click-to-zoom chart lightbox update automatically.
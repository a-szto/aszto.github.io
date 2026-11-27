# Ho Hin (Adrian) Szeto — Equity Research & Financial Modeling Portfolio

**Live Portfolio:** [https://a-szto.github.io/aszto.github.io/](https://a-szto.github.io/aszto.github.io/)

Independent North American equity research initiation reports, segment-level DCF valuation models, and scenario analyses built with Excel/VBA and Python.

## Featured Coverage

| Company | Ticker | Rating | Base Target | Implied Return | Deliverables |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Celestica Inc.** | TSX: CLS \| NYSE: CLS | **BUY** | $331.72 USD (C$470.88) | +43.0% (vs. 30D Avg) | [PDF Report](reports/cls-2026/Celestica_CLS_Equity_Research_Report_2026.pdf) · [6-Tab Excel DCF](reports/cls-2026/Celestica_CLS_DCF_Model_2026-v3.xlsx) |
| **Aritzia Inc.** | TSX: ATZ | **HOLD** | C$144.06 CAD (US$101.49) | -3.2% (vs. Spot) | [PDF Report](reports/atz-2026/Aritzia_ATZ_Equity_Research_Report_2026.pdf) · [6-Tab Retail DCF](reports/atz-2026/Aritzia_ATZ_DCF_Model_2026.xlsx) |
| **Cameco Corporation** | TSX: CCO \| NYSE: CCJ | **BUY** | C$103.91 CAD (US$72.45) | +24.9% (vs. Nov 20) | [PDF Report](reports/cco-2026/Cameco_CCO_Equity_Research_Report_2026.pdf) · [6-Tab SOTP / DCF](reports/cco-2026/Cameco_CCO_DCF_Model_2026.xlsx) |

## Quantitative & Data Projects

| Project | Category | Highlight | Repository |
| :--- | :--- | :--- | :--- |
| **Systematic News-Driven Market-Making & ETF Arbitrage Engine** | Quantitative Trading | **1st Place** · MGFD60 RIT PD3 | [a-szto/rit-etf-arb-engine](https://github.com/a-szto/rit-etf-arb-engine) |

## Repository Structure

```text
.
├── index.html                                  # Main portfolio page (SEO + Open Graph + Lightbox)
├── h_szeto_resume.pdf                          # Resume (PDF)
├── reports/
│   ├── cls-2026/
│   │   ├── Celestica_CLS_Equity_Research_Report_2026.pdf
│   │   ├── Celestica_CLS_DCF_Model_2026-v3.xlsx
│   │   ├── chart_revenue_mix.png
│   │   └── chart_fcf_inflection.png
│   ├── atz-2026/
│   │   ├── Aritzia_ATZ_Equity_Research_Report_2026.pdf
│   │   ├── Aritzia_ATZ_DCF_Model_2026.xlsx
│   │   ├── chart_revenue_channel.png
│   │   └── chart_margin_fcf.png
│   └── cco-2026/
│       ├── Cameco_CCO_Equity_Research_Report_2026.pdf
│       ├── Cameco_CCO_DCF_Model_2026.xlsx
│       ├── chart_segment_ebitda.png
│       └── chart_valuation_sensitivity.png
└── assets/
    ├── branding/
    │   ├── favicon.svg                         # Custom "AS" institutional monogram favicon
    │   └── og-preview.png                      # 1200×630 LinkedIn / Open Graph share preview card
    ├── css/
    │   └── styles.css                          # Institutional navy/slate stylesheet
    └── js/
        ├── reports.js                          # Structured equity research data (single source of truth)
        ├── projects.js                         # Structured quantitative, data & coding projects data
        └── main.js                             # Coverage table, filters, projects grid, scenarios & lightbox
```

## Adding Future TSX / NYSE Initiation Reports

1. Place new report files (PDF, Excel model, high-res PNG charts) in a new folder such as `reports/<ticker>-<year>/`.
2. Add a new report object to the top of `PORTFOLIO_REPORTS` in `assets/js/reports.js`.
3. The Coverage Universe table, exchange filter pills (`TSX` / `NYSE`), Bull/Base/Bear scenario controls, and click-to-zoom chart lightbox update automatically.

## Adding Future Quantitative, Data & Coding Projects

1. Prepend a new project object to `PORTFOLIO_PROJECTS` in `assets/js/projects.js`.
2. Category filter pills (e.g., `Quantitative Trading`, `Data Analytics`, `Python & SQL`) and the responsive project cards grid update automatically.
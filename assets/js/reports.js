/**
 * Portfolio Equity Research Coverage Data
 * ---------------------------------------------------------------------------
 * Single source of truth for the Coverage Universe table, Quick-Glance Preview
 * Cards, Open Graph generator, and full equity research cards.
 *
 * HOW TO ADD A NEW TSX / NYSE INITIATION REPORT:
 * 1. Drop your report assets into a new folder, e.g.:
 *      reports/<ticker>-<year>/
 *        - <Company>_<Ticker>_Equity_Research_Report_<Year>.pdf
 *        - <Company>_<Ticker>_DCF_Model_<Year>.xlsx
 *        - chart_1.png
 *        - chart_2.png
 * 2. Prepend a new report object to PORTFOLIO_REPORTS below.
 * 3. The Coverage Universe table, Preview Cards, Exchange filter pills,
 *    Valuation Range Bar, Scenario toggle, and Lightbox update automatically.
 */

window.PORTFOLIO_REPORTS = [
  {
    id: 'cls-2026',
    company: 'Celestica Inc.',
    ticker: 'CLS',
    exchanges: ['TSX', 'NYSE'],
    tickerDisplay: 'TSX: CLS | NYSE: CLS',
    reportType: 'Equity Research Initiation',
    sector: 'Technology Hardware & AI Data Center Infrastructure',
    shortSector: 'Tech Hardware / AI Infra',
    date: 'Nov 4, 2026',
    rating: 'BUY',
    ratingTone: 'buy',
    previewHook: 'Design-led 800G/1.6T HPS switching and custom AI racks drive a $3.49B 2030E UFCF inflection at 11.0x 2027E EPS.',
    referencePrice: {
      label: 'Spot Price (NYSE: CLS)',
      value: '$236.41 USD',
      sub: 'C$330.24 TSX • Nov 4, 2026 Close'
    },
    valuationRange: {
      currency: 'USD',
      symbol: '$',
      ref: 236.41,
      bear: 176.03,
      base: 332.33,
      bull: 454.96
    },
    defaultScenario: 'base',
    scenarios: {
      bear: {
        label: 'Bear',
        pillLabel: 'BEAR CASE',
        pillTone: 'bear',
        targetDisplay: '$176.03 USD (C$246.07)',
        upside: '-25.5%',
        upsideTone: 'negative',
        upsideSub: '2.50% TGR / 8.0x Exit • Perp $166 / Exit $187',
        note: 'CapEx digestion; 2027E CCS +70%, 28E–30E +8%/+3%/+2%; CCS margin 7.2%.'
      },
      base: {
        label: 'Base',
        pillLabel: 'BUY',
        pillTone: 'buy',
        targetDisplay: '$332.33 USD (C$464.56)',
        upside: '+40.6%',
        upsideTone: 'positive',
        upsideSub: '50/50 Blend • 3.00% TGR ($289) & 10.0x Exit ($376)',
        note: 'Mgmt 26E–27E guide met; 28E–30E CCS +25%/+12%/+7%; CCS margin 8.8%.'
      },
      bull: {
        label: 'Bull',
        pillLabel: 'BULL CASE',
        pillTone: 'bull',
        targetDisplay: '$454.96 USD (C$635.99)',
        upside: '+92.4%',
        upsideTone: 'positive',
        upsideSub: '3.50% TGR / 12.0x Exit • Perp $371 / Exit $539',
        note: 'Sustained AI rack & 1.6T cycle; 28E–30E CCS +35%/+18%/+10%; CCS margin 9.5%.'
      }
    },
    extraKpis: [
      {
        label: '2027E Guidance Anchor',
        value: '$40.0B Rev',
        sub: '9.0% Adj. EBIT Margin • $21.50 EPS'
      },
      {
        label: '2030E FCF Inflection',
        value: '$3.49B UFCF',
        sub: 'Post-$1.75B 2027E CapEx trough'
      }
    ],
    thesisParagraphs: [
      'Celestica has structurally re-rated from a cyclical contract manufacturer into a design-led infrastructure partner for hyperscale AI data centers—anchored by its Hardware Platform Solutions (HPS) 800G/1.6T networking switches and custom AI racks.',
      'While the market has penalized near-term cash absorption from its $1.5B–$2.0B 2027 CapEx ramp and working capital build, a $3.17B net cash balance sheet self-funds the expansion ahead of a $3.49B unlevered free cash flow inflection by 2030E. At 11.0x 2027E EPS (vs. 15.1x peer median), CLS offers an asymmetric risk/reward setup.'
    ],
    rigorHeading: 'Model Architecture & Rigor',
    rigorPoints: [
      {
        lead: 'Segment-Level Build:',
        text: 'Separate CCS and ATS revenue & margin trajectories (2023A–2030E).'
      },
      {
        lead: 'Conservative Cash Basis:',
        text: 'Explicitly deducts Stock-Based Compensation from Non-GAAP EBIT.'
      },
      {
        lead: 'Working Capital & CapEx Trough:',
        text: 'Models the -$490M 2027E UFCF trough before normalization.'
      },
      {
        lead: 'Dynamic Controls:',
        text: 'Interactive Bull/Base/Bear scenarios and Spot/30D/90D/YTD reference price toggle at 11.47% USD WACC.'
      }
    ],
    charts: [
      {
        src: 'reports/cls-2026/chart_revenue_mix.png',
        alt: 'Celestica Revenue Trajectory by Segment 2023A–2030E',
        caption: 'Figure 1: Segment Revenue Mix — CCS Hyper-Growth vs. ATS Stability (2023A–2030E)',
        width: 2160,
        height: 1080
      },
      {
        src: 'reports/cls-2026/chart_fcf_inflection.png',
        alt: 'Celestica Cash Flow Inflection EBITDA vs CapEx vs UFCF',
        caption: 'Figure 2: Cash Flow Inflection — Post-SBC EBITDA, CapEx & Unlevered FCF (2024A–2030E)',
        width: 2160,
        height: 1080
      }
    ],
    links: {
      pdf: 'reports/cls-2026/Celestica_CLS_Equity_Research_Report_2026.pdf',
      pdfLabel: 'Read Full Report (PDF)',
      model: 'reports/cls-2026/Celestica_CLS_DCF_Model_2026-v3.xlsx',
      modelLabel: 'Download DCF Model (.xlsx)'
    },
    tags: [
      '6-Tab Excel DCF',
      'WACC & Sensitivities',
      'EMS Peer Comps',
      'Python Charts'
    ]
  },
  {
    id: 'atz-2026',
    company: 'Aritzia Inc.',
    ticker: 'ATZ',
    exchanges: ['TSX'],
    tickerDisplay: 'TSX: ATZ',
    reportType: 'Equity Research Initiation',
    sector: 'Specialty Apparel & Everyday Luxury Retail',
    shortSector: 'Specialty Retail / Apparel',
    date: 'Nov 12, 2026',
    rating: 'HOLD',
    ratingTone: 'hold',
    previewHook: 'Bottom-up boutique sq. ft. flywheel, 43% FY32E digital mix & +890 bps gross margin recovery—priced for perfection at 29.8x FY27E EPS.',
    referencePrice: {
      label: 'Spot Price (TSX: ATZ)',
      value: 'C$155.90 CAD',
      sub: 'US$109.35 • Nov 12, 2026 Close'
    },
    valuationRange: {
      currency: 'CAD',
      symbol: 'C$',
      ref: 155.90,
      bear: 73.93,
      base: 142.61,
      bull: 205.21
    },
    defaultScenario: 'base',
    scenarios: {
      bear: {
        label: 'Bear',
        pillLabel: 'BEAR CASE',
        pillTone: 'bear',
        targetDisplay: 'C$73.93 CAD (US$51.86)',
        upside: '-52.6%',
        upsideTone: 'negative',
        upsideSub: '2.75% TGR / 10.5x Exit • Perp C$67 / Exit C$81',
        note: 'U.S. tariff & promo drag (GM fades to 45.5%); 202 boutiques; C$2,160/sf; 39% digital.'
      },
      base: {
        label: 'Base',
        pillLabel: 'HOLD',
        pillTone: 'hold',
        targetDisplay: 'C$142.61 CAD (US$100.03)',
        upside: '-8.5%',
        upsideTone: 'negative',
        upsideSub: '50/50 Blend • 3.50% TGR (C$123) & 13.5x Exit (C$163)',
        note: 'Mgmt FY27E guide & FY32E plan met: 220 boutiques; C$2,375/sf; 43.0% digital; GM 48.5%.'
      },
      bull: {
        label: 'Bull',
        pillLabel: 'BULL CASE',
        pillTone: 'bull',
        targetDisplay: 'C$205.21 CAD (US$143.94)',
        upside: '+31.6%',
        upsideTone: 'positive',
        upsideSub: '3.75% TGR / 15.0x Exit • Perp C$174 / Exit C$236',
        note: 'Faster U.S. flagships & loyalty upside: 227 boutiques; C$2,530/sf; 45.2% digital; GM 50.0%.'
      }
    },
    extraKpis: [
      {
        label: 'FY2027E Guidance Anchor',
        value: 'C$4.83B Rev',
        sub: '47.4% Gross Margin • 20.0% Adj. EBITDA'
      },
      {
        label: 'FY2032E Five-Year Plan',
        value: 'C$9.67B Rev',
        sub: '220 Boutiques • 43.0% Digital • C$1.16B UFCF'
      }
    ],
    thesisParagraphs: [
      'Aritzia is one of North America’s premier specialty retail compounders—scaling from 146 boutiques in Q2 FY2027 toward 220 by FY2032E via 10,000+ sq. ft. U.S. boutiques (12–18 month cash payback), an app-driven digital surge (+62% YTD), and an ~890 bps gross margin recovery off its FY2024 trough (38.5% to 47.4% FY2027E ex-tariff refunds).',
      'Yet at C$155.90 (C$18.32B market cap; 29.8x FY2027E Adj. EPS and 19.9x Post-SBC EBITDA vs. 14.3x / 7.7x peer medians), full execution of the FY2032 C$9.7B strategic plan is already priced in, leaving minimal cushion for U.S. tariff/de minimis friction or tougher second-half comps. We initiate at HOLD (C$142.61 target) and favor entries below C$125.'
    ],
    rigorHeading: 'Model Architecture & Retail Unit Economics',
    rigorPoints: [
      {
        lead: 'Multiplicative Retail Engine:',
        text: 'Forecasts Retail revenue explicitly from Avg. Boutiques × Avg. Sq. Ft. × Sales/Sq. Ft. (FY24A–FY32E).'
      },
      {
        lead: 'E-Commerce & Margin Bridge:',
        text: 'Tracks Digital penetration (33.7% → 43.0%) and normalized Gross Margin recovery excluding Q2’s one-time C$97.4M tariff refund.'
      },
      {
        lead: 'IFRS 16 & Post-SBC Discipline:',
        text: 'Deducts SBC and cash boutique rent from UFCF while excluding IFRS 16 lease liabilities from EV to prevent double-counting.'
      },
      {
        lead: 'Stub-Period DCF Precision:',
        text: 'Discounts H2 FY27E (50% stub) + FY28E–FY32E back to the Aug 30, 2026 balance sheet at 10.18% CAD WACC.'
      }
    ],
    charts: [
      {
        src: 'reports/atz-2026/chart_revenue_channel.png',
        alt: 'Aritzia Revenue Trajectory by Channel and Digital Penetration FY2024A–FY2032E',
        caption: 'Figure 1: Bottom-Up Channel Revenue Build — Retail Boutique Expansion vs. Digital Penetration (FY2024A–FY2032E)',
        width: 2160,
        height: 1080
      },
      {
        src: 'reports/atz-2026/chart_margin_fcf.png',
        alt: 'Aritzia Gross Margin Recovery and Cash Flow Inflection EBITDA vs CapEx vs UFCF',
        caption: 'Figure 2: Gross Margin Recovery (+1,000 bps FY24A–FY32E) & Cash Flow Inflection (Post-SBC EBITDA, CapEx & UFCF)',
        width: 2160,
        height: 1080
      }
    ],
    links: {
      pdf: 'reports/atz-2026/Aritzia_ATZ_Equity_Research_Report_2026.pdf',
      pdfLabel: 'Read Full Report (PDF)',
      model: 'reports/atz-2026/Aritzia_ATZ_DCF_Model_2026.xlsx',
      modelLabel: 'Download DCF Model (.xlsx)'
    },
    tags: [
      '6-Tab Retail DCF',
      'Sq. Ft. Unit Economics',
      'Gross Margin Recovery',
      'Apparel Peer Comps'
    ]
  },
  {
    id: 'cco-2026',
    company: 'Cameco Corporation',
    ticker: 'CCO',
    exchanges: ['TSX', 'NYSE'],
    tickerDisplay: 'TSX: CCO | NYSE: CCJ',
    reportType: 'Equity Research Initiation',
    sector: 'Energy & Nuclear Fuel Cycle (Uranium, Conversion & Westinghouse JV)',
    shortSector: 'Nuclear / Uranium Cycle',
    date: 'Nov 20, 2026',
    rating: 'BUY',
    ratingTone: 'buy',
    previewHook: '3-segment SOTP (Uranium Mining, Fuel Services & Westinghouse 49% JV) trading at 15.7x 2027E look-through EBITDA amid record US$98/lb LT uranium.',
    referencePrice: {
      label: 'Spot Price (TSX: CCO)',
      value: 'C$83.18 CAD',
      sub: 'US$58.00 NYSE • Nov 20, 2026 Close'
    },
    valuationRange: {
      currency: 'CAD',
      symbol: 'C$',
      ref: 83.18,
      bear: 42.08,
      base: 103.91,
      bull: 160.73
    },
    defaultScenario: 'base',
    scenarios: {
      bear: {
        label: 'Bear',
        pillLabel: 'BEAR CASE',
        pillTone: 'bear',
        targetDisplay: 'C$42.08 CAD (US$29.34)',
        upside: '-49.4%',
        upsideTone: 'negative',
        upsideSub: 'US$75/lb U3O8 • 10.5x/13.0x Exit • WEC US$9.6B EV',
        note: 'Uranium softens to mid-$70s contract floors; U.S. AP1000 agreements stall; 2031E Look-Thru EBITDA C$2.74B.'
      },
      base: {
        label: 'Base',
        pillLabel: 'BUY',
        pillTone: 'buy',
        targetDisplay: 'C$103.91 CAD (US$72.45)',
        upside: '+24.9%',
        upsideTone: 'positive',
        upsideSub: '50/50 SOTP Blend • Perp C$94.39 & Exit C$113.44',
        note: 'Legacy contracts roll off to US$105/lb (+1.4%/yr vs $98 LT); WEC 49% hits US$950M EBITDA (US$19.8B 100% EV).'
      },
      bull: {
        label: 'Bull',
        pillLabel: 'BULL CASE',
        pillTone: 'bull',
        targetDisplay: 'C$160.73 CAD (US$112.07)',
        upside: '+93.2%',
        upsideTone: 'positive',
        upsideSub: 'US$125/lb U3O8 • 15.0x/19.0x Exit • WEC US$29.0B EV',
        note: 'Structural deficit captures $75–$160 collar midpoint; full U.S.–Korea 6x AP1000 & Westinghouse IPO re-rating.'
      }
    },
    extraKpis: [
      {
        label: 'LT U₃O₈ Benchmark',
        value: 'US$98.00/lb',
        sub: '30-Yr High • +US$10/lb = +C$9.53/sh'
      },
      {
        label: '2031E Look-Thru Engine',
        value: 'C$4.78B EBITDA',
        sub: 'C$3.04B UFCF • WEC 49% Eq. C$26.33/sh'
      }
    ],
    thesisParagraphs: [
      'Cameco shares have pulled back 54% from January 2026 highs to fresh 52-week lows (C$83.06 / US$57.87) following Q3’s extended Key Lake maintenance shutdown and a broad AI-power sell-off—even as the industry Long-Term U₃O₈ contract price hit a 30-year record of US$98.00/lb (TradeTech US$99/lb) and 49%-owned Westinghouse submitted a confidential SEC Form S-1 IPO filing.',
      'Raw IFRS screens (~47x EV/EBITDA) misprice CCO by omitting equity-accounted Westinghouse EBITDA and legacy contract caps (US$66.50/lb 2026E vs. US$98/lb market). Modeling Uranium Mining (C$74.28/sh), Fuel Services (C$11.50/sh), and Westinghouse 49% Equity (C$26.33/sh net of 49% non-recourse debt) separately reveals a 15.7x 2027E look-through multiple and a C$103.91 BUY target (+24.9% base; +93.2% bull).'
    ],
    rigorHeading: '3-Segment SOTP Architecture & Sensitivity Rigor',
    rigorPoints: [
      {
        lead: 'Separate 3-Segment Build:',
        text: 'Models Uranium Mining (incl. 40% JV Inkai dividends), Fuel Services (UF₆/CANDU), and Westinghouse 49% JV independently (2024A–2031E).'
      },
      {
        lead: '2-Way U₃O₈ Price vs. WACC Matrix:',
        text: '686-formula Excel workbook features live closed-form 2-way sensitivity across US$75–$135/lb realized U₃O₈ and 8.17%–10.17% CAD WACC.'
      },
      {
        lead: 'Zero Double-Counting Discipline:',
        text: 'Explicitly deducts after-tax Corporate & SBC PV (-C$7.85/sh) and 49% of Westinghouse’s US$3.5B non-recourse term loan (-C$2,460M).'
      },
      {
        lead: 'Westinghouse IPO Optionality:',
        text: 'Includes a secondary 2-way sensitivity quantifying Westinghouse exit multiple re-rating (12.5x–20.5x) toward BWX Technologies.'
      }
    ],
    charts: [
      {
        src: 'reports/cco-2026/chart_segment_ebitda.png',
        alt: 'Cameco 3-Segment Look-Through Adjusted EBITDA Build and Realized Uranium Price Trajectory 2024A–2031E',
        caption: 'Figure 1: 3-Segment Look-Through Adjusted EBITDA Build (Uranium Mining, Fuel Services, Westinghouse 49% JV) & Realized U₃O₈ Price (2024A–2031E)',
        width: 2160,
        height: 1080
      },
      {
        src: 'reports/cco-2026/chart_valuation_sensitivity.png',
        alt: 'Cameco 3-Segment SOTP Valuation Bridge and 2-Way Realized Uranium Price vs WACC Sensitivity Heatmap',
        caption: 'Figure 2: 3-Segment SOTP Valuation Bridge (C$/sh) & 2-Way Sensitivity Heatmap — Realized Uranium Price (US$/lb) vs. CAD WACC',
        width: 2160,
        height: 1080
      }
    ],
    links: {
      pdf: 'reports/cco-2026/Cameco_CCO_Equity_Research_Report_2026.pdf',
      pdfLabel: 'Read Full Report (PDF)',
      model: 'reports/cco-2026/Cameco_CCO_DCF_Model_2026.xlsx',
      modelLabel: 'Download SOTP / DCF Model (.xlsx)'
    },
    tags: [
      '6-Tab SOTP DCF',
      '3-Segment & JV Build',
      'U₃O₈ vs. WACC Matrix',
      'Nuclear Peer Comps'
    ]
  }
];


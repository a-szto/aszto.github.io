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
    date: 'Nov 2026',
    rating: 'BUY',
    ratingTone: 'buy',
    previewHook: 'Design-led 800G/1.6T HPS switching and custom AI racks drive a $3.49B 2030E UFCF inflection at 10.8x 2027E EPS.',
    referencePrice: {
      label: 'Reference Price (30D Avg)',
      value: '$231.98 USD',
      sub: 'C$329.30 • Filters short-term noise'
    },
    valuationRange: {
      currency: 'USD',
      symbol: '$',
      ref: 231.98,
      bear: 175.73,
      base: 331.72,
      bull: 454.10
    },
    defaultScenario: 'base',
    scenarios: {
      bear: {
        label: 'Bear',
        pillLabel: 'BEAR CASE',
        pillTone: 'bear',
        targetDisplay: '$175.73 USD (C$249.46)',
        upside: '-24.2%',
        upsideTone: 'negative',
        upsideSub: '2.50% TGR / 8.0x Exit • Perp $165 / Exit $186',
        note: 'CapEx digestion; 2027E CCS +70%, 28E–30E +8%/+3%/+2%; CCS margin 7.2%.'
      },
      base: {
        label: 'Base',
        pillLabel: 'BUY',
        pillTone: 'buy',
        targetDisplay: '$331.72 USD (C$470.88)',
        upside: '+43.0%',
        upsideTone: 'positive',
        upsideSub: '50/50 Blend • 3.00% TGR ($288) & 10.0x Exit ($375)',
        note: 'Mgmt 26E–27E guide met; 28E–30E CCS +25%/+12%/+7%; CCS margin 8.8%.'
      },
      bull: {
        label: 'Bull',
        pillLabel: 'BULL CASE',
        pillTone: 'bull',
        targetDisplay: '$454.10 USD (C$644.60)',
        upside: '+95.8%',
        upsideTone: 'positive',
        upsideSub: '3.50% TGR / 12.0x Exit • Perp $370 / Exit $539',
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
      'While the market has penalized near-term cash absorption from its $1.5B–$2.0B 2027 CapEx ramp and working capital build, a $3.17B net cash balance sheet self-funds the expansion ahead of a $3.49B unlevered free cash flow inflection by 2030E. At 10.8x 2027E EPS (vs. 14.5x peer median), CLS offers an asymmetric risk/reward setup.'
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
        text: 'Interactive Bull/Base/Bear scenarios and 30D/90D/YTD/Spot reference price toggle.'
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
    date: 'Nov 2026',
    rating: 'HOLD',
    ratingTone: 'hold',
    previewHook: 'Bottom-up boutique sq. ft. flywheel, 43% FY32E digital mix & +890 bps gross margin recovery—priced for perfection at 28.5x FY27E EPS.',
    referencePrice: {
      label: 'Spot Price (TSX: ATZ)',
      value: 'C$148.79 CAD',
      sub: 'US$104.82 • Nov 25, 2026 Close'
    },
    valuationRange: {
      currency: 'CAD',
      symbol: 'C$',
      ref: 148.79,
      bear: 74.60,
      base: 144.06,
      bull: 207.39
    },
    defaultScenario: 'base',
    scenarios: {
      bear: {
        label: 'Bear',
        pillLabel: 'BEAR CASE',
        pillTone: 'bear',
        targetDisplay: 'C$74.60 CAD (US$52.55)',
        upside: '-49.9%',
        upsideTone: 'negative',
        upsideSub: '2.75% TGR / 10.5x Exit • Perp C$68 / Exit C$81',
        note: 'U.S. tariff & promo drag (GM fades to 45.5%); 202 boutiques; C$2,160/sf; 39% digital.'
      },
      base: {
        label: 'Base',
        pillLabel: 'HOLD',
        pillTone: 'hold',
        targetDisplay: 'C$144.06 CAD (US$101.49)',
        upside: '-3.2%',
        upsideTone: 'negative',
        upsideSub: '50/50 Blend • 3.50% TGR (C$125) & 13.5x Exit (C$163)',
        note: 'Mgmt FY27E guide & FY32E plan met: 220 boutiques; C$2,375/sf; 43.0% digital; GM 48.5%.'
      },
      bull: {
        label: 'Bull',
        pillLabel: 'BULL CASE',
        pillTone: 'bull',
        targetDisplay: 'C$207.39 CAD (US$146.10)',
        upside: '+39.4%',
        upsideTone: 'positive',
        upsideSub: '3.75% TGR / 15.0x Exit • Perp C$177 / Exit C$238',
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
      'Yet at C$148.79 (C$17.48B market cap; 28.5x FY2027E Adj. EPS and 19.0x Post-SBC EBITDA vs. 13.3x / 7.7x peer medians), full execution of the FY2032 C$9.7B strategic plan is already priced in, leaving minimal cushion for U.S. tariff/de minimis friction or tougher second-half comps. We initiate at HOLD (C$144.06 target) and favor entries below C$125.'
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
        text: 'Discounts H2 FY27E (50% stub) + FY28E–FY32E back to the Aug 30, 2026 balance sheet at 10.07% CAD WACC.'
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
  }
];

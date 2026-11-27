/**
 * Portfolio Equity Research Coverage Data
 * ---------------------------------------------------------------------------
 * Single source of truth for the Coverage Universe table and research cards.
 *
 * HOW TO ADD A NEW TSX / NYSE INITIATION REPORT:
 * 1. Drop your report assets into a new folder, e.g.:
 *      reports/atd-2027/
 *        - Alimentation_Couche_Tard_Report_2027.pdf
 *        - Alimentation_Couche_Tard_DCF_2027.xlsx
 *        - chart_revenue.png
 *        - chart_fcf.png
 * 2. Duplicate the object structure below and prepend it to PORTFOLIO_REPORTS
 *    so your newest initiation appears first.
 * 3. Exchange filter pills (All / TSX / NYSE) and the Coverage Universe table
 *    update automatically.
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
    referencePrice: {
      label: 'Reference Price (30D Avg)',
      value: '$231.98 USD',
      sub: 'C$329.30 • Filters short-term noise'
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
        src: 'chart_revenue_mix.png',
        alt: 'Celestica Revenue Trajectory by Segment 2023A–2030E',
        caption: 'Figure 1: Segment Revenue Mix — CCS Hyper-Growth vs. ATS Stability (2023A–2030E)',
        width: 2160,
        height: 1080
      },
      {
        src: 'chart_fcf_inflection.png',
        alt: 'Celestica Cash Flow Inflection EBITDA vs CapEx vs UFCF',
        caption: 'Figure 2: Cash Flow Inflection — Post-SBC EBITDA, CapEx & Unlevered FCF (2024A–2030E)',
        width: 2160,
        height: 1080
      }
    ],
    links: {
      pdf: 'Celestica_CLS_Equity_Research_Report_2026.pdf',
      pdfLabel: 'Read Full Report (PDF)',
      model: 'Celestica_CLS_DCF_Model_2026-v3.xlsx',
      modelLabel: 'Download DCF Model (.xlsx)'
    },
    tags: [
      '6-Tab Excel DCF',
      'WACC & Sensitivities',
      'EMS Peer Comps',
      'Python Charts'
    ]
  }
];

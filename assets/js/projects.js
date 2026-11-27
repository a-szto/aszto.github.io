/**
 * Portfolio Quantitative, Data & Coding Projects
 * ---------------------------------------------------------------------------
 * Single source of truth for the "Quantitative & Data Projects" section.
 *
 * HOW TO ADD A NEW QUANTITATIVE, DATA, OR CODING PROJECT:
 * 1. Prepend a new project object to PORTFOLIO_PROJECTS below.
 * 2. Use a consistent category (e.g., 'Quantitative Trading', 'Data Analytics',
 *    'Financial Engineering', 'Python & SQL').
 * 3. Category filter pills and the responsive project cards grid update
 *    automatically (single project renders as a full-width flagship spotlight;
 *    2+ projects automatically arrange into a clean 2-column grid).
 */

window.PORTFOLIO_PROJECTS = [
  {
    id: 'rit-etf-arb-engine',
    title: 'Systematic News-Driven Market-Making & ETF Arbitrage Engine',
    category: 'Quantitative Trading',
    subtitle: 'Rotman Interactive Trader (PD3) • Python REST Execution Engine',
    date: 'MGFD60 (UTSC)',
    badge: '1st Place • MGFD60',
    badgeTone: 'buy',
    summary:
      'Production-refactored Python execution engine based on the 1st-place strategy from UTSC’s MGFD60 Financial Modeling & Trading Strategies competition. Ingests private valuation news incrementally, narrows settlement uncertainty via monotonic interval intersection, propagates constituent bounds into synthetic ETF = UB + GEM parity, and quotes commission-adjusted passive liquidity against uninformed ANON order flow.',
    metrics: [
      {
        label: 'Competition Result',
        value: '1st Place',
        sub: 'MGFD60 RIT PD3 Algo Case'
      },
      {
        label: 'Valuation Edge',
        value: 'ETF = UB + GEM',
        sub: '(300 - t) / 50 Interval Intersection'
      },
      {
        label: 'Test Coverage',
        value: '16 / 16 Tests',
        sub: 'Automated pytest Verification'
      }
    ],
    highlightsHeading: 'Architecture & Desk-Style Risk Controls',
    highlights: [
      {
        lead: 'Bayesian-Style Bound Narrowing:',
        text: 'Intersects time-decaying uniform error bands across all 10 private news releases and propagates UB/GEM bounds immediately into synthetic ETF pricing.'
      },
      {
        lead: 'Diff-Based Cancel/Replace:',
        text: 'Reconciles live quotes against GET /v1/orders?status=OPEN to preserve FIFO queue priority and eliminate order spamming.'
      },
      {
        lead: 'Inventory & Commission Discipline:',
        text: 'Tracks live /v1/securities positions with gross, net, and 5,000-share caps, defensive inventory skew, $0.02/share commission-offset quoting, and SIGINT cleanup.'
      }
    ],
    links: {
      repo: 'https://github.com/a-szto/rit-etf-arb-engine',
      repoLabel: 'View Repository (GitHub)',
      docs: 'https://github.com/a-szto/rit-etf-arb-engine#readme',
      docsLabel: 'Read Architecture & Math'
    },
    tags: [
      'Python',
      'RIT REST API',
      'Market Making',
      'ETF Arbitrage',
      'Inventory Risk',
      'pytest'
    ]
  }
];

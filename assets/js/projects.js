/**
 * Portfolio Quantitative, Data & Academic Projects
 * ---------------------------------------------------------------------------
 * Single source of truth for the "Quantitative, Data & Academic Projects" section.
 *
 * HOW TO ADD A NEW TECHNICAL, DATA, OR UNIVERSITY COURSE PROJECT:
 * 1. Drop local deliverables (PDF reports, Excel workbooks, decks) into
 *    projects/<project-slug>/ or link directly to a GitHub repository.
 * 2. Add a project object to PORTFOLIO_PROJECTS below with a consistent
 *    category (e.g., 'Quantitative Trading', 'Academic Finance',
 *    'Data Analytics', 'Python & SQL').
 * 3. Category filter pills and the responsive project cards grid update
 *    automatically (single filtered project spans full width; 2+ projects
 *    arrange into a balanced 2-column grid).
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
  },
  {
    id: 'mgfc50-starbucks-china',
    title: 'International Corporate Expansion Consulting: Starbucks Corp. (SBUX) in China',
    category: 'Academic Finance',
    subtitle: 'International Finance Consulting Report • FX Risk, CIRP Valuation & Hedging',
    date: 'MGFC50 (UTSC) • Fall 2024',
    badge: 'Expand in China • MGFC50',
    badgeTone: 'academic',
    summary:
      'Independent management consulting report prepared for UTSC’s MGFC50 (International Finance) evaluating Starbucks Corp.’s (NASDAQ: SBUX) international expansion strategy. Benchmarks 10-year profitability and market share via FactSet, IBISWorld, and Euromonitor, recommends further expansion in China over competing emerging markets, models 3-month USD/CNY Covered Interest Rate Parity (CIRP) under China’s ±2% managed float, and evaluates commodity and operational FX hedging.',
    metrics: [
      {
        label: 'Board Recommendation',
        value: 'Expand in China',
        sub: '$6.92B Market • 707M Middle Class'
      },
      {
        label: 'FX Parity (USD/CNY)',
        value: '7.1803 CIRP',
        sub: 'vs. 7.2007 3M Fwd • 7.2271 Spot'
      },
      {
        label: 'Hedging Framework',
        value: '$1.1B Contracts',
        sub: 'Coffee Futures + CNY Cost-Matching'
      }
    ],
    highlightsHeading: 'Analytical Scope & International Finance Rigor',
    highlights: [
      {
        lead: 'Industry & Competitive Benchmarking:',
        text: 'Synthesized 10-year FactSet profitability (Sep ’15–Sep ’24 ROC doubling), IBISWorld U.S. share (24.8% of $71.3B), and Euromonitor China vs. India foodservice sizing.'
      },
      {
        lead: 'USD/CNY CIRP & Rate Differential Modeling:',
        text: 'Derived the 3-month theoretical forward (7.1803) from USD 3M SOFR (4.47%) and CNY 3M SHIBOR (1.85%) under PBOC’s ±2% daily band to diagnose forward-pricing friction.'
      },
      {
        lead: 'Hedging & Geopolitical Risk Assessment:',
        text: 'Evaluated $1.1B fixed-price coffee bean contracts, CNY operational revenue-cost matching (1.5B CNY China Innovation Park), and U.S.–China tariff scenarios.'
      }
    ],
    links: {
      pdf: 'projects/mgfc50-starbucks-china/Starbucks_SBUX_China_Expansion_MGFC50.pdf',
      pdfLabel: 'Read Consulting Report (PDF)'
    },
    tags: [
      'International Finance',
      'FX & CIRP Modeling',
      'FactSet',
      'IBISWorld',
      'Euromonitor',
      'Hedging Strategy'
    ]
  }
];

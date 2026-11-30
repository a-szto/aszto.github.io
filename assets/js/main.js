/**
 * Portfolio Interactivity:
 *  1. Renders Coverage Universe summary table, Quick-Glance Preview Cards,
 *     exchange filter pills, and Table / Preview Cards view toggle from PORTFOLIO_REPORTS
 *  2. Renders scalable equity research cards with Bear / Base / Bull scenario switcher
 *     and proportional institutional Valuation Range Bar (mini football field)
 *  3. Powers click-to-zoom accessible <dialog> chart lightbox with interactive zoom
 *     controls, click-to-zoom toggle, PNG download, thumbnail filmstrip, keyboard & swipe nav
 */
(function () {
  'use strict';

  const reports = Array.isArray(window.PORTFOLIO_REPORTS) ? window.PORTFOLIO_REPORTS : [];
  const projects = Array.isArray(window.PORTFOLIO_PROJECTS) ? window.PORTFOLIO_PROJECTS : [];
  const coverageBody = document.getElementById('coverage-table-body');
  const coverageTableWrap = document.getElementById('coverage-table-wrap');
  const coverageCardsWrap = document.getElementById('coverage-cards-wrap');
  const coverageCardsGrid = document.getElementById('coverage-cards-grid');
  const filterGroup = document.getElementById('coverage-filters');
  const viewToggle = document.getElementById('coverage-view-toggle');
  const researchList = document.getElementById('research-list');
  const projectsFilters = document.getElementById('projects-filters');
  const projectsGrid = document.getElementById('projects-grid');

  // Inline SVG icons (clean, crisp 16x16 institutional strokes)
  const ICONS = {
    pdf: '<svg class="btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>',
    excel: '<svg class="btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>',
    zoom: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/><line x1="11" y1="8" x2="11" y2="14"/><line x1="8" y1="11" x2="14" y2="11"/></svg>',
    github: '<svg class="btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/></svg>',
    external: '<svg class="btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>'
  };

  let activeFilter = 'ALL';
  let activeProjectCategory = 'ALL';
  let activeView = 'table';
  let reportGalleries = {};
  let activeGallery = [];
  let activeGalleryIndex = 0;
  let lastTriggerEl = null;

  // Lightbox zoom state
  const ZOOM_MIN = 100;
  const ZOOM_MAX = 250;
  const ZOOM_STEP = 25;
  const ZOOM_CLICK_TARGET = 165;
  const ZOOM_CYCLE = [100, 150, 200];
  let zoomLevel = 100;
  let baseFitWidth = 0;

  function escapeHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function extractFirstSentence(text) {
    const clean = String(text || '').trim();
    if (!clean) return '';
    const match = clean.match(/^.+?[.!?](?=\s+[A-Z0-9"'\u201C]|$)/);
    return match ? match[0] : clean;
  }

  function parsePriceNumber(str) {
    if (typeof str === 'number' && Number.isFinite(str)) return str;
    const match = String(str || '').match(/[\d,]+(?:\.\d+)?/);
    if (!match) return NaN;
    const num = parseFloat(match[0].replace(/,/g, ''));
    return Number.isFinite(num) ? num : NaN;
  }

  function detectCurrency(report) {
    if (report.valuationRange && report.valuationRange.currency) {
      return String(report.valuationRange.currency).toUpperCase();
    }
    const base = report.scenarios && report.scenarios[report.defaultScenario || 'base'];
    const sample = `${(report.referencePrice && report.referencePrice.value) || ''} ${(base && base.targetDisplay) || ''}`;
    const trimmed = sample.trim();
    if (/^(?:C\$|CA\$|CAD\b)/i.test(trimmed)) return 'CAD';
    const cadIdx = trimmed.search(/\bCAD\b|C\$/i);
    const usdIdx = trimmed.search(/\bUSD\b/i);
    if (cadIdx !== -1 && (usdIdx === -1 || cadIdx < usdIdx)) return 'CAD';
    return 'USD';
  }

  function formatCurrency(val, currency) {
    if (!Number.isFinite(val)) return '—';
    const prefix = currency === 'CAD' ? 'C$' : '$';
    return `${prefix}${val.toFixed(2)}`;
  }

  function parseValuationRange(report) {
    const scenarios = report.scenarios || {};
    if (!scenarios.bear || !scenarios.base || !scenarios.bull) return null;

    const vr = report.valuationRange || {};
    const currency = detectCurrency(report);
    const bear = Number.isFinite(vr.bear) ? vr.bear : parsePriceNumber(scenarios.bear.targetDisplay);
    const base = Number.isFinite(vr.base) ? vr.base : parsePriceNumber(scenarios.base.targetDisplay);
    const bull = Number.isFinite(vr.bull) ? vr.bull : parsePriceNumber(scenarios.bull.targetDisplay);
    const ref = Number.isFinite(vr.ref)
      ? vr.ref
      : parsePriceNumber(report.referencePrice && report.referencePrice.value);

    if (!Number.isFinite(bear) || !Number.isFinite(base) || !Number.isFinite(bull)) {
      return null;
    }

    const vals = [bear, base, bull];
    if (Number.isFinite(ref)) vals.push(ref);

    const minVal = Math.min(...vals);
    const maxVal = Math.max(...vals);
    const span = Math.max(maxVal - minVal, 1);
    const pad = span * 0.12;
    const domainMin = Math.max(0, minVal - pad);
    const domainMax = maxVal + pad;
    const domainSpan = Math.max(domainMax - domainMin, 1);

    const toPct = (v) => Math.min(96, Math.max(4, ((v - domainMin) / domainSpan) * 100));

    const bearPct = toPct(bear);
    const basePct = toPct(base);
    const bullPct = toPct(bull);
    const refPct = Number.isFinite(ref) ? toPct(ref) : null;
    const fillLeft = Math.min(bearPct, bullPct);
    const fillWidth = Math.max(2, Math.abs(bullPct - bearPct));

    return {
      currency,
      bear,
      base,
      bull,
      ref: Number.isFinite(ref) ? ref : null,
      bearPct,
      basePct,
      bullPct,
      refPct,
      refTagPct: refPct !== null ? Math.min(86, Math.max(14, refPct)) : null,
      fillLeft,
      fillWidth
    };
  }

  function getFilteredReports() {
    if (activeFilter === 'ALL') return reports;
    return reports.filter((r) => Array.isArray(r.exchanges) && r.exchanges.includes(activeFilter));
  }

  function renderFilters() {
    if (!filterGroup) return;
    const exchanges = new Set();
    reports.forEach((r) => (r.exchanges || []).forEach((ex) => exchanges.add(ex)));

    const options = ['ALL', ...Array.from(exchanges)];
    filterGroup.innerHTML = options
      .map((opt) => {
        const label = opt === 'ALL' ? `All (${reports.length})` : opt;
        const activeClass = activeFilter === opt ? ' is-active' : '';
        return `<button type="button" class="filter-pill${activeClass}" data-filter="${escapeHtml(opt)}" aria-pressed="${activeFilter === opt}">${escapeHtml(label)}</button>`;
      })
      .join('');
  }

  function applyViewMode(view) {
    activeView = view === 'cards' ? 'cards' : 'table';

    if (viewToggle) {
      viewToggle.querySelectorAll('.view-toggle-btn').forEach((btn) => {
        const isActive = btn.dataset.view === activeView;
        btn.classList.toggle('is-active', isActive);
        btn.setAttribute('aria-pressed', String(isActive));
      });
    }

    if (coverageTableWrap) {
      const showTable = activeView === 'table';
      coverageTableWrap.hidden = !showTable;
      coverageTableWrap.classList.toggle('is-visible', showTable);
    }

    if (coverageCardsWrap) {
      const showCards = activeView === 'cards';
      coverageCardsWrap.hidden = !showCards;
      coverageCardsWrap.classList.toggle('is-visible', showCards);
    }
  }

  function renderCoverageTable(items) {
    if (!coverageBody) return;
    if (!items.length) {
      coverageBody.innerHTML = '<tr><td colspan="7" style="text-align:center;color:var(--text-light);padding:1.25rem;">No reports match this exchange filter.</td></tr>';
      return;
    }

    coverageBody.innerHTML = items
      .map((r) => {
        const base = r.scenarios[r.defaultScenario || 'base'];
        const upsideClass = base.upsideTone === 'negative' ? 'upside-neg' : 'upside-pos';
        return `
          <tr>
            <td>
              <a href="#report-${escapeHtml(r.id)}" class="coverage-link" data-jump-report="${escapeHtml(r.id)}">
                <strong>${escapeHtml(r.company)}</strong>
              </a>
            </td>
            <td><span class="ticker-badge">${escapeHtml(r.tickerDisplay)}</span></td>
            <td>${escapeHtml(r.shortSector || r.sector)}</td>
            <td><span class="rating-badge rating-badge--${escapeHtml(r.ratingTone || 'buy')}">${escapeHtml(r.rating)}</span></td>
            <td>${escapeHtml(base.targetDisplay)}</td>
            <td class="${upsideClass}">${escapeHtml(base.upside)}</td>
            <td>${escapeHtml(r.date)}</td>
          </tr>
        `;
      })
      .join('');
  }

  function renderPreviewCards(items) {
    if (!coverageCardsGrid) return;
    if (!items.length) {
      coverageCardsGrid.innerHTML = '<div class="preview-empty">No reports match this exchange filter.</div>';
      return;
    }

    coverageCardsGrid.innerHTML = items
      .map((r) => {
        const base = r.scenarios[r.defaultScenario || 'base'];
        const upsideToneClass = base.upsideTone === 'negative' ? 'preview-metric-value--neg' : 'preview-metric-value--pos';
        const hook = r.previewHook || extractFirstSentence((r.thesisParagraphs && r.thesisParagraphs[0]) || '');
        const pdfLink =
          r.links && r.links.pdf
            ? `<a href="${escapeHtml(r.links.pdf)}" target="_blank" rel="noopener noreferrer" class="preview-action" aria-label="Read ${escapeHtml(r.company)} PDF report">PDF</a>`
            : '';
        const modelLink =
          r.links && r.links.model
            ? `<a href="${escapeHtml(r.links.model)}" download class="preview-action" aria-label="Download ${escapeHtml(r.company)} Excel model">.xlsx</a>`
            : '';

        return `
          <article class="preview-card">
            <div class="preview-card-top">
              <span class="ticker-badge">${escapeHtml(r.tickerDisplay)}</span>
              <span class="rating-badge rating-badge--${escapeHtml(r.ratingTone || 'buy')}">${escapeHtml(r.rating)}</span>
            </div>
            <div class="preview-card-identity">
              <h4>${escapeHtml(r.company)}</h4>
              <div class="preview-card-sector">${escapeHtml(r.shortSector || r.sector)} &bull; ${escapeHtml(r.date)}</div>
            </div>
            <div class="preview-card-metrics">
              <div>
                <div class="preview-metric-label">Base Target</div>
                <div class="preview-metric-value">${escapeHtml(base.targetDisplay)}</div>
              </div>
              <div>
                <div class="preview-metric-label">Implied Upside</div>
                <div class="preview-metric-value ${upsideToneClass}">${escapeHtml(base.upside)}</div>
              </div>
            </div>
            ${hook ? `<p class="preview-card-hook">${escapeHtml(hook)}</p>` : ''}
            <div class="preview-card-actions">
              <a href="#report-${escapeHtml(r.id)}" class="preview-action preview-action--primary" data-jump-report="${escapeHtml(r.id)}">Jump to Full Analysis &darr;</a>
              <div class="preview-action-files">
                ${pdfLink}
                ${modelLink}
              </div>
            </div>
          </article>
        `;
      })
      .join('');
  }

  function buildValuationRangeHtml(r, activeKey) {
    const vr = parseValuationRange(r);
    if (!vr) return '';

    const activeScenario = r.scenarios[activeKey] || r.scenarios.base;
    const activePrice = vr[activeKey];
    const nodes = [
      { key: 'bear', pct: vr.bearPct, val: vr.bear, label: r.scenarios.bear.label, tone: r.scenarios.bear.pillTone || 'bear' },
      { key: 'base', pct: vr.basePct, val: vr.base, label: r.scenarios.base.label, tone: r.scenarios.base.pillTone || 'buy' },
      { key: 'bull', pct: vr.bullPct, val: vr.bull, label: r.scenarios.bull.label, tone: r.scenarios.bull.pillTone || 'bull' }
    ];

    const refChipHtml =
      vr.ref !== null
        ? `<span class="vrange-ref-chip">Ref: ${escapeHtml(formatCurrency(vr.ref, vr.currency))}</span>`
        : '';

    const refTrackHtml =
      vr.refPct !== null
        ? `
          <span class="vrange-ref-tag" style="left:${vr.refTagPct.toFixed(2)}%;">Ref ${escapeHtml(formatCurrency(vr.ref, vr.currency))}</span>
        `
        : '';

    const refMarkerHtml =
      vr.refPct !== null
        ? `<span class="vrange-ref-marker" style="left:${vr.refPct.toFixed(2)}%;" title="Reference Price: ${escapeHtml(formatCurrency(vr.ref, vr.currency))}" aria-hidden="true"></span>`
        : '';

    return `
      <div class="valuation-range" data-field="valuation-range" data-active-tone="${escapeHtml(activeScenario.pillTone || 'buy')}" aria-label="Valuation target range in ${escapeHtml(vr.currency)}">
        <div class="vrange-header">
          <span class="vrange-title">Valuation Range (${escapeHtml(vr.currency)})</span>
          <div class="vrange-meta">
            ${refChipHtml}
            <span class="vrange-active-chip" data-field="vrange-active">${escapeHtml(activeScenario.label)}: ${escapeHtml(formatCurrency(activePrice, vr.currency))}</span>
          </div>
        </div>
        <div class="vrange-canvas">
          ${refTrackHtml}
          <div class="vrange-track">
            <span class="vrange-fill" style="left:${vr.fillLeft.toFixed(2)}%;width:${vr.fillWidth.toFixed(2)}%;"></span>
            ${refMarkerHtml}
            ${nodes
              .map((n) => {
                const isActive = n.key === activeKey;
                return `<button type="button" class="vrange-node vrange-node--${escapeHtml(n.tone)}${isActive ? ' is-active' : ''}" style="left:${n.pct.toFixed(2)}%;" data-report-id="${escapeHtml(r.id)}" data-scenario="${escapeHtml(n.key)}" aria-pressed="${isActive}" aria-label="Select ${escapeHtml(n.label)} case target ${escapeHtml(formatCurrency(n.val, vr.currency))}" title="${escapeHtml(n.label)}: ${escapeHtml(formatCurrency(n.val, vr.currency))}"></button>`;
              })
              .join('')}
          </div>
        </div>
        <div class="vrange-legend">
          ${nodes
            .map((n) => {
              const isActive = n.key === activeKey;
              return `
                <button type="button" class="vrange-legend-btn${isActive ? ' is-active' : ''}" data-report-id="${escapeHtml(r.id)}" data-scenario="${escapeHtml(n.key)}" aria-pressed="${isActive}">
                  <span class="vrange-legend-label">${escapeHtml(n.label)}</span>
                  <span class="vrange-legend-price">${escapeHtml(formatCurrency(n.val, vr.currency))}</span>
                </button>
              `;
            })
            .join('')}
        </div>
      </div>
    `;
  }

  function buildReportCard(r) {
    const scenarioKey = r.defaultScenario || 'base';
    const sc = r.scenarios[scenarioKey];
    const scenarioKeys = Object.keys(r.scenarios || {});
    const upsideValueClass = sc.upsideTone === 'negative' ? 'kpi-value--negative' : 'kpi-value--positive';
    const valuationRangeHtml = buildValuationRangeHtml(r, scenarioKey);

    const scenarioBarHtml =
      scenarioKeys.length > 1
        ? `
          <div class="scenario-bar" role="region" aria-label="Valuation scenario selector for ${escapeHtml(r.company)}">
            <div class="scenario-bar-top">
              <div class="scenario-bar-left">
                <span class="scenario-label">Valuation Scenario</span>
                <div class="scenario-tabs" role="tablist" aria-label="${escapeHtml(r.ticker)} scenarios">
                  ${scenarioKeys
                    .map((key) => {
                      const item = r.scenarios[key];
                      const isActive = key === scenarioKey;
                      return `<button type="button" role="tab" class="scenario-btn${isActive ? ' is-active' : ''}" data-report-id="${escapeHtml(r.id)}" data-scenario="${escapeHtml(key)}" aria-selected="${isActive}">${escapeHtml(item.label)}</button>`;
                    })
                    .join('')}
                </div>
              </div>
              <div class="scenario-note" data-field="scenario-note">${escapeHtml(sc.note)}</div>
            </div>
            ${valuationRangeHtml}
          </div>
        `
        : '';

    const extraKpisHtml = (r.extraKpis || [])
      .map(
        (k) => `
          <div class="kpi-item">
            <div class="kpi-label">${escapeHtml(k.label)}</div>
            <div class="kpi-value">${escapeHtml(k.value)}</div>
            <div class="kpi-sub">${escapeHtml(k.sub)}</div>
          </div>
        `
      )
      .join('');

    reportGalleries[r.id] = [];
    const chartsHtml = (r.charts || [])
      .map((c, idx) => {
        reportGalleries[r.id].push({
          src: c.src,
          alt: c.alt,
          caption: c.caption,
          title: `${r.company} (${r.ticker})`,
          shortLabel: `Fig. ${idx + 1}`
        });
        return `
          <figure class="chart-box">
            <button type="button" class="chart-trigger" data-report-id="${escapeHtml(r.id)}" data-chart-index="${idx}" aria-label="Expand chart: ${escapeHtml(c.alt)}">
              <img src="${escapeHtml(c.src)}" alt="${escapeHtml(c.alt)}" width="${c.width || 2160}" height="${c.height || 1080}" loading="lazy" />
              <span class="chart-zoom-hint">${ICONS.zoom}<span>Expand</span></span>
            </button>
            <figcaption class="chart-caption">${escapeHtml(c.caption)}</figcaption>
          </figure>
        `;
      })
      .join('');

    return `
      <article class="research-card" id="report-${escapeHtml(r.id)}" data-report-id="${escapeHtml(r.id)}">
        <div class="research-top">
          <div class="research-title-block">
            <h3>${escapeHtml(r.company)} (${escapeHtml(r.tickerDisplay)})</h3>
            <div class="research-meta">${escapeHtml(r.reportType)} &nbsp;&bull;&nbsp; ${escapeHtml(r.sector)} &nbsp;&bull;&nbsp; ${escapeHtml(r.date)}</div>
          </div>
          <div class="rating-pill rating-pill--${escapeHtml(sc.pillTone)}" data-field="rating-pill">
            <span data-field="pill-label">${escapeHtml(sc.pillLabel)}</span>
            <span aria-hidden="true">&bull;</span>
            <span data-field="pill-target">Target: ${escapeHtml(sc.targetDisplay)}</span>
          </div>
        </div>

        ${scenarioBarHtml}

        <div class="kpi-strip">
          <div class="kpi-item">
            <div class="kpi-label">${escapeHtml(r.referencePrice.label)}</div>
            <div class="kpi-value">${escapeHtml(r.referencePrice.value)}</div>
            <div class="kpi-sub">${escapeHtml(r.referencePrice.sub)}</div>
          </div>
          <div class="kpi-item">
            <div class="kpi-label">Implied Upside</div>
            <div class="kpi-value ${upsideValueClass}" data-field="upside-value">${escapeHtml(sc.upside)}</div>
            <div class="kpi-sub" data-field="upside-sub">${escapeHtml(sc.upsideSub)}</div>
          </div>
          ${extraKpisHtml}
        </div>

        <div class="research-body">
          <div class="thesis-grid">
            <div class="thesis-block">
              <h4>Executive Investment Thesis</h4>
              ${(r.thesisParagraphs || []).map((p) => `<p>${escapeHtml(p)}</p>`).join('')}
            </div>
            <div class="thesis-block">
              <h4>${escapeHtml(r.rigorHeading || 'Model Architecture & Rigor')}</h4>
              <ul class="thesis-list">
                ${(r.rigorPoints || [])
                  .map((pt) => `<li><strong>${escapeHtml(pt.lead)}</strong> ${escapeHtml(pt.text)}</li>`)
                  .join('')}
              </ul>
            </div>
          </div>

          <div class="charts-grid">
            ${chartsHtml}
          </div>

          <div class="research-actions">
            <div class="btn-group">
              ${
                r.links && r.links.pdf
                  ? `<a href="${escapeHtml(r.links.pdf)}" target="_blank" rel="noopener noreferrer" class="btn btn-navy">${ICONS.pdf}<span>${escapeHtml(r.links.pdfLabel || 'Read Full Report (PDF)')}</span></a>`
                  : ''
              }
              ${
                r.links && r.links.model
                  ? `<a href="${escapeHtml(r.links.model)}" download class="btn btn-outline-navy">${ICONS.excel}<span>${escapeHtml(r.links.modelLabel || 'Download DCF Model (.xlsx)')}</span></a>`
                  : ''
              }
            </div>
            <div class="tool-tags">
              ${(r.tags || []).map((t) => `<span class="tag">${escapeHtml(t)}</span>`).join('')}
            </div>
          </div>
        </div>
      </article>
    `;
  }

  function renderAll() {
    const filtered = getFilteredReports();
    reportGalleries = {};
    renderFilters();
    renderCoverageTable(filtered);
    renderPreviewCards(filtered);
    applyViewMode(activeView);
    if (researchList) {
      researchList.innerHTML = filtered.map(buildReportCard).join('');
    }
  }

  function highlightReportCard(reportId) {
    if (!reportId) return;
    const card = document.querySelector(`.research-card[data-report-id="${reportId}"]`);
    if (!card) return;
    card.classList.add('is-highlighted');
    window.setTimeout(() => {
      card.classList.remove('is-highlighted');
    }, 1600);
  }

  function switchScenario(reportId, scenarioKey) {
    const report = reports.find((r) => r.id === reportId);
    if (!report || !report.scenarios || !report.scenarios[scenarioKey]) return;

    const card = document.querySelector(`.research-card[data-report-id="${reportId}"]`);
    if (!card) return;

    const sc = report.scenarios[scenarioKey];

    // Update tab states
    card.querySelectorAll('.scenario-btn').forEach((btn) => {
      const isSelected = btn.dataset.scenario === scenarioKey;
      btn.classList.toggle('is-active', isSelected);
      btn.setAttribute('aria-selected', String(isSelected));
    });

    // Update rating pill
    const pill = card.querySelector('[data-field="rating-pill"]');
    if (pill) {
      pill.className = `rating-pill rating-pill--${sc.pillTone}`;
      const labelEl = pill.querySelector('[data-field="pill-label"]');
      const targetEl = pill.querySelector('[data-field="pill-target"]');
      if (labelEl) labelEl.textContent = sc.pillLabel;
      if (targetEl) targetEl.textContent = `Target: ${sc.targetDisplay}`;
    }

    // Update implied upside KPI
    const upsideVal = card.querySelector('[data-field="upside-value"]');
    const upsideSub = card.querySelector('[data-field="upside-sub"]');
    if (upsideVal) {
      upsideVal.textContent = sc.upside;
      upsideVal.classList.remove('kpi-value--positive', 'kpi-value--negative');
      upsideVal.classList.add(sc.upsideTone === 'negative' ? 'kpi-value--negative' : 'kpi-value--positive');
    }
    if (upsideSub) upsideSub.textContent = sc.upsideSub;

    // Update scenario driver note
    const noteEl = card.querySelector('[data-field="scenario-note"]');
    if (noteEl) noteEl.textContent = sc.note;

    // Update Valuation Range Bar (mini football field)
    const rangeBox = card.querySelector('[data-field="valuation-range"]');
    if (rangeBox) {
      rangeBox.setAttribute('data-active-tone', sc.pillTone || 'buy');
      const vr = parseValuationRange(report);
      const activeReadout = rangeBox.querySelector('[data-field="vrange-active"]');
      if (activeReadout && vr && Number.isFinite(vr[scenarioKey])) {
        activeReadout.textContent = `${sc.label}: ${formatCurrency(vr[scenarioKey], vr.currency)}`;
      }
      rangeBox.querySelectorAll('.vrange-node, .vrange-legend-btn').forEach((el) => {
        const isSelected = el.dataset.scenario === scenarioKey;
        el.classList.toggle('is-active', isSelected);
        el.setAttribute('aria-pressed', String(isSelected));
      });
    }
  }

  // Lightbox controller (native <dialog>)
  const dialog = document.getElementById('chart-lightbox');
  const lbStage = document.getElementById('lightbox-stage');
  const lbImg = document.getElementById('lightbox-img');
  const lbTitle = document.getElementById('lightbox-title');
  const lbCaption = document.getElementById('lightbox-caption');
  const lbCounter = document.getElementById('lightbox-counter');
  const lbPrev = document.getElementById('lightbox-prev');
  const lbNext = document.getElementById('lightbox-next');
  const lbClose = document.getElementById('lightbox-close');
  const lbZoomOut = document.getElementById('lightbox-zoom-out');
  const lbZoomLevel = document.getElementById('lightbox-zoom-level');
  const lbZoomIn = document.getElementById('lightbox-zoom-in');
  const lbDownload = document.getElementById('lightbox-download');
  const lbThumbs = document.getElementById('lightbox-thumbs');

  function getFilename(src) {
    const clean = String(src || '').split('?')[0].split('#')[0];
    const parts = clean.split('/');
    return parts[parts.length - 1] || 'chart.png';
  }

  function updateZoomUi() {
    if (lbZoomLevel) lbZoomLevel.textContent = `${zoomLevel}%`;
    if (lbZoomOut) lbZoomOut.disabled = zoomLevel <= ZOOM_MIN;
    if (lbZoomIn) lbZoomIn.disabled = zoomLevel >= ZOOM_MAX;
  }

  function applyZoom(targetZoom) {
    const clamped = Math.min(ZOOM_MAX, Math.max(ZOOM_MIN, Math.round(targetZoom)));

    // Capture fitted display width while at 100% before zooming in
    if (zoomLevel === 100 && clamped > 100 && lbImg) {
      const rect = lbImg.getBoundingClientRect();
      baseFitWidth = rect.width > 40 ? rect.width : (lbImg.naturalWidth || 960);
    }

    zoomLevel = clamped;
    const isZoomed = zoomLevel > 100;

    if (lbStage) lbStage.classList.toggle('is-zoomed', isZoomed);
    if (lbImg) {
      lbImg.classList.toggle('is-zoomed', isZoomed);
      if (isZoomed) {
        const refWidth = baseFitWidth > 40 ? baseFitWidth : (lbStage ? Math.max(320, lbStage.clientWidth - 48) : 900);
        const scaledWidth = Math.round(refWidth * (zoomLevel / 100));
        lbImg.style.width = `${scaledWidth}px`;
        lbImg.style.height = 'auto';
      } else {
        lbImg.style.width = '';
        lbImg.style.height = '';
      }
    }

    if (lbStage) {
      if (isZoomed) {
        window.requestAnimationFrame(() => {
          const maxLeft = Math.max(0, lbStage.scrollWidth - lbStage.clientWidth);
          const maxTop = Math.max(0, lbStage.scrollHeight - lbStage.clientHeight);
          lbStage.scrollLeft = Math.round(maxLeft / 2);
          lbStage.scrollTop = Math.round(maxTop / 2);
        });
      } else {
        lbStage.scrollLeft = 0;
        lbStage.scrollTop = 0;
      }
    }

    updateZoomUi();
  }

  function cycleZoom() {
    const next = ZOOM_CYCLE.find((level) => level > zoomLevel);
    applyZoom(next || ZOOM_CYCLE[0]);
  }

  let renderedThumbsGalleryRef = null;

  function renderLightboxThumbs() {
    if (!lbThumbs) return;
    if (activeGallery.length <= 1) {
      lbThumbs.hidden = true;
      lbThumbs.innerHTML = '';
      renderedThumbsGalleryRef = null;
      return;
    }

    lbThumbs.hidden = false;
    if (renderedThumbsGalleryRef !== activeGallery) {
      lbThumbs.innerHTML = activeGallery
        .map((item, idx) => {
          const isActive = idx === activeGalleryIndex;
          return `
            <button type="button" role="tab" class="lightbox-thumb${isActive ? ' is-active' : ''}" data-thumb-index="${idx}" aria-selected="${isActive}" aria-label="View ${escapeHtml(item.shortLabel || `Figure ${idx + 1}`)}: ${escapeHtml(item.alt)}">
              <img src="${escapeHtml(item.src)}" alt="" loading="lazy" />
              <span class="lightbox-thumb-label">${escapeHtml(item.shortLabel || `Fig. ${idx + 1}`)}</span>
            </button>
          `;
        })
        .join('');
      renderedThumbsGalleryRef = activeGallery;
    } else {
      lbThumbs.querySelectorAll('.lightbox-thumb').forEach((btn, idx) => {
        const isActive = idx === activeGalleryIndex;
        btn.classList.toggle('is-active', isActive);
        btn.setAttribute('aria-selected', String(isActive));
      });
    }

    const activeThumb = lbThumbs.querySelector('.lightbox-thumb.is-active');
    if (activeThumb && typeof activeThumb.scrollIntoView === 'function') {
      activeThumb.scrollIntoView({ inline: 'nearest', block: 'nearest' });
    }
  }

  function updateLightboxView() {
    if (!activeGallery.length || !lbImg) return;
    const item = activeGallery[activeGalleryIndex];
    baseFitWidth = 0;
    applyZoom(100);

    lbImg.src = item.src;
    lbImg.alt = item.alt;
    if (lbTitle) lbTitle.textContent = item.title;
    if (lbCaption) lbCaption.textContent = item.caption;
    if (lbCounter) lbCounter.textContent = `${activeGalleryIndex + 1} / ${activeGallery.length}`;
    if (lbDownload) {
      lbDownload.href = item.src;
      lbDownload.setAttribute('download', getFilename(item.src));
    }

    const showNav = activeGallery.length > 1;
    if (lbPrev) lbPrev.hidden = !showNav;
    if (lbNext) lbNext.hidden = !showNav;

    renderLightboxThumbs();
  }

  function openLightbox(reportId, chartIndex, triggerEl) {
    const items = reportGalleries[reportId];
    if (!dialog || !Array.isArray(items) || !items.length) return;
    activeGallery = items;
    activeGalleryIndex = (chartIndex + activeGallery.length) % activeGallery.length;
    lastTriggerEl = triggerEl || document.activeElement;
    updateLightboxView();
    if (typeof dialog.showModal === 'function') {
      if (!dialog.open) dialog.showModal();
    } else {
      dialog.setAttribute('open', '');
    }
    if (lbClose) lbClose.focus();
  }

  function closeLightbox() {
    if (!dialog) return;
    applyZoom(100);
    if (typeof dialog.close === 'function' && dialog.open) {
      dialog.close();
    } else {
      dialog.removeAttribute('open');
    }
    if (lastTriggerEl && typeof lastTriggerEl.focus === 'function') {
      lastTriggerEl.focus();
    }
  }

  function stepLightbox(delta) {
    if (activeGallery.length <= 1) return;
    activeGalleryIndex = (activeGalleryIndex + delta + activeGallery.length) % activeGallery.length;
    updateLightboxView();
  }

  // Event delegation: Coverage Filters & View Toggle
  if (filterGroup) {
    filterGroup.addEventListener('click', (e) => {
      const btn = e.target.closest('.filter-pill');
      if (!btn) return;
      activeFilter = btn.dataset.filter || 'ALL';
      renderAll();
    });
  }

  if (viewToggle) {
    viewToggle.addEventListener('click', (e) => {
      const btn = e.target.closest('.view-toggle-btn');
      if (!btn || !btn.dataset.view) return;
      applyViewMode(btn.dataset.view);
    });
  }

  // Highlight destination card when jumping from Table or Preview Cards
  const coveragePanel = document.querySelector('.coverage-panel');
  if (coveragePanel) {
    coveragePanel.addEventListener('click', (e) => {
      const jumpLink = e.target.closest('[data-jump-report]');
      if (!jumpLink) return;
      highlightReportCard(jumpLink.dataset.jumpReport);
    });
  }

  // Event delegation: Scenario Switcher, Valuation Range Nodes & Chart Triggers
  if (researchList) {
    researchList.addEventListener('click', (e) => {
      const scenarioTrigger = e.target.closest('.scenario-btn, .vrange-node, .vrange-legend-btn');
      if (scenarioTrigger) {
        switchScenario(scenarioTrigger.dataset.reportId, scenarioTrigger.dataset.scenario);
        return;
      }

      const chartBtn = e.target.closest('.chart-trigger');
      if (chartBtn) {
        const idx = parseInt(chartBtn.dataset.chartIndex, 10);
        if (!Number.isNaN(idx) && chartBtn.dataset.reportId) {
          openLightbox(chartBtn.dataset.reportId, idx, chartBtn);
        }
      }
    });
  }

  // Lightbox controls
  if (lbClose) lbClose.addEventListener('click', closeLightbox);
  if (lbPrev) lbPrev.addEventListener('click', () => stepLightbox(-1));
  if (lbNext) lbNext.addEventListener('click', () => stepLightbox(1));
  if (lbZoomOut) lbZoomOut.addEventListener('click', () => applyZoom(zoomLevel - ZOOM_STEP));
  if (lbZoomIn) lbZoomIn.addEventListener('click', () => applyZoom(zoomLevel + ZOOM_STEP));
  if (lbZoomLevel) lbZoomLevel.addEventListener('click', cycleZoom);

  if (lbImg) {
    lbImg.addEventListener('click', () => {
      applyZoom(zoomLevel > 100 ? 100 : ZOOM_CLICK_TARGET);
    });
  }

  if (lbThumbs) {
    lbThumbs.addEventListener('click', (e) => {
      const thumb = e.target.closest('.lightbox-thumb');
      if (!thumb) return;
      const idx = parseInt(thumb.dataset.thumbIndex, 10);
      if (!Number.isNaN(idx) && idx !== activeGalleryIndex) {
        activeGalleryIndex = idx;
        updateLightboxView();
      }
    });
  }

  // Touch swipe navigation on mobile when at 100% zoom
  if (lbStage) {
    let touchStartX = 0;
    let touchStartY = 0;
    let touchActive = false;

    lbStage.addEventListener(
      'touchstart',
      (e) => {
        if (zoomLevel > 100 || activeGallery.length <= 1 || e.touches.length !== 1) {
          touchActive = false;
          return;
        }
        touchStartX = e.touches[0].clientX;
        touchStartY = e.touches[0].clientY;
        touchActive = true;
      },
      { passive: true }
    );

    lbStage.addEventListener(
      'touchend',
      (e) => {
        if (!touchActive || zoomLevel > 100 || !e.changedTouches.length) return;
        touchActive = false;
        const dx = e.changedTouches[0].clientX - touchStartX;
        const dy = e.changedTouches[0].clientY - touchStartY;
        if (Math.abs(dx) >= 48 && Math.abs(dx) > Math.abs(dy) * 1.25) {
          stepLightbox(dx < 0 ? 1 : -1);
        }
      },
      { passive: true }
    );
  }

  if (dialog) {
    // Clicking backdrop closes modal
    dialog.addEventListener('click', (e) => {
      if (e.target === dialog) closeLightbox();
    });

    document.addEventListener('keydown', (e) => {
      if (!dialog.open) return;
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        stepLightbox(-1);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        stepLightbox(1);
      } else if (e.key === '+' || e.key === '=') {
        e.preventDefault();
        applyZoom(zoomLevel + ZOOM_STEP);
      } else if (e.key === '-' || e.key === '_') {
        e.preventDefault();
        applyZoom(zoomLevel - ZOOM_STEP);
      } else if (e.key === '0') {
        e.preventDefault();
        applyZoom(100);
      }
    });

    dialog.addEventListener('close', () => {
      applyZoom(100);
      if (lastTriggerEl && typeof lastTriggerEl.focus === 'function') {
        lastTriggerEl.focus();
      }
    });
  }

  // Quantitative & Data Projects Renderer
  function getFilteredProjects() {
    if (activeProjectCategory === 'ALL') return projects;
    return projects.filter((p) => p.category === activeProjectCategory);
  }

  function renderProjectFilters() {
    if (!projectsFilters) return;
    const categories = [];
    projects.forEach((p) => {
      if (p.category && !categories.includes(p.category)) {
        categories.push(p.category);
      }
    });

    const options = ['ALL', ...categories];
    projectsFilters.innerHTML = options
      .map((opt) => {
        const label = opt === 'ALL' ? `All (${projects.length})` : opt;
        const activeClass = activeProjectCategory === opt ? ' is-active' : '';
        return `<button type="button" class="filter-pill${activeClass}" data-project-category="${escapeHtml(opt)}" aria-pressed="${activeProjectCategory === opt}">${escapeHtml(label)}</button>`;
      })
      .join('');
  }

  function buildProjectCard(p) {
    const metricsHtml =
      Array.isArray(p.metrics) && p.metrics.length
        ? `
          <div class="project-metrics">
            ${p.metrics
              .map(
                (m) => `
                  <div class="project-metric-item">
                    <div class="kpi-label">${escapeHtml(m.label)}</div>
                    <div class="project-metric-value">${escapeHtml(m.value)}</div>
                    ${m.sub ? `<div class="kpi-sub">${escapeHtml(m.sub)}</div>` : ''}
                  </div>
                `
              )
              .join('')}
          </div>
        `
        : '';

    const highlightsHtml =
      Array.isArray(p.highlights) && p.highlights.length
        ? `
          <div class="project-highlights">
            <h4>${escapeHtml(p.highlightsHeading || 'Key Highlights')}</h4>
            <ul class="thesis-list">
              ${p.highlights
                .map((h) => `<li><strong>${escapeHtml(h.lead)}</strong> ${escapeHtml(h.text)}</li>`)
                .join('')}
            </ul>
          </div>
        `
        : '';

    const hasRepo = Boolean(p.links && p.links.repo);

    const repoBtn = hasRepo
      ? `<a href="${escapeHtml(p.links.repo)}" target="_blank" rel="noopener noreferrer" class="btn btn-navy">${ICONS.github}<span>${escapeHtml(p.links.repoLabel || 'View Repository (GitHub)')}</span></a>`
      : '';

    const pdfBtn =
      p.links && p.links.pdf
        ? `<a href="${escapeHtml(p.links.pdf)}" target="_blank" rel="noopener noreferrer" class="btn ${hasRepo ? 'btn-outline-navy' : 'btn-navy'}">${ICONS.pdf}<span>${escapeHtml(p.links.pdfLabel || 'Read Report (PDF)')}</span></a>`
        : '';

    const modelBtn =
      p.links && p.links.model
        ? `<a href="${escapeHtml(p.links.model)}" download class="btn btn-outline-navy">${ICONS.excel}<span>${escapeHtml(p.links.modelLabel || 'Download Model (.xlsx)')}</span></a>`
        : '';

    const docsBtn =
      p.links && p.links.docs
        ? `<a href="${escapeHtml(p.links.docs)}" target="_blank" rel="noopener noreferrer" class="btn btn-outline-navy">${ICONS.external}<span>${escapeHtml(p.links.docsLabel || 'View Documentation')}</span></a>`
        : '';

    const demoBtn =
      p.links && p.links.demo
        ? `<a href="${escapeHtml(p.links.demo)}" target="_blank" rel="noopener noreferrer" class="btn btn-outline-navy">${ICONS.external}<span>${escapeHtml(p.links.demoLabel || 'Live Demo')}</span></a>`
        : '';

    const badgeHtml = p.badge
      ? `<div class="rating-pill rating-pill--${escapeHtml(p.badgeTone || 'buy')}">${escapeHtml(p.badge)}</div>`
      : '';

    const metaParts = [p.category, p.date].filter(Boolean).map(escapeHtml).join(' &nbsp;&bull;&nbsp; ');

    return `
      <article class="project-card" id="project-${escapeHtml(p.id)}" data-project-id="${escapeHtml(p.id)}">
        <div class="project-top">
          <div class="project-title-block">
            ${metaParts ? `<div class="project-category">${metaParts}</div>` : ''}
            <h3>${escapeHtml(p.title)}</h3>
            ${p.subtitle ? `<div class="project-subtitle">${escapeHtml(p.subtitle)}</div>` : ''}
          </div>
          ${badgeHtml}
        </div>
        ${metricsHtml}
        <div class="project-body">
          <div class="project-content-grid">
            <div class="project-summary">
              <h4>Project Overview</h4>
              <p>${escapeHtml(p.summary)}</p>
            </div>
            ${highlightsHtml}
          </div>
          <div class="project-actions">
            <div class="btn-group">
              ${repoBtn}
              ${pdfBtn}
              ${modelBtn}
              ${docsBtn}
              ${demoBtn}
            </div>
            <div class="tool-tags">
              ${(p.tags || []).map((t) => `<span class="tag">${escapeHtml(t)}</span>`).join('')}
            </div>
          </div>
        </div>
      </article>
    `;
  }

  function renderProjects() {
    if (!projectsGrid) return;
    renderProjectFilters();
    const filtered = getFilteredProjects();
    if (!filtered.length) {
      projectsGrid.innerHTML = '<div class="preview-empty">No projects match this category filter yet.</div>';
      return;
    }
    projectsGrid.innerHTML = filtered.map(buildProjectCard).join('');
  }

  if (projectsFilters) {
    projectsFilters.addEventListener('click', (e) => {
      const btn = e.target.closest('.filter-pill');
      if (!btn || !btn.dataset.projectCategory) return;
      activeProjectCategory = btn.dataset.projectCategory;
      renderProjects();
    });
  }

  // Initial synchronous render
  renderAll();
  renderProjects();
})();

/**
 * Portfolio Interactivity:
 *  1. Renders Coverage Universe summary table + exchange filters from PORTFOLIO_REPORTS
 *  2. Renders scalable equity research cards with Bull / Base / Bear scenario switcher
 *  3. Powers click-to-zoom accessible <dialog> chart lightbox with keyboard navigation
 */
(function () {
  'use strict';

  const reports = Array.isArray(window.PORTFOLIO_REPORTS) ? window.PORTFOLIO_REPORTS : [];
  const coverageBody = document.getElementById('coverage-table-body');
  const filterGroup = document.getElementById('coverage-filters');
  const researchList = document.getElementById('research-list');

  // Inline SVG icons (clean, crisp 16x16 institutional strokes)
  const ICONS = {
    pdf: '<svg class="btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>',
    excel: '<svg class="btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>',
    zoom: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/><line x1="11" y1="8" x2="11" y2="14"/><line x1="8" y1="11" x2="14" y2="11"/></svg>'
  };

  let activeFilter = 'ALL';
  let galleryItems = [];
  let activeGalleryIndex = 0;
  let lastTriggerEl = null;

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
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
              <a href="#report-${escapeHtml(r.id)}" class="coverage-link">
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

  function buildReportCard(r) {
    const scenarioKey = r.defaultScenario || 'base';
    const sc = r.scenarios[scenarioKey];
    const scenarioKeys = Object.keys(r.scenarios || {});
    const upsideValueClass = sc.upsideTone === 'negative' ? 'kpi-value--negative' : 'kpi-value--positive';

    const scenarioBarHtml =
      scenarioKeys.length > 1
        ? `
          <div class="scenario-bar" role="region" aria-label="Valuation scenario selector for ${escapeHtml(r.company)}">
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

    const chartsHtml = (r.charts || [])
      .map((c) => {
        const galleryIdx = galleryItems.length;
        galleryItems.push({
          src: c.src,
          alt: c.alt,
          caption: c.caption,
          title: `${r.company} (${r.ticker})`
        });
        return `
          <figure class="chart-box">
            <button type="button" class="chart-trigger" data-gallery-index="${galleryIdx}" aria-label="Expand chart: ${escapeHtml(c.alt)}">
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
    galleryItems = [];
    renderFilters();
    renderCoverageTable(filtered);
    if (researchList) {
      researchList.innerHTML = filtered.map(buildReportCard).join('');
    }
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
  }

  // Lightbox controller (native <dialog>)
  const dialog = document.getElementById('chart-lightbox');
  const lbImg = document.getElementById('lightbox-img');
  const lbTitle = document.getElementById('lightbox-title');
  const lbCaption = document.getElementById('lightbox-caption');
  const lbCounter = document.getElementById('lightbox-counter');
  const lbPrev = document.getElementById('lightbox-prev');
  const lbNext = document.getElementById('lightbox-next');
  const lbClose = document.getElementById('lightbox-close');

  function updateLightboxView() {
    if (!galleryItems.length || !lbImg) return;
    const item = galleryItems[activeGalleryIndex];
    lbImg.src = item.src;
    lbImg.alt = item.alt;
    if (lbTitle) lbTitle.textContent = item.title;
    if (lbCaption) lbCaption.textContent = item.caption;
    if (lbCounter) lbCounter.textContent = `${activeGalleryIndex + 1} / ${galleryItems.length}`;

    const showNav = galleryItems.length > 1;
    if (lbPrev) lbPrev.hidden = !showNav;
    if (lbNext) lbNext.hidden = !showNav;
  }

  function openLightbox(index, triggerEl) {
    if (!dialog || !galleryItems.length) return;
    activeGalleryIndex = (index + galleryItems.length) % galleryItems.length;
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
    if (galleryItems.length <= 1) return;
    activeGalleryIndex = (activeGalleryIndex + delta + galleryItems.length) % galleryItems.length;
    updateLightboxView();
  }

  // Event delegation
  if (filterGroup) {
    filterGroup.addEventListener('click', (e) => {
      const btn = e.target.closest('.filter-pill');
      if (!btn) return;
      activeFilter = btn.dataset.filter || 'ALL';
      renderAll();
    });
  }

  if (researchList) {
    researchList.addEventListener('click', (e) => {
      const scenarioBtn = e.target.closest('.scenario-btn');
      if (scenarioBtn) {
        switchScenario(scenarioBtn.dataset.reportId, scenarioBtn.dataset.scenario);
        return;
      }

      const chartBtn = e.target.closest('.chart-trigger');
      if (chartBtn) {
        const idx = parseInt(chartBtn.dataset.galleryIndex, 10);
        if (!Number.isNaN(idx)) openLightbox(idx, chartBtn);
      }
    });
  }

  if (lbClose) lbClose.addEventListener('click', closeLightbox);
  if (lbPrev) lbPrev.addEventListener('click', () => stepLightbox(-1));
  if (lbNext) lbNext.addEventListener('click', () => stepLightbox(1));

  if (dialog) {
    // Clicking backdrop closes modal
    dialog.addEventListener('click', (e) => {
      if (e.target === dialog) closeLightbox();
    });

    dialog.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        stepLightbox(-1);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        stepLightbox(1);
      }
    });

    dialog.addEventListener('close', () => {
      if (lastTriggerEl && typeof lastTriggerEl.focus === 'function') {
        lastTriggerEl.focus();
      }
    });
  }

  // Initial synchronous render
  renderAll();
})();

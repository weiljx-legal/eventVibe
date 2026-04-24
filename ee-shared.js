/* â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
   Event Engine â€” Shared Utilities
   ee-shared.js
â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â• */
(function () {
  'use strict';

  /* â”€â”€ Nav definition â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */
  /* -- Nav definition - grouped for LNDS side nav -------------------------------- */
  const NAV_GROUPS = [
    {
      id: 'data',
      label: 'Data',
      items: [
        { id: 'upload',   href: 'upload.html',   label: 'Upload',
          svg: `<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/>` },
        { id: 'analysis', href: 'analysis.html', label: 'Analysis',
          svg: `<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>` },
      ],
    },
    {
      id: 'visualisations',
      label: 'Visualisations',
      items: [
        { id: 'timeline', href: 'timeline.html', label: 'Timeline',
          svg: `<path d="M12 8v4l3 3m6-3a9 9 0 1 1-18 0 9 9 0 0 1 18 0z"/>` },
        { id: 'graph',    href: 'graph.html',    label: 'Relationship map',
          svg: `<circle cx="5" cy="12" r="2"/><circle cx="19" cy="5" r="2"/><circle cx="19" cy="19" r="2"/><path d="M7 12h10M7 11l10-5M7 13l10 5"/>` },
        { id: 'heatmap',  href: 'heatmap.html',  label: 'Signal heatmap',
          svg: `<rect x="3" y="3" width="4" height="4" rx=".5"/><rect x="10" y="3" width="4" height="4" rx=".5"/><rect x="17" y="3" width="4" height="4" rx=".5"/><rect x="3" y="10" width="4" height="4" rx=".5"/><rect x="10" y="10" width="4" height="4" rx=".5"/><rect x="17" y="10" width="4" height="4" rx=".5"/><rect x="3" y="17" width="4" height="4" rx=".5"/><rect x="10" y="17" width="4" height="4" rx=".5"/><rect x="17" y="17" width="4" height="4" rx=".5"/>` },
      ],
    },
    {
      id: 'analytical-lenses',
      label: 'Analytical lenses',
      items: [
        { id: 'signal-matrix',      href: 'signal-matrix.html',      label: 'Signal matrix',
          svg: `<line x1="3" y1="9" x2="21" y2="9"/><line x1="3" y1="15" x2="21" y2="15"/><line x1="9" y1="3" x2="9" y2="21"/><line x1="15" y1="3" x2="15" y2="21"/>` },
        { id: 'event-feed',         href: 'event-feed.html',         label: 'Event feed',
          svg: `<line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><line x1="3" y1="6" x2="3.01" y2="6"/><line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/>` },
        { id: 'entity-profile',     href: 'entity-profile.html',     label: 'Entity profile',
          svg: `<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>` },
        { id: 'polarity-scorecard', href: 'polarity-scorecard.html', label: 'Polarity scorecard',
          svg: `<line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/>` },
      ],
    },
  ];

  // Flat list retained for any code that still iterates by item
  const NAV = NAV_GROUPS.flatMap(g => g.items);

  /* â”€â”€ Colour palette â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */
  const PAL = ['#6366F1','#0EA5E9','#10B981','#F59E0B','#EF4444','#8B5CF6','#EC4899','#14B8A6','#F97316','#64748B','#A855F7'];

  /* â”€â”€ Helpers â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */
  function entityColor(name) {
    if (!name) return PAL[0];
    let h = 0;
    for (let i = 0; i < name.length; i++) h = (h * 31 + name.charCodeAt(i)) >>> 0;
    return PAL[h % PAL.length];
  }

  function initials(name) {
    if (!name) return '?';
    return name.split(/\s+/).slice(0,2).map(w => w[0]).join('').toUpperCase();
  }

  function fmtType(s) {
    return String(s || '').replace(/^urn:[^:]+:[\d-]+\s*/i, '').trim() || String(s || '');
  }

  function fmtDate(d) {
    if (!d) return 'â€”';
    try { return new Date(d).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }); }
    catch { return d; }
  }

  function he(s) {
    return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
  }

  function dirClass(dir) {
    if (!dir) return 'neu';
    const v = String(dir).toLowerCase();
    return v.includes('pos') ? 'pos' : v.includes('neg') ? 'neg' : 'neu';
  }

  function dirBadge(dir) {
    const d = dirClass(dir);
    return d === 'pos' ? 'badge-pos' : d === 'neg' ? 'badge-neg' : 'badge-neu';
  }

  function magBadge(mag) {
    if (!mag) return 'badge-low';
    const v = String(mag).toLowerCase();
    return v.includes('high') ? 'badge-high' : v.includes('low') ? 'badge-low' : 'badge-medium';
  }


  /* â”€â”€ Chip components (direction / magnitude / status) â”€â”€â”€â”€â”€â”€ */

  // Direction chip SVG icons
  const DIR_ICON = {
    pos: `<polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/>`,
    neg: `<polyline points="22 17 13.5 8.5 8.5 13.5 2 7"/><polyline points="16 17 22 17 22 11"/>`,
    neu: `<line x1="5" y1="12" x2="19" y2="12"/><polyline points="15 8 19 12 15 16"/>`,
  };

  // Magnitude bar icon â€” 3 vertical bars, filled vs hollow based on level
  function _magBars(level) {
    // level: 1=low, 2=medium, 3=high
    const on  = 'currentColor';
    const off = 'currentColor';
    const b1  = `<rect x="2"  y="16" width="4" height="6" rx="1" fill="${on}"  stroke="none"/>`;
    const b2m = `<rect x="10" y="9"  width="4" height="13" rx="1" fill="${level>=2?on:off}"  stroke="${level>=2?'none':off}" stroke-width="1.5" fill-opacity="${level>=2?1:.25}"/>`;
    const b3m = `<rect x="18" y="2"  width="4" height="20" rx="1" fill="${level>=3?on:off}"  stroke="${level>=3?'none':off}" stroke-width="1.5" fill-opacity="${level>=3?1:.25}"/>`;
    return b1 + b2m + b3m;
  }

  // Signal status icon â€” wifi / radio waves
  const STATUS_ICON = `<path d="M1.5 8.5a15 15 0 0 1 21 0" stroke-linecap="round"/><path d="M5 12.5a10 10 0 0 1 14 0" stroke-linecap="round"/><path d="M8.5 16.5a5 5 0 0 1 7 0" stroke-linecap="round"/><circle cx="12" cy="20" r="1.2" fill="currentColor" stroke="none"/>`;

  /**
   * Returns a full chip HTML string for impact_direction.
   * @param {string} dir  "Positive" | "Neutral" | "Negative"
   * @param {object} [opts]  { size: 'sm'|'md' }
   */
  function dirChip(dir, opts) {
    const d   = dirClass(dir);
    const sm  = opts === 'sm' || (opts && opts.size === 'sm');
    const cls = 'ee-chip chip-dir chip-dir-' + d + (sm ? ' chip-sm' : '');
    const svg = DIR_ICON[d] || DIR_ICON.neu;
    const lbl = dir ? he(dir) : 'Neutral';
    return `<span class="${cls}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">${svg}</svg>${lbl}</span>`;
  }

  /**
   * Returns a full chip HTML string for impact_magnitude.
   * @param {string} mag  "High" | "Medium" | "Low"
   * @param {object} [opts]  { size: 'sm'|'md' }
   */
  function magChip(mag, opts) {
    const v = String(mag || '').toLowerCase();
    const level = v.includes('high') ? 3 : v.includes('low') ? 1 : 2;
    const key   = v.includes('high') ? 'high' : v.includes('low') ? 'low' : 'medium';
    const sm    = opts === 'sm' || (opts && opts.size === 'sm');
    const cls   = 'ee-chip chip-mag chip-mag-' + key + (sm ? ' chip-sm' : '');
    const bars  = _magBars(level);
    const lbl   = mag ? he(mag) : 'Medium';
    return `<span class="${cls}"><svg viewBox="0 0 24 24" fill="none" stroke="none">${bars}</svg>${lbl}</span>`;
  }

  /**
   * Returns a full chip HTML string for signal_status.
   * @param {string} status
   * @param {object} [opts]  { size: 'sm'|'md' }
   */
  function statusChip(status, opts) {
    if (!status) return '';
    const sm  = opts === 'sm' || (opts && opts.size === 'sm');
    const cls = 'ee-chip chip-status' + (sm ? ' chip-sm' : '');
    return `<span class="${cls}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">${STATUS_ICON}</svg>${he(status)}</span>`;
  }

  /* â”€â”€ Event normalisation â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */
  /**
   * Normalizes an event from either schema (old or new) into a standard format.
   * Handles both flat events and article-nested events.
   * @param {object} e - Raw event object
   * @param {number} i - Event index
   * @returns {object} Normalized event
   */
  /* ── Entity canonical name map ──────────────────────────────────────────
     Built at upload time: subject_normalized key → longest subject string.
     Loaded once here so adapt() and any other consumer can use it.        */
  let _entityMap = null;
  function _getEntityMap() {
    if (_entityMap) return _entityMap;
    try {
      const raw = sessionStorage.getItem('ee_entity_map');
      _entityMap = raw ? JSON.parse(raw) : {};
    } catch { _entityMap = {}; }
    return _entityMap;
  }

  /**
   * Resolves a subject_normalized key to its canonical display name.
   * Falls back to the key itself if not found.
   */
  function getEntityName(normalizedKey) {
    if (!normalizedKey) return normalizedKey || '';
    return _getEntityMap()[normalizedKey] || normalizedKey;
  }

  function adapt(e, i) {
    // Extract event date (handles old format and new format with publication_date)
    const eventDate = (e.temporal || {}).date || e.date || e.publication_date || '';
    
    return {
      _raw:         e,
      id:           e.event_id || ('e' + i),
      // Resolve canonical display name via subject_normalized key.
      // Falls back to raw subject, then 'Unknown'.
      subject:      getEntityName((e.subject_normalized || '').trim()) || e.subject || 'Unknown',
      // desc kept for backward-compat with list/feed/matrix views
      desc:         e.short_description || e.description || '',
      short_desc:   e.short_description || '',
      full_desc:    e.description || '',
      date:         eventDate,
      dir:          e.impact_direction  || 'Neutral',
      mag:          e.impact_magnitude  || 'Medium',
      type:         fmtType(e.event_type || ''),
      cat:          (e.event_category || '').replace(/^urn:[^:]+:/,''),
      // New schema fields (event_category_name, event_type_name, publication_date)
      cat_name:     e.event_category_name || '',
      type_name:    e.event_type_name || '',
      pub_date:     e.publication_date || '',
      // signal_status is canonical; status kept for backward-compat
      signal_status: e.signal_status || e.status || '',
      status:        e.signal_status || e.status || '',
      // Article ID for traceability in new format
      article_id:   e._article_id || '',
      entities: (e.entities || []).map(en => ({
        name:    en.name        || '',
        role:    en.role        || 'Related',
        type:    en.entity_type || '',
        context: en.context     || '',
        pguid:   en.entity_pguid || '', // New field: entity PGUID for lookups
      })),
    };
  }

  function getEvents() {
    try {
      const raw = sessionStorage.getItem('ee_events');
      if (!raw) return null;
      return JSON.parse(raw).map(adapt);
    } catch { return null; }
  }

  /* â”€â”€ Nav injection â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */
  function buildNav(activePage) {
    const nav = document.getElementById('ee-nav');
    if (!nav) return;

    // Read persisted collapse state BEFORE touching the DOM — prevents layout flash
    const initCollapsed = sessionStorage.getItem('ee_nav_collapsed') === '1';
    if (initCollapsed) {
      nav.classList.add('collapsed');
    } else {
      nav.classList.remove('collapsed');
    }

    const chevronLeft = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"/></svg>`;
    const logoMark    = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>`;
    const toggleLabel = initCollapsed ? 'Expand navigation' : 'Collapse navigation';

    // Logo row — toggle is absolutely positioned inside .sb-logo (see CSS)
    let html = `<div class="sb-logo">
      <a class="sb-logo-mark" href="analysis.html" aria-label="Event Engine home">
        ${logoMark}
        <span class="sb-logo-text">Event Engine</span>
      </a>
      <button type="button" class="sb-toggle" id="sb-toggle-btn" aria-label="${toggleLabel}" aria-expanded="${!initCollapsed}">
        ${chevronLeft}
      </button>
    </div>`;

    // Nav body with grouped sections
    html += `<div class="sb-nav" role="navigation" aria-label="Main navigation">`;
    NAV_GROUPS.forEach((group, gi) => {
      if (gi > 0) html += `<div class="sb-div" role="separator"></div>`;
      html += `<div class="sb-group-hd" aria-hidden="true">${he(group.label)}</div>`;
      group.items.forEach(item => {
        const isActive = item.id === activePage;
        const cls  = isActive ? ' active' : '';
        const aria = isActive ? ' aria-current="page"' : '';
        html += `<a class="ni${cls}" href="${he(item.href)}"${aria}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${item.svg}</svg>
          <span class="ni-label">${he(item.label)}</span>
        </a>`;
      });
    });
    html += `</div>`;

    // Footer
    html += `<div class="sb-footer">
      <a class="ni" href="#" aria-label="Switch product">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></svg>
        <span class="ni-label">Switch product</span>
      </a>
    </div>`;

    // Apply collapsed state instantly (no animation) on page load.
    // 'no-transition' suppresses the CSS width transition so the nav
    // snaps to the correct width on first paint, not animates to it.
    const collapsed = sessionStorage.getItem('ee_nav_collapsed') === '1';
    nav.classList.toggle('collapsed', collapsed);
    nav.classList.add('no-transition');

    nav.innerHTML = html;

    // Re-enable transition after one frame — subsequent toggle clicks animate normally
    requestAnimationFrame(() => {
      requestAnimationFrame(() => nav.classList.remove('no-transition'));
    });

    // Wire toggle
    const toggleBtn = document.getElementById('sb-toggle-btn');
    if (toggleBtn) {
      toggleBtn.addEventListener('click', () => {
        const isNowCollapsed = nav.classList.toggle('collapsed');
        sessionStorage.setItem('ee_nav_collapsed', isNowCollapsed ? '1' : '0');
        toggleBtn.setAttribute('aria-label',    isNowCollapsed ? 'Expand navigation' : 'Collapse navigation');
        toggleBtn.setAttribute('aria-expanded', isNowCollapsed ? 'false' : 'true');
      });
    }
  }

  /* â”€â”€ Header file chip â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */
  function initHeader() {
    const fn  = sessionStorage.getItem('ee_filename');
    const cnt = sessionStorage.getItem('ee_events');
    const chip = document.querySelector('.file-chip');
    if (chip && fn) {
      chip.classList.add('visible');
      const nameEl = chip.querySelector('.fc-name');
      if (nameEl) nameEl.textContent = fn;
      const cntEl = chip.querySelector('.fc-count');
      if (cntEl && cnt) {
        try { cntEl.textContent = JSON.parse(cnt).length + ' events'; } catch {}
      }
    }
  }

  /* â”€â”€ Entity type icons (inline SVG paths) â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */
  const ENTITY_TYPE_ICONS = {
    company:      `<path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>`,
    organization: `<path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>`,
    person:       `<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>`,
    location:     `<path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>`,
    market:       `<polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>`,
    product:      `<path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/>`,
  };
  const ENTITY_TYPE_DEFAULT = `<circle cx="12" cy="12" r="9"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>`;

  function entityTypeIcon(type) {
    return ENTITY_TYPE_ICONS[(type||'').toLowerCase()] || ENTITY_TYPE_DEFAULT;
  }

  // Friendly label for entity type
  function entityTypeLabel(type) {
    const map = {
      company: 'Company', organization: 'Organisation',
      person: 'Person', location: 'Location',
      market: 'Market', product: 'Product',
    };
    return map[(type||'').toLowerCase()] || (type ? type.charAt(0).toUpperCase() + type.slice(1) : 'Entity');
  }

  /* â”€â”€ Parse event_id source citation â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */
  // Format: "Publisher:Article Title Here:evt-N"
  function parseEventId(id) {
    if (!id) return null;
    const parts = id.split(':');
    // Last segment is typically "evt-N" or similar ref token
    const ref       = parts[parts.length - 1];
    const publisher = parts[0];
    // Title is everything between first and last colon segments
    const title = parts.length > 2
      ? parts.slice(1, parts.length - 1).join(':').trim()
      : parts.length === 2 ? parts[1].trim() : '';
    return { publisher, title, ref };
  }

  /* â”€â”€ Universal Event Drawer â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */
  let _backdrop, _drawer, _lastFocused;

  function _focusableIn(el) {
    if (!el) return [];
    return Array.from(el.querySelectorAll('button,[href],input,select,textarea,[tabindex]:not([tabindex="-1"])'))
      .filter(node => !node.disabled && node.getAttribute('aria-hidden') !== 'true');
  }

  function _ensureDrawer() {
    if (_drawer) return;
    _backdrop = document.createElement('div');
    _backdrop.className = 'ee-backdrop';
    _backdrop.setAttribute('aria-hidden', 'true');
    _backdrop.addEventListener('click', closeDrawer);
    document.body.appendChild(_backdrop);

    _drawer = document.createElement('div');
    _drawer.className = 'ee-drawer';
    _drawer.setAttribute('role', 'dialog');
    _drawer.setAttribute('aria-modal', 'true');
    _drawer.setAttribute('aria-hidden', 'true');
    _drawer.setAttribute('aria-label', 'Event details');
    _drawer.tabIndex = -1;
    _drawer.innerHTML =
      `<div class="drawer-accent" id="dr-accent"></div>
       <div class="drawer-top"    id="dr-top"></div>
       <div class="drawer-scroll" id="dr-scroll"></div>`;
    document.body.appendChild(_drawer);

    document.addEventListener('keydown', e => {
      if (!_drawer || !_drawer.classList.contains('open')) return;
      if (e.key === 'Escape') {
        closeDrawer();
        return;
      }
      if (e.key === 'Tab') {
        const focusable = _focusableIn(_drawer);
        if (!focusable.length) {
          e.preventDefault();
          _drawer.focus();
          return;
        }
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    });
  }

  function openDrawer(ev) {
    _ensureDrawer();
    _lastFocused = document.activeElement;

    /* â”€â”€ Accent bar colour â”€â”€ */
    const dc = dirClass(ev.dir);
    document.getElementById('dr-accent').className = 'drawer-accent ' + dc;

    /* â”€â”€ Header: avatar + subject + date + close â”€â”€ */
    const col = entityColor(ev.subject);
    document.getElementById('dr-top').innerHTML =
      `<div style="display:flex;align-items:flex-start;gap:12px;flex:1;min-width:0">
        <div class="drawer-avatar" style="background:${col}">${initials(ev.subject)}</div>
        <div class="drawer-entity-info">
          <div class="drawer-subject">${he(ev.subject)}</div>
          <div class="drawer-date">${fmtDate(ev.date)}</div>
        </div>
       </div>
       <button type="button" class="drawer-close" id="dr-close" aria-label="Close event details" onclick="window.EE.closeDrawer()"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg></button>`;

    /* â”€â”€ Body â”€â”€ */
    let html = '';

    /* 1. Short description â€” bold headline signal */
    const shortDesc = ev.short_desc || ev.desc || '';
    if (shortDesc) {
      html += `<div class="drawer-short-desc">${he(shortDesc)}</div>`;
    }

    /* 2. Impact direction + magnitude chips */
    html += `<div class="drawer-pills">
      ${dirChip(ev.dir)}
      ${magChip(ev.mag)}
    </div>`;

    /* 3. Full description â€” narrative detail */
    const fullDesc = ev.full_desc || (ev._raw && ev._raw.description) || '';
    const showFull = fullDesc && fullDesc !== shortDesc;
    if (showFull) {
      html += `<div class="drawer-section">
        <div class="drawer-sec-title">Description</div>
        <div class="drawer-full-desc">${he(fullDesc)}</div>
      </div>`;
    }

    /* 4. Signal status */
    const sigStatus = ev.signal_status || (ev._raw && ev._raw.signal_status) || ev.status || '';
    if (sigStatus) {
      html += `<div class="drawer-section">
        <div class="drawer-sec-title">Signal Status</div>
        ${statusChip(sigStatus)}
      </div>`;
    }

    /* 5. Event ID â€” source citation */
    const rawId  = ev.id || (ev._raw && ev._raw.event_id) || '';
    const parsed = parseEventId(rawId);
    if (parsed && (parsed.publisher || parsed.title)) {
      html += `<div class="drawer-section">
        <div class="drawer-sec-title">Source</div>
        <div class="drawer-source">
          <div class="drawer-source-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
              <polyline points="14 2 14 8 20 8"/>
              <line x1="16" y1="13" x2="8" y2="13"/>
              <line x1="16" y1="17" x2="8" y2="17"/>
              <polyline points="10 9 9 9 8 9"/>
            </svg>
          </div>
          <div class="drawer-source-body">
            ${parsed.publisher ? `<div class="drawer-source-pub">${he(parsed.publisher)}</div>` : ''}
            ${parsed.title     ? `<div class="drawer-source-title">${he(parsed.title)}</div>` : ''}
            <div class="drawer-source-ref">${he(parsed.ref || rawId)}</div>
          </div>
        </div>
      </div>`;
    }

    /* 6. Metadata properties */
    const meta = (ev._raw && ev._raw.metadata && typeof ev._raw.metadata === 'object')
      ? ev._raw.metadata : null;
    const metaEntries = meta ? Object.entries(meta).filter(([, v]) => v !== null && v !== undefined && v !== '') : [];
    if (metaEntries.length) {
      html += `<div class="drawer-section">
        <div class="drawer-sec-title">Details</div>
        <div class="drawer-meta-kv">`;
      metaEntries.forEach(([k, v]) => {
        // Format key: snake_case â†’ Title Case
        const label = k.replace(/_/g, ' ').replace(/\b\w/g, c => c.toUpperCase());
        // Format value: numbers with units, booleans, etc.
        let val = String(v);
        if (typeof v === 'number' && !Number.isInteger(v)) val = v.toLocaleString();
        else if (typeof v === 'number') val = v.toLocaleString();
        html += `<div class="drawer-meta-row">
          <span class="drawer-meta-key">${he(label)}</span>
          <span class="drawer-meta-val">${he(val)}</span>
        </div>`;
      });
      html += `</div></div>`;
    }

    /* 7. Entities â€” type icon + name + role + context */
    if (ev.entities && ev.entities.length) {
      html += `<div class="drawer-section">
        <div class="drawer-sec-title">Entities Involved</div>
        <div class="drawer-entities">`;
      ev.entities.forEach(en => {
        const ec      = entityColor(en.name);
        const typeKey = (en.type || '').toLowerCase();
        const typeIcon = entityTypeIcon(typeKey);
        const typeLabel = entityTypeLabel(typeKey);
        const context = en.context || (ev._raw && (ev._raw.entities || []).find(r => r.name === en.name) || {}).context || '';
        html += `<div class="drawer-entity-card">
          <div class="drawer-ent-header">
            <div class="drawer-ent-type-icon" style="color:${ec};background:${ec}1A">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">${typeIcon}</svg>
            </div>
            <div class="drawer-ent-nameblock">
              <div class="drawer-ent-name">${he(en.name)}</div>
              <div class="drawer-ent-type-label">${he(typeLabel)}</div>
            </div>
            ${en.role ? `<div class="drawer-ent-role">${he(en.role)}</div>` : ''}
          </div>
          ${context ? `<div class="drawer-ent-context">"${he(context)}"</div>` : ''}
        </div>`;
      });
      html += `</div></div>`;
    }

    document.getElementById('dr-scroll').innerHTML = html;
    document.getElementById('dr-scroll').scrollTop = 0;

    _drawer.setAttribute('aria-hidden', 'false');
    _backdrop.classList.add('open');
    _drawer.classList.add('open');
    const closeButton = document.getElementById('dr-close');
    if (closeButton) closeButton.focus();
    else _drawer.focus();
  }

  function closeDrawer() {
    if (_drawer) {
      _drawer.classList.remove('open');
      _drawer.setAttribute('aria-hidden', 'true');
    }
    if (_backdrop) _backdrop.classList.remove('open');
    if (_lastFocused && typeof _lastFocused.focus === 'function') {
      _lastFocused.focus();
    }
  }

  /* â”€â”€ Public API â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */
  window.EE = {
    adapt, getEvents, getEntityName, buildNav, initHeader,
    openDrawer, closeDrawer,
    entityColor, initials, fmtType, fmtDate,
    dirClass, dirBadge, magBadge, he,
    dirChip, magChip, statusChip,
  };

  // Auto-init drawer on DOM ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', _ensureDrawer);
  } else {
    _ensureDrawer();
  }
})();


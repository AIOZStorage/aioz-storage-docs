/* ================================================================
   DOCUMENTATION SITE — search.js
   Search modal with keyboard navigation.
   ================================================================ */

class Search {
  constructor() {
    this.overlay = null;
    this.input = null;
    this.resultsEl = null;
    this.selectedIdx = -1;
    this.results = [];
    this.isOpen = false;
    this._build();
    this._bindKeys();
  }

  /* ── Build modal DOM ────────────────────────────────────────── */
  _build() {
    const overlay = document.createElement('div');
    overlay.className = 'search-overlay';
    overlay.id = 'searchOverlay';
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-label', 'Search documentation');

    const isMac = /(Mac|iPhone|iPod|iPad)/i.test(navigator.platform || '');
    const shortcutKey = isMac ? '⌘' : 'Ctrl';

    overlay.innerHTML = `
      <div class="search-modal">
        <div class="search-header">
          <span class="search-icon" aria-hidden="true">🔍</span>
          <input
            class="search-input"
            id="searchInput"
            type="text"
            placeholder="${CONFIG.features.searchPlaceholder}"
            autocomplete="off"
            spellcheck="false"
            aria-label="Search"
          >
          <span class="search-close-hint" id="searchClose">Esc</span>
        </div>
        <div class="search-results" id="searchResults"></div>
        <div class="search-footer">
          <span><kbd>↑</kbd> <kbd>↓</kbd> Navigate</span>
          <span><kbd>↵</kbd> Open &nbsp; <kbd>Esc</kbd> Close</span>
        </div>
      </div>
    `;

    document.body.appendChild(overlay);
    this.overlay = overlay;
    this.input = document.getElementById('searchInput');
    this.resultsEl = document.getElementById('searchResults');

    /* Close on overlay click */
    overlay.addEventListener('click', e => {
      if (e.target === overlay) this.close();
    });

    /* Close button */
    document.getElementById('searchClose').addEventListener('click', () => this.close());

    /* Input handler */
    this.input.addEventListener('input', () => this._onInput());

    /* Keyboard inside input */
    this.input.addEventListener('keydown', e => this._onKeydown(e));
  }

  /* ── Global keyboard shortcuts ──────────────────────────────── */
  _bindKeys() {
    if (!CONFIG.features.searchShortcut) return;
    document.addEventListener('keydown', e => {
      const isMod = e.metaKey || e.ctrlKey;
      if (isMod && e.key === 'k') {
        e.preventDefault();
        this.isOpen ? this.close() : this.open();
      }
      if (e.key === 'Escape' && this.isOpen) {
        this.close();
      }
    });
  }

  /* ── Open / Close ───────────────────────────────────────────── */
  open() {
    this.isOpen = true;
    this.overlay.classList.add('open');
    this.input.value = '';
    this.resultsEl.innerHTML = '';
    this.selectedIdx = -1;
    this.results = [];
    setTimeout(() => this.input.focus(), 50);
    document.body.style.overflow = 'hidden';
  }

  close() {
    this.isOpen = false;
    this.overlay.classList.remove('open');
    document.body.style.overflow = '';
  }

  /* ── Search logic ───────────────────────────────────────────── */
  _onInput() {
    const query = this.input.value.trim().toLowerCase();
    if (!query) {
      this.resultsEl.innerHTML = '';
      this.results = [];
      this.selectedIdx = -1;
      return;
    }

    const terms = query.split(/\s+/);

    /* Score each entry */
    const scored = CONFIG.searchIndex.map(entry => {
      let score = 0;
      const titleL = entry.title.toLowerCase();
      const contentL = entry.content.toLowerCase();
      const keywords = (entry.keywords || []).join(' ').toLowerCase();

      terms.forEach(t => {
        if (titleL.includes(t))   score += 10;
        if (keywords.includes(t)) score += 5;
        if (contentL.includes(t)) score += 2;
      });
      return { ...entry, score };
    }).filter(e => e.score > 0).sort((a, b) => b.score - a.score);

    this.results = scored;
    this.selectedIdx = scored.length > 0 ? 0 : -1;
    this._renderResults(query);
  }

  _renderResults(query) {
    if (this.results.length === 0) {
      this.resultsEl.innerHTML = `<div class="search-empty">No results for "${this._esc(query)}"</div>`;
      return;
    }

    /* Group by section */
    const groups = {};
    this.results.forEach(r => {
      const sec = r.section || 'Results';
      if (!groups[sec]) groups[sec] = [];
      groups[sec].push(r);
    });

    let html = '';
    let globalIdx = 0;
    Object.keys(groups).forEach(section => {
      html += `<div class="search-result-group">${this._esc(section)}</div>`;
      groups[section].forEach(r => {
        const sel = globalIdx === this.selectedIdx ? ' selected' : '';
        const highlighted = this._highlight(r.content, query);
        html += `<div class="search-result${sel}" data-idx="${globalIdx}" data-path="${r.path}">
          <div class="search-result-title">${this._esc(r.title)}</div>
          <div class="search-result-content">${highlighted}</div>
        </div>`;
        globalIdx++;
      });
    });

    this.resultsEl.innerHTML = html;

    /* Click handler */
    this.resultsEl.querySelectorAll('.search-result').forEach(el => {
      el.addEventListener('click', () => {
        const path = el.dataset.path;
        this.close();
        window.location.hash = '#/' + path;
      });
    });
  }

  /* ── Keyboard navigation inside results ─────────────────────── */
  _onKeydown(e) {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (this.selectedIdx < this.results.length - 1) {
        this.selectedIdx++;
        this._updateSelected();
      }
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (this.selectedIdx > 0) {
        this.selectedIdx--;
        this._updateSelected();
      }
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (this.selectedIdx >= 0 && this.results[this.selectedIdx]) {
        this.close();
        window.location.hash = '#/' + this.results[this.selectedIdx].path;
      }
    }
  }

  _updateSelected() {
    this.resultsEl.querySelectorAll('.search-result').forEach(el => {
      el.classList.toggle('selected', parseInt(el.dataset.idx) === this.selectedIdx);
    });
    const sel = this.resultsEl.querySelector('.search-result.selected');
    if (sel) sel.scrollIntoView({ block: 'nearest' });
  }

  /* ── Helpers ────────────────────────────────────────────────── */
  _esc(str) {
    const d = document.createElement('div');
    d.textContent = str;
    return d.innerHTML;
  }

  _highlight(text, query) {
    const escaped = this._esc(text);
    const terms = query.split(/\s+/).filter(Boolean);
    let result = escaped;
    terms.forEach(term => {
      const re = new RegExp(`(${term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'gi');
      result = result.replace(re, '<span class="search-highlight">$1</span>');
    });
    return result;
  }
}

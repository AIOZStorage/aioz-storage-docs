/* ================================================================
   DOCUMENTATION SITE — toc.js
   Table of Contents generator + scroll spy.
   ================================================================ */

class TableOfContents {
  constructor(tocContainer) {
    this.container = tocContainer;
    this.headings = [];
    this.links = [];
    this.observer = null;
    this.activeId = null;
  }

  /* ── Build TOC from rendered content ────────────────────────── */
  build(contentEl) {
    if (!this.container || !CONFIG.features.tableOfContents) return;

    const depth = CONFIG.features.tocDepth || 3;
    const selector = [];
    for (let i = 2; i <= depth; i++) selector.push(`h${i}.heading[id]`);

    this.headings = Array.from(contentEl.querySelectorAll(selector.join(',')));

    if (this.headings.length === 0) {
      this.container.innerHTML = '';
      return;
    }

    let html = `<div class="toc-title">${CONFIG.features.tocTitle}</div><ul class="toc-list">`;
    this.headings.forEach(h => {
      const level = parseInt(h.tagName[1]);
      const text = h.textContent.replace(/#$/, '').trim();
      const id = h.id;
      html += `<li class="toc-item"><a href="#${id}" class="toc-link" data-level="${level}" data-id="${id}">${this._esc(text)}</a></li>`;
    });
    html += '</ul>';

    this.container.innerHTML = html;
    this.links = Array.from(this.container.querySelectorAll('.toc-link'));

    /* Click handler — smooth scroll */
    this.links.forEach(link => {
      link.addEventListener('click', e => {
        e.preventDefault();
        const id = link.dataset.id;
        const target = document.getElementById(id);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
          /* Update hash without triggering route change */
          const currentHash = window.location.hash;
          const basePath = currentHash.split('#')[1] || '/';
          history.replaceState(null, '', `#${basePath}#${id}`);
        }
      });
    });

    this._initScrollSpy();
  }

  /* ── Scroll Spy via IntersectionObserver ─────────────────────── */
  _initScrollSpy() {
    if (this.observer) this.observer.disconnect();

    if (this.headings.length === 0) return;

    const headerOffset = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--header-height')) || 64;

    this.observer = new IntersectionObserver(
      entries => {
        /* Find the first heading that's intersecting from the top */
        const visible = entries
          .filter(e => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);

        if (visible.length > 0) {
          this._setActive(visible[0].target.id);
        }
      },
      {
        rootMargin: `-${headerOffset + 20}px 0px -60% 0px`,
        threshold: 0,
      }
    );

    this.headings.forEach(h => this.observer.observe(h));
  }

  _setActive(id) {
    if (this.activeId === id) return;
    this.activeId = id;
    this.links.forEach(link => {
      link.classList.toggle('active', link.dataset.id === id);
    });
  }

  /* ── Cleanup ────────────────────────────────────────────────── */
  destroy() {
    if (this.observer) this.observer.disconnect();
    if (this.container) this.container.innerHTML = '';
    this.headings = [];
    this.links = [];
    this.activeId = null;
  }

  _esc(str) {
    const d = document.createElement('div');
    d.textContent = str;
    return d.innerHTML;
  }
}

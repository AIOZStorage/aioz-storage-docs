/* ================================================================
   DOCUMENTATION SITE — router.js
   Hash-based client-side routing.
   URL format: index.html#/path  or  index.html#/path#anchor
   ================================================================ */

class Router {
  constructor() {
    this.currentPath = "";
    this.onNavigate = null; // callback(path, anchor, meta, html)
    this.onNotFound = null; // callback()
    this.cache = new Map(); // path → { meta, html, raw }
  }

  /* Call after setting onNavigate / onNotFound */
  start() {
    window.addEventListener("hashchange", () => this._handleRoute());
    this._handleRoute();
  }

  /* Parse current hash into { path, anchor } */
  _parseHash() {
    const raw = window.location.hash.slice(1) || "/";
    /* Split on the SECOND # (anchor within page) */
    const firstSlash = raw.indexOf("/");
    const rest = firstSlash >= 0 ? raw.slice(firstSlash) : raw;

    let path, anchor;
    const anchorIdx = rest.indexOf("#");
    if (anchorIdx > 0) {
      path = rest.slice(0, anchorIdx);
      anchor = rest.slice(anchorIdx + 1);
    } else {
      path = rest;
      anchor = null;
    }

    path = path.replace(/^\/+/, "").replace(/\/+$/, "") || "index";
    return { path, anchor };
  }

  async _handleRoute() {
    const { path, anchor } = this._parseHash();
    this.currentPath = path;
    await this._loadPage(path, anchor);
  }

  async _loadPage(path, anchor) {
    /* Check cache */
    if (this.cache.has(path)) {
      const cached = this.cache.get(path);
      if (this.onNavigate)
        this.onNavigate(path, anchor, cached.meta, cached.html);
      return;
    }

    const url = CONFIG.site.baseUrl + path + ".md";
    console.log("[Router] Loading:", url, "| path:", path);
    try {
      const res = await fetch(url);
      console.log("[Router] Fetch status:", res.status, res.ok);
      if (!res.ok) throw new Error("HTTP " + res.status);
      const raw = await res.text();
      console.log("[Router] Raw length:", raw.length);
      const { meta, html } = renderMarkdown(raw);
      console.log("[Router] Parsed OK, title:", meta.title);
      this.cache.set(path, { meta, html, raw });
      if (this.onNavigate) this.onNavigate(path, anchor, meta, html);
    } catch (e) {
      console.error("[Router] Error loading page:", e);
      if (this.onNotFound) this.onNotFound();
    }
  }

  /* Programmatic navigation */
  navigate(path) {
    const href = path.startsWith("/") ? path : "/" + path;
    window.location.hash = href;
  }

  /* Get flat ordered list of all sidebar pages for prev/next */
  getPageList() {
    const pages = [];
    CONFIG.sidebar.forEach((group) => {
      group.items.forEach((item) => {
        pages.push({ label: item.label, path: item.path, group: group.group });
      });
    });
    return pages;
  }

  /* Find prev/next relative to current path */
  getPrevNext(currentPath) {
    const pages = this.getPageList();
    const idx = pages.findIndex((p) => p.path === currentPath);
    return {
      prev: idx > 0 ? pages[idx - 1] : null,
      next: idx < pages.length - 1 ? pages[idx + 1] : null,
    };
  }
}

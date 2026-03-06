/* ================================================================
   DOCUMENTATION SITE — app.js
   Main application orchestrator.
   Builds header, sidebar, footer, handles theme, wires router.
   ================================================================ */

(function () {
  "use strict";

  let router, search, toc;

  /* ══════════════════════════════════════════════════════════════
     THEME
     ══════════════════════════════════════════════════════════════ */
  function initTheme() {
    const saved = localStorage.getItem("docs-theme");
    let mode;
    if (saved) {
      mode = saved;
    } else if (CONFIG.theme.defaultMode === "auto") {
      mode = window.matchMedia("(prefers-color-scheme: dark)").matches
        ? "dark"
        : "light";
    } else {
      mode = CONFIG.theme.defaultMode || "dark";
    }
    applyTheme(mode, false);
  }

  function applyTheme(mode, animate) {
    if (animate) {
      document.documentElement.classList.add("theme-transition");
      setTimeout(
        () => document.documentElement.classList.remove("theme-transition"),
        350,
      );
    }
    document.documentElement.setAttribute("data-theme", mode);
    localStorage.setItem("docs-theme", mode);
    updateThemeIcon();
    updateLogo();
  }

  function toggleTheme() {
    const cur = document.documentElement.getAttribute("data-theme");
    applyTheme(cur === "dark" ? "light" : "dark", true);
  }

  function updateThemeIcon() {
    const btn = document.getElementById("themeToggle");
    if (!btn) return;
    const isDark =
      document.documentElement.getAttribute("data-theme") === "dark";
    btn.textContent = isDark ? "☀" : "☾";
    btn.setAttribute(
      "aria-label",
      isDark ? "Switch to light mode" : "Switch to dark mode",
    );
  }

  function updateLogo() {
    const img = document.getElementById("headerLogoImg");
    if (!img) return;
    const isDark =
      document.documentElement.getAttribute("data-theme") === "dark";
    img.src = isDark ? CONFIG.site.logo.dark : CONFIG.site.logo.light;
  }

  /* ══════════════════════════════════════════════════════════════
     META / SEO
     ══════════════════════════════════════════════════════════════ */
  function applyMeta(pageMeta) {
    const title =
      pageMeta && pageMeta.title
        ? `${pageMeta.title} — ${CONFIG.site.title}`
        : CONFIG.site.title + " — " + CONFIG.site.description;
    document.title = title;

    const desc = (pageMeta && pageMeta.description) || CONFIG.site.description;
    setMeta("description", desc);
    setMeta("og:title", title, true);
    setMeta("og:description", desc, true);
  }

  function setMeta(key, val, prop) {
    const attr = prop ? "property" : "name";
    let tag = document.querySelector(`meta[${attr}="${key}"]`);
    if (!tag) {
      tag = document.createElement("meta");
      tag.setAttribute(attr, key);
      document.head.appendChild(tag);
    }
    tag.setAttribute("content", val);
  }

  /* ══════════════════════════════════════════════════════════════
     HEADER
     ══════════════════════════════════════════════════════════════ */
  function buildHeader() {
    const el = document.getElementById("siteHeader");
    if (!el) return;

    const navHtml = CONFIG.header.nav
      .map((n) => {
        const ext = n.external
          ? ` target="_blank" rel="noopener noreferrer"`
          : "";
        const icon = n.external ? ' <span class="ext-icon">↗</span>' : "";
        return `<a href="${n.href}" class="header__nav-link${n.active ? " active" : ""}"${ext}>${n.label}${icon}</a>`;
      })
      .join("");

    const extLinksHtml = CONFIG.header.links
      .map((l) => {
        const svgMap = {
          github: `<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>`,
          discord: `<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028 14.09 14.09 0 0 0 1.226-1.994.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.947 2.418-2.157 2.418z"/></svg>`,
        };
        const icon = svgMap[l.icon] || l.label;
        return `<a href="${l.href}" class="header__ext-link" target="_blank" rel="noopener noreferrer" aria-label="${l.label}" title="${l.label}">${icon}</a>`;
      })
      .join("");

    const versionBadge = CONFIG.header.showVersion
      ? `<span class="header__version">${CONFIG.site.version}</span>`
      : "";

    const themeToggle = CONFIG.theme.showToggle
      ? `<button class="theme-toggle" id="themeToggle" aria-label="Toggle theme">☀</button>`
      : "";

    const isMac = /(Mac|iPhone|iPod|iPad)/i.test(navigator.platform || "");
    const shortcutLabel = isMac ? "⌘K" : "Ctrl K";

    el.innerHTML = `
      <div class="header__inner">
        <div class="header__left">
          <button class="hamburger-btn" id="hamburgerBtn" aria-expanded="false" aria-label="Open navigation" aria-controls="sidebar">
            <div class="hamburger-icon"><span></span><span></span><span></span></div>
          </button>
          <a href="#/" class="header__logo" aria-label="${CONFIG.site.title} home">
            <img id="headerLogoImg" class="header__logo-img" src="${CONFIG.site.logo.dark}" alt="${CONFIG.site.title}" style="height:${CONFIG.site.logo.height}px">
            <span class="header__logo-text">${CONFIG.site.title}</span>
          </a>
          ${versionBadge}
        </div>
        <div class="header__center">
          ${
            CONFIG.features.search
              ? `
            <button class="header__search-trigger" id="searchTrigger" aria-label="Search documentation">
              <span class="header__search-icon" aria-hidden="true">🔍</span>
              <span class="header__search-text">${CONFIG.features.searchPlaceholder}</span>
              ${CONFIG.features.searchShortcut ? `<span class="header__search-shortcut">${shortcutLabel}</span>` : ""}
            </button>
          `
              : ""
          }
        </div>
        <div class="header__right">
          <nav class="header__nav" aria-label="Main navigation">${navHtml}</nav>
          <div class="header__ext-links">${extLinksHtml}</div>
          ${themeToggle}
        </div>
      </div>
    `;

    /* Event listeners */
    if (CONFIG.theme.showToggle) {
      document
        .getElementById("themeToggle")
        .addEventListener("click", toggleTheme);
    }
    updateThemeIcon();
    updateLogo();

    if (CONFIG.features.search) {
      document.getElementById("searchTrigger").addEventListener("click", () => {
        if (search) search.open();
      });
    }

    /* Hamburger */
    const hamburger = document.getElementById("hamburgerBtn");
    const sidebar = document.getElementById("sidebar");
    const overlay = document.getElementById("sidebarOverlay");

    hamburger.addEventListener("click", () => {
      const isOpen = sidebar.classList.toggle("open");
      overlay.classList.toggle("open", isOpen);
      hamburger.classList.toggle("open", isOpen);
      hamburger.setAttribute("aria-expanded", isOpen);
      document.body.style.overflow = isOpen ? "hidden" : "";
    });

    overlay.addEventListener("click", () => closeMobileSidebar());
  }

  function closeMobileSidebar() {
    const sidebar = document.getElementById("sidebar");
    const overlay = document.getElementById("sidebarOverlay");
    const hamburger = document.getElementById("hamburgerBtn");
    if (!sidebar) return;
    sidebar.classList.remove("open");
    overlay.classList.remove("open");
    hamburger.classList.remove("open");
    hamburger.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
  }

  /* ══════════════════════════════════════════════════════════════
     SIDEBAR
     ══════════════════════════════════════════════════════════════ */
  function buildSidebar() {
    const el = document.getElementById("sidebarNav");
    if (!el) return;

    const html = CONFIG.sidebar
      .map((group, gi) => {
        const collapsed = group.collapsed ? " collapsed" : "";
        const itemsHtml = group.items
          .map(
            (item) =>
              `<a href="#/${item.path}" class="sidebar-item" data-path="${item.path}">${esc(item.label)}</a>`,
          )
          .join("");

        return `
        <div class="sidebar-group${collapsed}" data-group="${gi}">
          <div class="sidebar-group__header" role="button" tabindex="0" aria-expanded="${!group.collapsed}">
            <span class="sidebar-group__title">${esc(group.group)}</span>
            <span class="sidebar-group__chevron" aria-hidden="true">▼</span>
          </div>
          <div class="sidebar-group__items" style="${group.collapsed ? "max-height:0" : "max-height:500px"}">${itemsHtml}</div>
        </div>
      `;
      })
      .join("");

    el.innerHTML = html;

    /* Toggle group collapse */
    el.querySelectorAll(".sidebar-group__header").forEach((header) => {
      const toggle = () => {
        const group = header.closest(".sidebar-group");
        const items = group.querySelector(".sidebar-group__items");
        const isCollapsed = group.classList.toggle("collapsed");
        header.setAttribute("aria-expanded", !isCollapsed);
        items.style.maxHeight = isCollapsed ? "0" : items.scrollHeight + "px";
      };
      header.addEventListener("click", toggle);
      header.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          toggle();
        }
      });
    });

    /* Click navigation — close mobile sidebar */
    el.querySelectorAll(".sidebar-item").forEach((item) => {
      item.addEventListener("click", () => closeMobileSidebar());
    });
  }

  function updateSidebarActive(path) {
    const el = document.getElementById("sidebarNav");
    if (!el) return;
    el.querySelectorAll(".sidebar-item").forEach((item) => {
      item.classList.toggle("active", item.dataset.path === path);
    });

    /* Expand parent group if collapsed */
    const activeItem = el.querySelector(`.sidebar-item[data-path="${path}"]`);
    if (activeItem) {
      const group = activeItem.closest(".sidebar-group");
      if (group && group.classList.contains("collapsed")) {
        group.classList.remove("collapsed");
        const items = group.querySelector(".sidebar-group__items");
        const header = group.querySelector(".sidebar-group__header");
        if (items) items.style.maxHeight = items.scrollHeight + "px";
        if (header) header.setAttribute("aria-expanded", "true");
      }
    }
  }

  /* ══════════════════════════════════════════════════════════════
     FOOTER
     ══════════════════════════════════════════════════════════════ */
  function buildFooter() {
    const el = document.getElementById("siteFooter");
    if (!el) return;
    const f = CONFIG.footer;

    const colsHtml = f.columns
      .map((col) => {
        const links = col.links
          .map((l) => {
            if (l.external || l.href) {
              const href = l.href || "#";
              return `<li><a href="${href}" target="_blank" rel="noopener noreferrer">${esc(l.label)}</a></li>`;
            }
            return `<li><a href="#/${l.path}">${esc(l.label)}</a></li>`;
          })
          .join("");
        return `<div><div class="footer-column-title">${esc(col.title)}</div><ul class="footer-column-links">${links}</ul></div>`;
      })
      .join("");

    const bottomLinks = f.bottomLinks
      .map(
        (l) =>
          `<a href="${l.href}" target="_blank" rel="noopener noreferrer">${esc(l.label)}</a>`,
      )
      .join("");

    el.innerHTML = `
      <div class="footer__inner">
        <div class="footer-columns">${colsHtml}</div>
        <div class="footer-bottom">
          <span class="footer-copyright">${esc(f.copyright)}</span>
          <div class="footer-bottom-links">${bottomLinks}</div>
        </div>
      </div>
    `;
  }

  /* ══════════════════════════════════════════════════════════════
     PAGE RENDERING
     ══════════════════════════════════════════════════════════════ */
  function renderPage(path, anchor, meta, html) {
    const contentEl = document.getElementById("contentArea");
    if (!contentEl) return;

    /* Page description */
    const descHtml = meta.description
      ? `<p class="page-description">${esc(meta.description)}</p>`
      : "";

    contentEl.innerHTML = `
      <div class="content" id="renderedContent">${html}</div>
      ${buildPrevNext(path)}
      ${buildFeedback()}
      ${buildEditLink(path)}
    `;

    /* Insert description after h1 */
    if (descHtml) {
      const h1 = contentEl.querySelector("h1");
      if (h1) h1.insertAdjacentHTML("afterend", descHtml);
    }

    applyMeta(meta);
    updateSidebarActive(path);

    /* Build TOC */
    const tocEl = document.getElementById("tocArea");
    if (toc) toc.destroy();
    toc = new TableOfContents(tocEl);
    toc.build(contentEl.querySelector(".content"));

    /* Scroll to anchor or top */
    if (anchor) {
      requestAnimationFrame(() => {
        const target = document.getElementById(anchor);
        if (target)
          target.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    } else {
      window.scrollTo(0, 0);
    }

    /* Re-highlight with Prism if available */
    if (typeof Prism !== "undefined") {
      contentEl
        .querySelectorAll('pre code[class*="language-"]')
        .forEach((block) => {
          Prism.highlightElement(block);
        });
    }

    /* Feedback handlers */
    initFeedbackHandlers();
  }

  function renderNotFound() {
    const contentEl = document.getElementById("contentArea");
    if (!contentEl) return;
    const nf = CONFIG.notFound;
    contentEl.innerHTML = `
      <div class="not-found">
        <div class="not-found__code" aria-hidden="true">404</div>
        <h1 class="not-found__title">${esc(nf.title)}</h1>
        <p class="not-found__desc">${esc(nf.description)}</p>
        <a href="#/${nf.homePath}" class="not-found__link">${esc(nf.homeLabel)}</a>
      </div>
    `;
    applyMeta({ title: "404 — Not Found" });

    /* Clear TOC */
    if (toc) toc.destroy();
  }

  /* ══════════════════════════════════════════════════════════════
     PREV / NEXT
     ══════════════════════════════════════════════════════════════ */
  function buildPrevNext(path) {
    if (!CONFIG.features.prevNext || !router) return "";
    const { prev, next } = router.getPrevNext(path);
    if (!prev && !next) return "";

    const prevHtml = prev
      ? `<a href="#/${prev.path}" class="prev-next-link prev"><span class="prev-next-label">← Previous</span><span class="prev-next-title">${esc(prev.label)}</span></a>`
      : "<div></div>";
    const nextHtml = next
      ? `<a href="#/${next.path}" class="prev-next-link next"><span class="prev-next-label">Next →</span><span class="prev-next-title">${esc(next.label)}</span></a>`
      : "<div></div>";

    return `<nav class="prev-next" aria-label="Page navigation">${prevHtml}${nextHtml}</nav>`;
  }

  /* ══════════════════════════════════════════════════════════════
     FEEDBACK
     ══════════════════════════════════════════════════════════════ */
  function buildFeedback() {
    if (!CONFIG.features.feedback) return "";
    return `
      <div class="feedback" id="feedbackSection">
        <div class="feedback-text">${esc(CONFIG.features.feedbackText)}</div>
        <div class="feedback-buttons">
          <button class="feedback-btn" data-vote="yes" aria-label="Yes, this page was helpful">👍 Yes</button>
          <button class="feedback-btn" data-vote="no" aria-label="No, this page was not helpful">👎 No</button>
        </div>
        <div class="feedback-thanks" id="feedbackThanks">Thanks for your feedback!</div>
      </div>
    `;
  }

  function initFeedbackHandlers() {
    const section = document.getElementById("feedbackSection");
    if (!section) return;
    section.querySelectorAll(".feedback-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        section
          .querySelectorAll(".feedback-btn")
          .forEach((b) => b.classList.remove("selected"));
        btn.classList.add("selected");
        const thanks = document.getElementById("feedbackThanks");
        if (thanks) thanks.style.display = "block";
      });
    });
  }

  /* ══════════════════════════════════════════════════════════════
     EDIT LINK
     ══════════════════════════════════════════════════════════════ */
  function buildEditLink(path) {
    if (!CONFIG.features.editLink.enabled) return "";
    const url = CONFIG.features.editLink.baseUrl + path + ".md";
    return `<div class="edit-link"><a href="${url}" target="_blank" rel="noopener noreferrer">${esc(CONFIG.features.editLink.text)} →</a></div>`;
  }

  /* ══════════════════════════════════════════════════════════════
     SCROLL TO TOP
     ══════════════════════════════════════════════════════════════ */
  function initScrollToTop() {
    if (!CONFIG.features.scrollToTop) return;
    const btn = document.getElementById("scrollTopBtn");
    if (!btn) return;
    window.addEventListener(
      "scroll",
      () => {
        btn.classList.toggle("visible", window.scrollY > 400);
      },
      { passive: true },
    );
    btn.addEventListener("click", () =>
      window.scrollTo({ top: 0, behavior: "smooth" }),
    );
  }

  /* ══════════════════════════════════════════════════════════════
     HELPERS
     ══════════════════════════════════════════════════════════════ */
  function esc(str) {
    const d = document.createElement("div");
    d.textContent = str;
    return d.innerHTML;
  }

  /* ══════════════════════════════════════════════════════════════
     BOOT
     ══════════════════════════════════════════════════════════════ */
  document.addEventListener("DOMContentLoaded", () => {
    /* Theme */
    initTheme();

    /* Configure markdown */
    configureMarked();

    /* Build chrome */
    buildHeader();
    buildSidebar();
    buildFooter();

    /* Search */
    if (CONFIG.features.search) {
      search = new Search();
    }

    /* Router */
    router = new Router();
    router.onNavigate = renderPage;
    router.onNotFound = renderNotFound;
    router.start();

    /* Scroll to top */
    initScrollToTop();
  });
})();

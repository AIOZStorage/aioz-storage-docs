/* ================================================================
   DOCUMENTATION SITE — markdown.js
   Front matter parser, marked.js configuration, callout processor.
   ================================================================ */

/* ── Front Matter Parser ──────────────────────────────────────── */
function parseFrontMatter(content) {
  const re = /^---\s*\n([\s\S]*?)\n---\s*\n([\s\S]*)$/;
  const match = content.match(re);
  if (!match) return { meta: {}, content: content };

  const meta = {};
  match[1].split("\n").forEach((line) => {
    const idx = line.indexOf(":");
    if (idx < 1) return;
    const key = line.slice(0, idx).trim();
    let val = line.slice(idx + 1).trim();
    if (
      (val.startsWith('"') && val.endsWith('"')) ||
      (val.startsWith("'") && val.endsWith("'"))
    ) {
      val = val.slice(1, -1);
    } else if (val === "true") val = true;
    else if (val === "false") val = false;
    else if (!isNaN(val) && val !== "") val = Number(val);
    meta[key] = val;
  });

  return { meta, content: match[2] };
}

/* ── Slugify ──────────────────────────────────────────────────── */
function slugify(text) {
  return text
    .toLowerCase()
    .replace(/<[^>]*>/g, "")
    .replace(/[^\w\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .trim();
}

/* ── Configure marked.js (v9 classic renderer API) ────────────── */
function configureMarked() {
  if (typeof marked === "undefined") {
    console.warn("marked.js not loaded");
    return;
  }

  const renderer = new marked.Renderer();

  /* Headings with anchor IDs */
  renderer.heading = function (text, level) {
    const slug = slugify(text);
    const anchor =
      level >= 2 && level <= 4
        ? '<a href="#' +
          slug +
          '" class="heading-anchor" aria-hidden="true"><span class="anchor-icon">#</span></a>'
        : "";
    return (
      "<h" +
      level +
      ' id="' +
      slug +
      '" class="heading">' +
      text +
      anchor +
      "</h" +
      level +
      ">\n"
    );
  };

  /* Code blocks with language label + copy button */
  renderer.code = function (code, lang) {
    var language = (lang || "text").split(":")[0].split("{")[0].trim();
    var highlighted = escapeHtml(code);

    if (typeof Prism !== "undefined" && Prism.languages[language]) {
      try {
        highlighted = Prism.highlight(
          code,
          Prism.languages[language],
          language,
        );
      } catch (_) {
        /* fallback */
      }
    }

    var copyBtn = CONFIG.features.copyCodeButton
      ? '<button class="copy-button" onclick="copyCode(this)" aria-label="Copy code"><span class="copy-label">Copy</span><span class="copied-label" style="display:none">Copied!</span></button>'
      : "";

    return (
      '<div class="code-block" data-language="' +
      language +
      '">' +
      '<div class="code-header">' +
      '<span class="code-language">' +
      language +
      "</span>" +
      copyBtn +
      "</div>" +
      '<pre class="code-content"><code class="language-' +
      language +
      '">' +
      highlighted +
      "</code></pre>" +
      "</div>\n"
    );
  };

  /* Links — internal vs external */
  renderer.link = function (href, title, text) {
    var titleAttr = title ? ' title="' + title + '"' : "";
    var isExternal = /^https?:\/\/|^\/\//.test(href);
    var isAnchor = href.startsWith("#");

    if (isExternal) {
      var icon = CONFIG.features.externalLinkIcon
        ? ' <span class="external-icon">↗</span>'
        : "";
      return (
        '<a href="' +
        href +
        '" target="_blank" rel="noopener noreferrer" class="external-link"' +
        titleAttr +
        ">" +
        text +
        icon +
        "</a>"
      );
    }
    if (isAnchor) {
      return (
        '<a href="' +
        href +
        '" class="anchor-link"' +
        titleAttr +
        ">" +
        text +
        "</a>"
      );
    }
    /* Internal doc link */
    var clean = href.replace(/\.md$/, "").replace(/^\//, "");
    return (
      '<a href="#/' +
      clean +
      '" class="internal-link"' +
      titleAttr +
      ">" +
      text +
      "</a>"
    );
  };

  /* Tables with responsive wrapper */
  renderer.table = function (header, body) {
    return (
      '<div class="table-wrapper"><table class="markdown-table"><thead>' +
      header +
      "</thead><tbody>" +
      body +
      "</tbody></table></div>\n"
    );
  };

  /* Task list items */
  renderer.listitem = function (text) {
    if (text.startsWith("<input")) {
      return '<li class="task-list-item">' + text + "</li>\n";
    }
    return "<li>" + text + "</li>\n";
  };

  /* Images with lazy loading */
  renderer.image = function (href, title, text) {
    var titleAttr = title ? ' title="' + title + '"' : "";
    return (
      '<img src="' +
      href +
      '" alt="' +
      text +
      '" loading="lazy"' +
      titleAttr +
      ">"
    );
  };

  marked.setOptions({
    renderer: renderer,
    gfm: true,
    breaks: false,
    pedantic: false,
    smartLists: true,
    smartypants: false,
  });
}

/* ── Escape HTML ──────────────────────────────────────────────── */
function escapeHtml(str) {
  const map = {
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  };
  return str.replace(/[&<>"']/g, (m) => map[m]);
}

/* ── Callout Post-Processor ───────────────────────────────────── */
function processCallouts(html) {
  const re =
    /<blockquote>\s*<p>\[!(NOTE|TIP|WARNING|DANGER|INFO)\]\s*<br\s*\/?>\s*([\s\S]*?)<\/p>\s*<\/blockquote>/gi;
  const re2 =
    /<blockquote>\s*<p>\[!(NOTE|TIP|WARNING|DANGER|INFO)\]\s*\n?([\s\S]*?)<\/p>\s*<\/blockquote>/gi;

  const icons = {
    note: "ℹ️",
    tip: "💡",
    warning: "⚠️",
    danger: "🚨",
    info: "ℹ️",
  };
  const titles = {
    note: "Note",
    tip: "Tip",
    warning: "Warning",
    danger: "Danger",
    info: "Info",
  };

  function replacer(match, type, content) {
    const t = type.toLowerCase();
    return `<div class="callout callout-${t}">
      <div class="callout-title"><span class="callout-icon">${icons[t]}</span><span class="callout-title-text">${titles[t]}</span></div>
      <div class="callout-content"><p>${content.trim()}</p></div>
    </div>`;
  }

  html = html.replace(re, replacer);
  html = html.replace(re2, replacer);
  return html;
}

/* ── Parse & Render Markdown ──────────────────────────────────── */
function renderMarkdown(raw) {
  const { meta, content } = parseFrontMatter(raw);
  let html = marked.parse(content);
  html = processCallouts(html);
  return { meta, html };
}

/* ── Copy Code Helper ─────────────────────────────────────────── */
function copyCode(btn) {
  const block = btn.closest(".code-block");
  const code = block.querySelector("code").textContent;
  navigator.clipboard
    .writeText(code)
    .then(() => {
      const label = btn.querySelector(".copy-label");
      const copied = btn.querySelector(".copied-label");
      if (label) label.style.display = "none";
      if (copied) copied.style.display = "";
      btn.classList.add("copied");
      setTimeout(() => {
        if (label) label.style.display = "";
        if (copied) copied.style.display = "none";
        btn.classList.remove("copied");
      }, 2000);
    })
    .catch(() => {});
}

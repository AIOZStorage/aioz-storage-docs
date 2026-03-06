# Documentation Site Template

A modern, fast documentation site template using Markdown content. Pure static — no build step, no frameworks.

---

## Features

- **Markdown Content** — Write docs in `.md` files with YAML front matter
- **Dark/Light Theme** — Dark by default, toggle with persistence
- **Full-text Search** — Client-side search with ⌘K / Ctrl+K shortcut
- **Responsive** — 3-column desktop, 2-column tablet, 1-column mobile
- **No Build Step** — Upload and it works on any static host
- **Syntax Highlighting** — Prism.js with 15+ languages
- **Auto TOC** — Table of contents generated from headings with scroll spy
- **Hash Routing** — Client-side navigation, no server config needed
- **Accessible** — Semantic HTML, keyboard nav, ARIA, skip links

---

## Quick Start

```
1. Clone / Download  →  Save this folder to your computer
2. Customize         →  Edit CONFIG values (see below)
3. Upload            →  Upload all files to your AIOZ Storage bucket
4. Enable Hosting    →  Create a Static Website in AIOZ Storage
5. Done!             →  Visit https://<your-bucket>.aiozstorage.network
```

---

## Deploy to AIOZ Storage Static Website Hosting

### Step 1: Customize Your Content

Open **`assets/js/config.js`** and update the dynamic values to match your project:

```javascript
// ── Site metadata ──
site: {
  title: "Your Docs Title",             // ← your site name
  description: "Your project docs",      // ← your site description
  version: "v1.0",                       // ← your version badge
  baseUrl: "./docs/",                    // ← keep as-is unless you restructure
  logo: {
    light: "./assets/images/logo.svg",   // ← replace with your logo
    dark:  "./assets/images/logo-dark.svg",
  },
},
```

Update sidebar navigation to reflect your own documentation pages:

```javascript
sidebar: [
  {
    group: "Your Section Name",
    collapsed: false,
    items: [
      { label: "Introduction", path: "index" },
      // ← add your own pages here
    ],
  },
],
```

Update external links and footer:

```javascript
header: {
  nav: [{ label: "Your Link", href: "https://your-site.com" }],
  links: [{ icon: "github", href: "https://github.com/your-org" }],
},
footer: {
  copyright: "© 2025 Your Organization",
  columns: [ /* your footer links */ ],
},
```

Edit the `editLink` base URL if you want "Edit on GitHub" links:

```javascript
features: {
  editLink: {
    enabled: true,
    baseUrl: "https://github.com/your-org/your-repo/edit/main/docs/",
    text: "Edit this page on GitHub",
  },
},
```

### Step 2: Write Your Documentation

Create `.md` files in the `/docs/` folder and register them in the sidebar config (see [Writing Documentation](#writing-documentation) below).

### Step 3: Upload Files to AIOZ Storage

1. Sign in to [AIOZ Storage](https://aiozstorage.network).
2. Go to **Buckets** → **New Bucket** → enter a bucket name (e.g. `my-docs`).
3. **Save your bucket passphrase securely.** AIOZ does not store passphrases — without it you cannot access your files.
4. Upload **all files and folders** from this template into the bucket root.

### Step 4: Enable Static Website Hosting

1. Go to the **Static Websites** tab → **Create Static Website**.
2. Select your bucket and enter the passphrase.
3. Configure:

| Setting        | Value                                       |
| -------------- | ------------------------------------------- |
| Index Document | `index.html`                                |
| Error Document | `404.html` (or use AIOZ default error page) |

4. Confirm and create.

### Step 5: Visit Your Site

Your documentation site is now live at:

```
https://<your-bucket>.aiozstorage.network
```

> **Tip:** You can enable/disable the static website, update the Index/Error documents, or add per-status custom error pages at any time from the Static Websites management page.

---

## Writing Documentation

### Create a New Page

1. Create a `.md` file in `/docs/`
2. Add front matter at the top:

```markdown
---
title: My Page Title
description: Brief description for SEO
order: 1
---

# My Page Title

Content goes here...
```

3. Add the page to the sidebar in `assets/js/config.js`

### Front Matter Fields

| Field         | Type    | Description                                          |
| ------------- | ------- | ---------------------------------------------------- |
| `title`       | string  | Page title (required) — used in sidebar, browser tab |
| `description` | string  | Meta description for SEO                             |
| `order`       | number  | Sort order within section                            |
| `hidden`      | boolean | Hide from navigation (default: false)                |

### Supported Markdown

- **Headings** — `#` through `####`
- **Bold**, _Italic_, ~~Strikethrough~~
- `Inline code` and fenced code blocks with syntax highlighting
- [Links](/path) — internal and external
- Tables, blockquotes, lists (ordered, unordered, nested)
- Task lists — `- [x]` and `- [ ]`
- Images with lazy loading
- Horizontal rules

### Callouts

```markdown
> [!NOTE]
> Helpful information

> [!TIP]
> A useful suggestion

> [!WARNING]
> Something to be careful about

> [!DANGER]
> Critical warning
```

### Code Blocks

````markdown
```javascript
const hello = "world";
```
````

Supported: javascript, typescript, jsx, tsx, python, bash, json, html, css, yaml, sql, markdown, diff, go, rust, java

---

## Configuration

Edit `assets/js/config.js` to customize everything:

### Site Metadata

```javascript
site: {
  title: "My Docs",
  description: "Documentation for my project",
  version: "v2.0",
  baseUrl: "./docs/",
}
```

### Sidebar Navigation

```javascript
sidebar: [
  {
    group: "Getting Started",
    collapsed: false,
    items: [
      { label: "Introduction", path: "index" },
      { label: "Installation", path: "installation" },
    ],
  },
  // Add more groups...
];
```

### Feature Toggles

```javascript
features: {
  search: true,
  tableOfContents: true,
  feedback: true,
  prevNext: true,
  copyCodeButton: true,
  scrollToTop: true,
  editLink: {
    enabled: true,
    baseUrl: "https://github.com/you/repo/edit/main/docs/",
    text: "Edit this page on GitHub"
  }
}
```

### Theme

```javascript
theme: {
  defaultMode: "dark",   // "light" | "dark" | "auto"
  showToggle: true,
}
```

---

## All CONFIG Options

| Key                         | Type    | Description                           |
| --------------------------- | ------- | ------------------------------------- |
| `site.title`                | string  | Site name                             |
| `site.description`          | string  | Site description                      |
| `site.version`              | string  | Version badge text                    |
| `site.baseUrl`              | string  | Base path for markdown files          |
| `site.logo.light`           | string  | Logo path for light mode              |
| `site.logo.dark`            | string  | Logo path for dark mode               |
| `header.nav`                | array   | Header navigation links               |
| `header.links`              | array   | External icon links (GitHub, Discord) |
| `sidebar`                   | array   | Sidebar navigation groups             |
| `footer.columns`            | array   | Footer link columns                   |
| `footer.copyright`          | string  | Copyright text                        |
| `theme.defaultMode`         | string  | Default theme                         |
| `features.search`           | boolean | Enable search                         |
| `features.tableOfContents`  | boolean | Enable right-side TOC                 |
| `features.tocDepth`         | number  | TOC heading depth (2 or 3)            |
| `features.feedback`         | boolean | Show feedback section                 |
| `features.prevNext`         | boolean | Show prev/next navigation             |
| `features.editLink.enabled` | boolean | Show edit link                        |
| `features.scrollToTop`      | boolean | Show scroll-to-top button             |
| `searchIndex`               | array   | Search entries with keywords          |

---

## File Structure

```
/
├── index.html                  ← App shell (single page)
├── 404.html                    ← Error page
├── README.md                   ← This file
├── docs/                       ← Markdown content
│   ├── index.md               ← Introduction
│   ├── installation.md        ← Installation guide
│   ├── getting-started.md     ← Quick start
│   ├── configuration.md       ← Configuration
│   ├── guides/
│   │   ├── deployment.md      ← Deployment guide
│   │   └── plugins.md         ← Plugins guide
│   └── api/
│       ├── overview.md        ← API overview
│       ├── components.md      ← Components reference
│       └── functions.md       ← Functions reference
├── assets/
│   ├── css/
│   │   └── style.css          ← Complete design system
│   ├── js/
│   │   ├── config.js          ← CONFIG object
│   │   ├── app.js             ← Main orchestrator
│   │   ├── router.js          ← Hash-based routing
│   │   ├── markdown.js        ← Markdown parsing
│   │   ├── search.js          ← Search modal
│   │   └── toc.js             ← Table of contents + scroll spy
│   └── images/
│       ├── logo.svg           ← Logo (light mode)
│       ├── logo-dark.svg      ← Logo (dark mode)
│       └── favicon.svg        ← Favicon
```

---

## URL Routing

Hash-based routing — no server configuration needed:

| URL                             | Loads                       |
| ------------------------------- | --------------------------- |
| `index.html#/`                  | `docs/index.md`             |
| `index.html#/installation`      | `docs/installation.md`      |
| `index.html#/guides/deployment` | `docs/guides/deployment.md` |
| `index.html#/api/overview`      | `docs/api/overview.md`      |

---

## Hosting on AIOZ Storage

This template is designed for [AIOZ Storage Static Website Hosting](https://aiozstorage.network/docs/concepts/static-website-hosting).

| Setting        | Value                                       |
| -------------- | ------------------------------------------- |
| Index Document | `index.html`                                |
| Error Document | `404.html` (or use AIOZ default error page) |

Your site will be available at `https://<your-bucket>.aiozstorage.network`.

All paths are relative (`./assets/...`) — works from any base URL.

> For full setup instructions, see [Deploy to AIOZ Storage Static Website Hosting](#deploy-to-aioz-storage-static-website-hosting) above or the [official tutorial](https://aiozstorage.network/docs/tutorials/manage-static-website-hosting).

---

## Browser Support

All modern browsers (Chrome, Firefox, Safari, Edge). No polyfills required.

---

## License

MIT — Free for personal and commercial use.

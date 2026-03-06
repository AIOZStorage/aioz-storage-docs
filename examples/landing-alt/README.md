# Launch Template

A conversion-focused, fully static landing page starter. CONFIG-driven — all content lives in one JavaScript object. No build step required.

---

## Quick Start

```
1. Clone / Download  →  Save this folder to your computer
2. Customize         →  Edit CONFIG values in assets/main.js (see below)
3. Upload            →  Upload all files to your AIOZ Storage bucket
4. Enable Hosting    →  Create a Static Website in AIOZ Storage
5. Done!             →  Visit https://<your-bucket>.aiozstorage.network
```

---

## Deploy to AIOZ Storage Static Website Hosting

### Step 1: Customize Your Content

Open **`assets/main.js`** and edit the `CONFIG` object at the top. Below are the key dynamic values you should change:

#### Brand & Meta

```javascript
brand: {
  name:    "YourBrand",                    // ← your brand/product name
  dot:     ".",
  tagline: "Your tagline here",            // ← short tagline
},
meta: {
  title:       "Your Page Title",          // ← browser tab & social share title
  description: "Your product description", // ← meta description for SEO
  ogImage:     "./assets/images/og.svg",   // ← replace with your OG image
  themeColor:  "#0a0a0a",
},
```

#### Hero Section

```javascript
hero: {
  badge:       "Your badge text",          // ← or null to hide
  headline:    "*Your headline* goes here",// ← wrap words in *asterisks* for gradient emphasis
  subheadline: "Your subheadline here.",
  primaryCta:  { label: "Get Started", href: "#get-started" },
},
```

#### Lead Capture Form

```javascript
cta: {
  form: {
    mode: "redirect",                      // ← "redirect" | "mailto" | "webhook"
    redirect: { url: "https://your-form-url" },
    // or
    mailto:  { to: "you@yourdomain.com", subject: "New lead" },
    // or
    webhook: { url: "https://your-webhook-endpoint.com/lead" },
  },
},
```

#### Footer & Social Links

```javascript
footer: {
  brandDesc: "Your brand description.",
  columns: [
    { title: "Product", links: [{ label: "Docs", href: "https://..." }] },
  ],
  socials: [{ label: "Twitter", href: "https://twitter.com/you" }],
},
```

#### Colors (Optional)

Edit CSS variables in `assets/style.css`:

```css
:root {
  --color-primary: #635bff; /* ← your brand color */
  --color-gradient-start: #635bff; /* ← gradient start */
  --color-gradient-end: #a855f7; /* ← gradient end */
}
```

### Step 2: Upload Files to AIOZ Storage

1. Sign in to [AIOZ Storage](https://aiozstorage.network).
2. Go to **Buckets** → **New Bucket** → enter a bucket name (e.g. `my-landing`).
3. **Save your bucket passphrase securely.** AIOZ does not store passphrases — without it you cannot access your files.
4. Upload **all files and folders** from this template into the bucket root.

### Step 3: Enable Static Website Hosting

1. Go to the **Static Websites** tab → **Create Static Website**.
2. Select your bucket and enter the passphrase.
3. Configure:

| Setting        | Value                                       |
| -------------- | ------------------------------------------- |
| Index Document | `index.html`                                |
| Error Document | `404.html` (or use AIOZ default error page) |

4. Confirm and create.

### Step 4: Visit Your Site

Your landing page is now live at:

```
https://<your-bucket>.aiozstorage.network
```

> **Tip:** You can enable/disable the static website, update the Index/Error documents, or add per-status custom error pages at any time from the Static Websites management page.

---

## Customize in 5 Minutes

Open **`assets/main.js`** and edit the `CONFIG` object at the top of the file. Every piece of content on the page is controlled from here.

### Change your brand name

```js
brand: {
  name: "YourBrand",   // ← edit this
  dot:  ".",           // accent character after name
},
```

### Update the hero headline

```js
hero: {
  headline: "*Financial infrastructure* to grow your revenue.",
  //         ^^^^ wrap words in *asterisks* for italic gradient emphasis
},
```

### Switch the lead capture form mode

```js
cta: {
  form: {
    mode: "redirect",   // "redirect" | "mailto" | "webhook"

    redirect: { url: "https://tally.so/r/your-form-id" },
    // or
    mailto:   { to: "you@domain.com", subject: "New lead" },
    // or
    webhook:  { url: "https://hooks.yourdomain.com/lead" },
  }
}
```

### Toggle sections on/off

```js
sections: {
  stats:           true,   // ← set false to hide any section
  problemSolution: true,
  features:        true,
  useCases:        true,
  logos:           true,
  testimonials:    true,
  pricing:         true,
  faq:             true,
},
```

### Switch theme

```js
theme: "system",   // "light" | "dark" | "system"
```

---

## The `*italic*` Headline Syntax

In any `headline` string in CONFIG, wrap words with `*asterisks*` to render them as italic gradient text:

```js
headline: "Build *faster*, scale *smarter*.";
//                ^^^^^^^         ^^^^^^^^
//   These become: <em class="gradient-text">faster</em>
//   Styled with a purple→violet gradient and italic weight
```

Works in: `hero.headline`, `features.headline`, `pricing.headline`, `cta.headline`, and any field passed through `parseEmphasis()`.

---

## All CONFIG Options

### `sections` — toggle visibility

| Key               | Type    | Default | Description                         |
| ----------------- | ------- | ------- | ----------------------------------- |
| `stats`           | boolean | `true`  | Stats bar (key metrics)             |
| `problemSolution` | boolean | `true`  | Problem → Solution two-column block |
| `features`        | boolean | `true`  | Bento grid feature cards            |
| `useCases`        | boolean | `true`  | Use case cards                      |
| `logos`           | boolean | `true`  | Scrolling customer logos strip      |
| `testimonials`    | boolean | `true`  | Testimonial cards                   |
| `pricing`         | boolean | `true`  | Pricing plans                       |
| `faq`             | boolean | `true`  | FAQ accordion                       |

### `theme`

`"light"` | `"dark"` | `"system"` — defaults to system preference.

### `brand`

| Key       | Description                                  |
| --------- | -------------------------------------------- |
| `name`    | Brand/product name (appears in nav + footer) |
| `dot`     | Accent character after name (default `.`)    |
| `tagline` | Short tagline (used in meta if needed)       |

### `meta`

| Key           | Description                                               |
| ------------- | --------------------------------------------------------- |
| `title`       | `<title>` and OG title                                    |
| `description` | Meta description and OG description                       |
| `ogImage`     | Path to OG share image (default `./assets/images/og.svg`) |
| `themeColor`  | Browser theme color                                       |

### `nav`

| Key        | Description                          |
| ---------- | ------------------------------------ |
| `links`    | Array of `{ label, href }` nav links |
| `ctaLabel` | Text for the nav CTA button          |
| `ctaHref`  | href for the nav CTA button          |

### `hero`

| Key            | Description                                                |
| -------------- | ---------------------------------------------------------- |
| `badge`        | Pill badge above headline. Set `null` to hide.             |
| `headline`     | Main H1. Supports `*italic*` syntax.                       |
| `subheadline`  | Paragraph below headline                                   |
| `primaryCta`   | `{ label, href }` — main CTA button                        |
| `secondaryCta` | `{ label, href }` — secondary/ghost CTA                    |
| `ctaNote`      | Fine print under the CTAs (e.g. "No credit card required") |

### `stats`

Array of `{ number, label }` objects.
`number` supports any string; numeric prefixes animate on scroll via count-up.

### `problemSolution`

Two sub-objects: `problem` and `solution`, each with `{ label, title, items[] }`.

### `features`

| Key        | Description                      |
| ---------- | -------------------------------- |
| `kicker`   | Section label above heading      |
| `headline` | Section H2. Supports `*italic*`. |
| `sub`      | Section subheading               |
| `items[]`  | Array of feature cards           |

Each feature card:
| Key | Values | Description |
|-----|--------|-------------|
| `size` | `"wide"` `"narrow"` `"half"` `"third"` `"full"` | Bento grid column span |
| `gradient` | `""` `"gradient-1"` `"gradient-2"` `"gradient-3"` | Card background gradient |
| `kicker` | string | Small label above title |
| `title` | string | Card title |
| `desc` | string | Card description |
| `tag` | string | Pill tag at bottom of card |
| `visual` | string | Optional monospace visual/demo text |

### `useCases`

`{ kicker, headline, sub, items[] }` — each item: `{ title, desc }`.

### `logos`

`{ label, items[] }` — items are plain strings (company names).

### `testimonials`

Each item: `{ stars, quote, name, role, company, avatar: { initials, bg } }`.
Set `avatar.bg` to any CSS color for the avatar circle.

### `pricing`

Each plan: `{ name, desc, price, period, cta: { label, href }, isPopular, popularLabel?, features[] }`.
Set `price: "Custom"` to hide the `$` symbol and `/mo`.

### `faq`

`{ kicker, headline, items[] }` — each item: `{ q, a }`.

### `cta` (Lead Capture Form)

| Key                       | Description                               |
| ------------------------- | ----------------------------------------- |
| `form.mode`               | `"redirect"` \| `"mailto"` \| `"webhook"` |
| `form.showName`           | Show name field (boolean)                 |
| `form.showCompany`        | Show company field (boolean)              |
| `form.submitLabel`        | Submit button text                        |
| `form.privacyNote`        | Fine print under submit button            |
| `form.redirect.url`       | URL to redirect on submit                 |
| `form.mailto.to`          | Email address for mailto mode             |
| `form.mailto.subject`     | Subject line for mailto mode              |
| `form.webhook.url`        | Endpoint URL for webhook mode             |
| `form.webhook.successMsg` | Message shown on success                  |
| `form.webhook.errorMsg`   | Message shown on error                    |

### `footer`

| Key         | Description                                               |
| ----------- | --------------------------------------------------------- |
| `brandDesc` | Short brand description under logo                        |
| `columns[]` | Array of `{ title, links: [{ label, href }] }`            |
| `socials[]` | Array of `{ label, href }` — rendered as plain text links |

---

## Colors

Edit CSS variables in `assets/style.css` under `:root` (light) and `[data-theme="dark"]`:

```css
:root {
  --color-primary: #635bff; /* Main brand/accent color */
  --color-gradient-start: #635bff; /* Gradient start (text, buttons) */
  --color-gradient-end: #a855f7; /* Gradient end */
  /* ... */
}
```

---

## File Structure

```
/
├── index.html              ← HTML shell (section anchors only, no content)
├── 404.html                ← Error page matching design system
├── README.md               ← This file
└── assets/
    ├── style.css           ← Full design system, CSS variables, all sections
    ├── main.js             ← CONFIG object + all DOM rendering logic
    └── images/
        └── og.svg          ← Social share preview image (1200×630) — replace me
```

---

## Sections

| #   | Section                 | CONFIG key        | Toggle                     |
| --- | ----------------------- | ----------------- | -------------------------- |
| 1   | Sticky nav              | `nav`             | always on                  |
| 2   | Hero                    | `hero`            | always on                  |
| 3   | Stats bar               | `stats`           | `sections.stats`           |
| 4   | Problem → Solution      | `problemSolution` | `sections.problemSolution` |
| 5   | Features (Bento grid)   | `features`        | `sections.features`        |
| 6   | Use cases               | `useCases`        | `sections.useCases`        |
| 7   | Customer logos marquee  | `logos`           | `sections.logos`           |
| 8   | Testimonials            | `testimonials`    | `sections.testimonials`    |
| 9   | Pricing                 | `pricing`         | `sections.pricing`         |
| 10  | FAQ accordion           | `faq`             | `sections.faq`             |
| 11  | Lead capture form / CTA | `cta`             | always on                  |
| 12  | Footer                  | `footer`          | always on                  |

---

## Hosting on AIOZ Storage

This template is designed for [AIOZ Storage Static Website Hosting](https://aiozstorage.network/docs/concepts/static-website-hosting).

| Setting        | Value                                       |
| -------------- | ------------------------------------------- |
| Index Document | `index.html`                                |
| Error Document | `404.html` (or use AIOZ default error page) |

Your site will be available at `https://<your-bucket>.aiozstorage.network`.

All asset paths are relative (`./assets/...`) so the site works from any base URL or subdirectory path.

> For full setup instructions, see [Deploy to AIOZ Storage Static Website Hosting](#deploy-to-aioz-storage-static-website-hosting) above or the [official tutorial](https://aiozstorage.network/docs/tutorials/manage-static-website-hosting).

---

## Browser Support

All modern browsers (Chrome, Firefox, Safari, Edge). No polyfills required.
Uses `IntersectionObserver` for scroll animations — silently skips if not available.
Respects `prefers-reduced-motion` for all animations.

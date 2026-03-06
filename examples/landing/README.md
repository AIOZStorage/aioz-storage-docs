# Launch Template v2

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
  name: "YourBrand",                      // ← your brand/product name
  dot:  ".",
},
meta: {
  title:       "Your Page Title",          // ← browser tab & social share title
  description: "Your product description", // ← meta description for SEO
  ogImage:     "./assets/images/og.svg",   // ← replace with your OG image
  themeColor:  "#000000",
},
```

#### Hero Section

```javascript
hero: {
  eyebrow:    "Your badge text",           // ← or null to hide
  title:      "Your headline here",
  sub:        "Your subheadline here.",
  primaryCta: { label: "Get Started", href: "#get-started" },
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
  --color-primary: #1d9bf0; /* ← your brand color */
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

1. Confirm and create.

### Step 4: Visit Your Site

Your landing page is now live at:

```
https://<your-bucket>.aiozstorage.network
```

> **Tip:** You can enable/disable the static website, update the Index/Error documents, or add per-status custom error pages at any time from the Static Websites management page.

---

## Customize in 5 Minutes

Open **`assets/main.js`** and edit the `CONFIG` object at the very top. Every piece of content on the page is controlled from there.

### Change your brand name

```js
brand: {
  name: "YourBrand",   // ← edit this
  dot:  ".",           // accent character after the name
},
```

### Update the hero

```js
hero: {
  eyebrow:    "Now in public beta",    // pill badge above headline, or null to hide
  title:      "The complete solution for your business",
  sub:        "Your product description here.",
  primaryCta: { label: "Get started free", href: "#get-started" },
},
```

### Switch theme

```js
theme: "dark",   // "dark" (default, OLED black) | "light"
```

### Toggle sections on/off

```js
sections: {
  highlights:   true,   // ← set false to hide any section
  logos:        true,
  features:     true,
  useCases:     true,
  testimonials: true,
  pricingTop:   true,   // Pricing table near top (early conversion)
  pricingBot:   true,   // Pricing table repeated near bottom
  faq:          true,
},
```

### Configure the lead capture form

```js
cta: {
  form: {
    mode: "redirect",   // "redirect" | "mailto" | "webhook"

    redirect: { url: "https://tally.so/r/your-form-id" },
    // or
    mailto: { to: "you@domain.com", subject: "New lead" },
    // or
    webhook: {
      url:        "https://hooks.yourdomain.com/lead",
      successMsg: "Thanks! We'll be in touch.",
      errorMsg:   "Something went wrong. Please try again.",
    },
  }
}
```

### Change colors

Edit CSS variables in `assets/style.css` under `:root`:

```css
:root {
  --color-background: #000000; /* Pure black (OLED dark) */
  --color-primary: #1d9bf0; /* X Blue — change to your brand color */
  --color-gold: #ffd700; /* "Most Popular" pricing accent */
  /* ... */
}
```

---

## All CONFIG Options

### `sections` — toggle visibility

| Key            | Default | Description                            |
| -------------- | ------- | -------------------------------------- |
| `highlights`   | `true`  | Horizontal stats/metrics row           |
| `logos`        | `true`  | Scrolling client/partner logos marquee |
| `features`     | `true`  | Feature cards grid                     |
| `useCases`     | `true`  | Use case cards                         |
| `testimonials` | `true`  | Customer testimonial cards             |
| `pricingTop`   | `true`  | Pricing table shown early (after hero) |
| `pricingBot`   | `true`  | Pricing table repeated near bottom     |
| `faq`          | `true`  | FAQ accordion                          |

### `theme`

`"dark"` (default — OLED pure black) or `"light"`. Users can also toggle with the button in the nav.

### `brand`

| Key    | Description                               |
| ------ | ----------------------------------------- |
| `name` | Brand/product name shown in nav + footer  |
| `dot`  | Accent character after name (default `.`) |

### `meta`

| Key           | Description                                                   |
| ------------- | ------------------------------------------------------------- |
| `title`       | `<title>` tag and OG/Twitter title                            |
| `description` | Meta description and OG description                           |
| `ogImage`     | Path to social share image (default `./assets/images/og.svg`) |
| `themeColor`  | Browser toolbar/status bar color                              |

### `nav`

| Key        | Description                                 |
| ---------- | ------------------------------------------- |
| `links`    | Array of `{ label, href }` navigation links |
| `ctaLabel` | Nav bar CTA button text                     |
| `ctaHref`  | Nav bar CTA button href                     |

### `hero`

| Key            | Description                                              |
| -------------- | -------------------------------------------------------- |
| `eyebrow`      | Small pill badge above the headline. Set `null` to hide. |
| `title`        | Main H1 headline                                         |
| `sub`          | Subheadline paragraph                                    |
| `primaryCta`   | `{ label, href }` — primary button                       |
| `secondaryCta` | `{ label, href }` — secondary/ghost button               |
| `note`         | Fine print below the CTA buttons                         |

### `highlights`

Array of `{ number, label }` objects. The `number` field supports any string; numeric prefixes animate with a count-up effect on scroll.

Examples:

```js
highlights: [
  { number: "500K+", label: "Active users"  },
  { number: "99.9%", label: "Uptime SLA"    },
  { number: "150+",  label: "Countries"     },
  { number: "24/7",  label: "Support"       },
],
```

### `logos`

| Key     | Description                                            |
| ------- | ------------------------------------------------------ |
| `label` | Text above the logo strip (e.g. "Trusted by teams at") |
| `items` | Array of strings — company names displayed as text     |

### `features`

| Key       | Description                              |
| --------- | ---------------------------------------- |
| `label`   | Section kicker label                     |
| `title`   | Section H2 heading                       |
| `sub`     | Section subheading                       |
| `items[]` | Array of `{ title, desc }` feature cards |

### `useCases`

`{ label, title, sub, items[] }` — each item: `{ tag, title, desc }`.  
`tag` appears as a small uppercase label above the title.

### `testimonials`

Each item:

```js
{
  quote:   "...",
  name:    "Jordan Rivera",
  role:    "VP of Engineering",
  company: "Acme Corp",
  avatar:  { initials: "JR", bg: "#1d9bf0" },
}
```

Set `avatar.bg` to any valid CSS color for the avatar circle background.

### `pricing`

| Key       | Description                   |
| --------- | ----------------------------- |
| `label`   | Section kicker label          |
| `title`   | Section H2 heading            |
| `sub`     | Section subheading            |
| `plans[]` | Array of pricing plan objects |

Each plan:

```js
{
  name:        "Pro",
  price:       "29",        // or "Custom" to hide the $ symbol
  period:      "/month",
  desc:        "For growing teams.",
  isPopular:   true,        // adds gold border + "Most Popular" badge
  popularLabel:"Most Popular",
  cta:         { label: "Start free trial", href: "#get-started" },
  features:    ["Feature one", "Feature two", ...],
}
```

The pricing table renders **twice** — near the top of the page (id `pricing-top`) and again near the bottom (id `pricing-bot`). Toggle either off with `sections.pricingTop` / `sections.pricingBot`.

### `faq`

`{ label, title, items[] }` — each item: `{ q, a }`.

### `cta` (Lead Capture Form)

| Key                       | Description                               |
| ------------------------- | ----------------------------------------- |
| `label`                   | Section kicker label                      |
| `title`                   | Section H2 heading                        |
| `sub`                     | Section subheading                        |
| `form.mode`               | `"redirect"` \| `"mailto"` \| `"webhook"` |
| `form.showName`           | Show name field (`true`/`false`)          |
| `form.showCompany`        | Show company field (`true`/`false`)       |
| `form.submitLabel`        | Submit button text                        |
| `form.privacyNote`        | Fine print under submit button            |
| `form.redirect.url`       | URL to redirect to on submit              |
| `form.mailto.to`          | Destination email address                 |
| `form.mailto.subject`     | Email subject line                        |
| `form.webhook.url`        | Endpoint URL to POST JSON to              |
| `form.webhook.successMsg` | Message shown on successful submission    |
| `form.webhook.errorMsg`   | Message shown on error                    |

### `footer`

| Key         | Description                                               |
| ----------- | --------------------------------------------------------- |
| `brandDesc` | Short description under the logo                          |
| `columns[]` | Array of `{ title, links: [{ label, href }] }`            |
| `socials[]` | Array of `{ label, href }` — rendered as plain text links |

---

## File Structure

```
/
├── index.html              ← HTML shell (section anchors only, no inline content)
├── 404.html                ← Error page matching design system
├── README.md               ← This file
└── assets/
    ├── style.css           ← Full design system, all CSS variables
    ├── main.js             ← CONFIG object + all DOM rendering logic
    └── images/
        └── og.svg          ← Social share preview image (1200×630) — replace me
```

---

## Sections (in page order)

| #   | ID             | Section                   | CONFIG key     | Toggle                  |
| --- | -------------- | ------------------------- | -------------- | ----------------------- |
| 1   | `site-nav`     | Sticky nav + theme toggle | `nav`          | always on               |
| 2   | `hero`         | Hero — title, sub, CTAs   | `hero`         | always on               |
| 3   | `highlights`   | Stats/metrics row         | `highlights`   | `sections.highlights`   |
| 4   | `logos`        | Client logos marquee      | `logos`        | `sections.logos`        |
| 5   | `pricing-top`  | Pricing table (early)     | `pricing`      | `sections.pricingTop`   |
| 6   | `features`     | Feature cards grid        | `features`     | `sections.features`     |
| 7   | `use-cases`    | Use case cards            | `useCases`     | `sections.useCases`     |
| 8   | `testimonials` | Testimonial cards         | `testimonials` | `sections.testimonials` |
| 9   | `pricing-bot`  | Pricing table (repeat)    | `pricing`      | `sections.pricingBot`   |
| 10  | `faq`          | FAQ accordion             | `faq`          | `sections.faq`          |
| 11  | `get-started`  | Final CTA + lead form     | `cta`          | always on               |
| 12  | `site-footer`  | Footer                    | `footer`       | always on               |

---

## Dark / Light Theme

The default theme is **dark** (`#000000` OLED black, X/Twitter style).

- Change globally: set `CONFIG.theme = "light"` in `assets/main.js`
- Users can toggle in real-time with the `☀/☾` button in the nav
- All colors are CSS variables — edit `:root` in `assets/style.css`
- Gold (`--color-gold: #ffd700`) is used for the "Most Popular" pricing card border

---

## Hosting on AIOZ Storage

This template is designed for [AIOZ Storage Static Website Hosting](https://aiozstorage.network/docs/concepts/static-website-hosting).

| Setting        | Value                                       |
| -------------- | ------------------------------------------- |
| Index Document | `index.html`                                |
| Error Document | `404.html` (or use AIOZ default error page) |

Your site will be available at `https://<your-bucket>.aiozstorage.network`.

All paths are relative (`./assets/...`) — works from any base URL or subdirectory.

> For full setup instructions, see [Deploy to AIOZ Storage Static Website Hosting](#deploy-to-aioz-storage-static-website-hosting) above or the [official tutorial](https://aiozstorage.network/docs/tutorials/manage-static-website-hosting).

---

## Browser Support

All modern browsers (Chrome, Firefox, Safari, Edge).  
No polyfills required.  
Uses `IntersectionObserver` for scroll animations — silently degrades if unavailable.  
Respects `prefers-reduced-motion` for all transitions and animations.

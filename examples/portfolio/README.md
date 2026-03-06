# Portfolio Template

A clean, minimal portfolio template for developers, designers, and creative professionals. Pure static — no build step, no frameworks.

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

#### Personal Info

```javascript
personal: {
  firstName: "YOUR",                    // ← your first name
  lastName:  "NAME",                    // ← your last name
  title:     "Your role / tagline",     // ← what you do
  location:  { city: "Your City", country: "Your Country" },
  email:     "hello@yourdomain.com",    // ← your email
},
```

#### About & Skills

```javascript
about: {
  subtitle: "A one-sentence summary of your approach.",
  bio: [
    "Your background paragraph.",
    "Your skills paragraph.",
  ],
  focusAreas: ["Skill 1", "Skill 2", "Skill 3"],
},
```

#### Experience

```javascript
experience: [
  {
    company:     "Your Company",
    period:      "2023 — Present",
    position:    "Your Title",
    description: "What you did there.",
    website:     { label: "company.com", url: "https://company.com" },
    // Set website to null if no link
  },
],
```

#### Projects

```javascript
projects: [
  {
    title:       "Your Project",
    tags:        ["Web", "Design"],
    year:        "2024",
    images:      ["./assets/images/your-image.svg"],  // ← replace with your images
    description: "What you built and why.",
    link:        { label: "View Project", url: "https://..." },
  },
],
```

#### Social Links

```javascript
social: [
  { platform: "GitHub",   url: "https://github.com/you" },
  { platform: "LinkedIn", url: "https://linkedin.com/in/you" },
],
```

#### SEO / Meta Tags

```javascript
meta: {
  title:       null,   // null = auto from name, or set your custom title
  description: null,   // null = auto from personal.title
  ogImage:     "./assets/images/og.svg",  // ← replace with your OG image
},
```

### Step 2: Add Your Images

- Place project images in `/assets/images/`
- Recommended size: **1600×900px** (16:9 aspect ratio)
- Replace `og.svg` with your own social share image (1200×630)

### Step 3: Upload Files to AIOZ Storage

1. Sign in to [AIOZ Storage](https://aiozstorage.network).
2. Go to **Buckets** → **New Bucket** → enter a bucket name (e.g. `my-portfolio`).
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

Your portfolio is now live at:

```
https://<your-bucket>.aiozstorage.network
```

> **Tip:** You can enable/disable the static website, update the Index/Error documents, or add per-status custom error pages at any time from the Static Websites management page.

---

## Customize in 5 Minutes

Open **`assets/main.js`** and edit the `CONFIG` object at the top. Every piece of content on the page is controlled from there.

### Your Personal Info

```javascript
personal: {
  firstName: "YOUR",
  lastName:  "NAME",
  title:     "A brief description of what you do and your experience.",
  location:  { city: "San Francisco", country: "United States" },
  email:     "hello@yourdomain.com",
},
```

### Your About Section

```javascript
about: {
  subtitle: "A one-sentence summary of your approach.",
  bio: [
    "First paragraph about your background.",
    "Second paragraph about your skills.",
    "Third paragraph about your interests.",
  ],
  focusAreas: ["Skill 1", "Skill 2", "Skill 3"],
},
```

### Adding Experience

Add or remove entries in the `experience` array:

```javascript
experience: [
  {
    company:         "Company Name",
    tagline:         "What the company does.",
    period:          "2023 — Present",
    description:     "What you did there.",
    longDescription: "Optional extended description, or null.",
    position:        "Your Title",
    location:        "City, Country",
    industry:        "Industry Type",
    website:         { label: "company.com", url: "https://company.com" },
    // Set website to null if no link
  },
  // ... more entries
],
```

### Adding Projects

Add or remove entries in the `projects` array:

```javascript
projects: [
  {
    title:       "Project Name",
    tags:        ["Web Development", "Design"],
    year:        "2024",
    images:      ["./assets/images/your-image.svg"],
    // Multiple images → carousel with navigation:
    // images: ["./assets/images/img1.svg", "./assets/images/img2.svg", "./assets/images/img3.svg"],
    description: "What you built and why.",
    techNote:    "Technologies used.",
    link:        { label: "View Project", url: "https://..." },
  },
  // ... more entries
],
```

### Images

- Place project images in `/assets/images/`
- Recommended size: **1600×900px** (16:9 aspect ratio)
- Supported formats: SVG, WebP, JPG, PNG
- **Multiple images** will automatically display as a carousel with:
  - Click left/right half to navigate
  - Swipe on mobile
  - "1 / 3" indicator in bottom-right corner

### Social Links

```javascript
social: [
  { platform: "GitHub",   url: "https://github.com/you" },
  { platform: "LinkedIn", url: "https://linkedin.com/in/you" },
  { platform: "Twitter",  url: "https://twitter.com/you" },
],
```

### Theme

Set default theme in `CONFIG.theme`:

```javascript
theme: {
  defaultMode: "light",  // "light" | "dark" | "auto"
  showToggle:  true,     // show/hide the theme toggle in the header
},
```

- **`"light"`** — Light theme (white background, dark text)
- **`"dark"`** — Dark theme (near-black background, light text)
- **`"auto"`** — Follow system preference (`prefers-color-scheme`)
- User preference is saved to `localStorage` and persists across visits

### Show/Hide Sections

Toggle sections in `CONFIG.sections`:

```javascript
sections: {
  showAbout:      true,   // About section with bio
  showExperience: true,   // Work history cards
  showProjects:   true,   // Portfolio with carousels
  showFocusAreas: true,   // Skill/focus area tags in About
},
```

### Footer

```javascript
footer: {
  cta:       "Let's Collaborate",   // Large CTA text
  copyright: null,                  // null = auto-generate "© FIRSTNAME LASTNAME YEAR"
},
```

### SEO / Meta Tags

```javascript
meta: {
  title:       null,   // null = auto-generate from name + title
  description: null,   // null = auto-generate from personal.title
  ogImage:     "./assets/images/og.svg",   // Social share image (1200×630)
},
```

---

## All CONFIG Options

| Key                       | Type         | Description                                      |
| ------------------------- | ------------ | ------------------------------------------------ |
| `personal.firstName`      | string       | First name (displayed in hero + footer)          |
| `personal.lastName`       | string       | Last name (displayed large in hero)              |
| `personal.title`          | string       | Role description / tagline                       |
| `personal.location`       | object       | `{ city, country }` — shown in header            |
| `personal.email`          | string       | Email — shown in header, about, footer           |
| `about.subtitle`          | string       | Emphasized intro paragraph                       |
| `about.bio`               | string[]     | Array of paragraphs                              |
| `about.focusAreas`        | string[]     | Displayed as pill tags                           |
| `experience`              | array        | Work history entries (see format above)          |
| `projects`                | array        | Portfolio entries with images (see format above) |
| `social`                  | array        | `{ platform, url }` — text links in footer       |
| `footer.cta`              | string       | Large call-to-action text                        |
| `footer.copyright`        | string\|null | Custom copyright, or null for auto               |
| `theme.defaultMode`       | string       | `"light"` \| `"dark"` \| `"auto"`                |
| `theme.showToggle`        | boolean      | Show theme toggle in header                      |
| `sections.showAbout`      | boolean      | Toggle About section                             |
| `sections.showExperience` | boolean      | Toggle Experience section                        |
| `sections.showProjects`   | boolean      | Toggle Projects section                          |
| `sections.showFocusAreas` | boolean      | Toggle focus area tags                           |
| `meta.title`              | string\|null | Custom page title, or null for auto              |
| `meta.description`        | string\|null | Custom meta description, or null for auto        |
| `meta.ogImage`            | string       | Path to OG social share image                    |

---

## File Structure

```
/
├── index.html                  ← HTML shell (populated by JS at runtime)
├── 404.html                    ← Error page (syncs theme from localStorage)
├── README.md                   ← This file
└── assets/
    ├── style.css               ← Complete design system, CSS variables
    ├── main.js                 ← CONFIG object + all DOM rendering
    └── images/
        ├── og.svg              ← Social share image (1200×630) — replace me
        ├── project-1.svg       ← Placeholder: Codefolio
        ├── project-2-1.svg     ← Placeholder: Momentum (home)
        ├── project-2-2.svg     ← Placeholder: Momentum (calendar) — carousel demo
        ├── project-2-3.svg     ← Placeholder: Momentum (settings) — carousel demo
        └── project-3.svg       ← Placeholder: Terrace
```

---

## Sections (in page order)

| #   | ID            | Section                                           | CONFIG key                              |
| --- | ------------- | ------------------------------------------------- | --------------------------------------- |
| 1   | `site-header` | Fixed header — location, email, theme toggle, nav | `personal`, `theme`                     |
| 2   | `hero`        | Large stacked name typography                     | `personal`                              |
| 3   | `about`       | Bio, focus areas, CTAs                            | `about`, `sections.showAbout`           |
| 4   | `experience`  | Career history cards with metadata grid           | `experience`, `sections.showExperience` |
| 5   | `projects`    | Portfolio cards with image carousels              | `projects`, `sections.showProjects`     |
| 6   | `contact`     | Footer — CTA, email, socials, copyright           | `footer`, `social`                      |

---

## Features

- **Image carousel** — Projects with multiple images get prev/next navigation + swipe + indicator
- **Theme toggle** — Light/dark/auto with localStorage persistence
- **Scroll reveal** — Subtle fade-in animations (respects `prefers-reduced-motion`)
- **Smooth scroll** — Nav links scroll to sections with header offset
- **Mobile menu** — Full-screen overlay with animated hamburger icon
- **Keyboard accessible** — All interactive elements focusable, Escape closes menu
- **SEO ready** — Title, description, Open Graph, Twitter Card meta tags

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

All modern browsers (Chrome, Firefox, Safari, Edge). No polyfills required.

---

## License

MIT — Feel free to use for personal or commercial projects.

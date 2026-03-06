/* ================================================================
   LAUNCH TEMPLATE v2 — main.js
   X/Twitter Premium Business inspired dark design.
   ================================================================
   HOW TO CUSTOMIZE:
   1. Edit the CONFIG object below — all content lives here.
   2. Change colors in assets/style.css :root variables.
   3. Upload the folder to any static hosting bucket.
   ================================================================ */

const CONFIG = {

  /* ── Section toggles — set false to hide ─────────────────────── */
  sections: {
    highlights:   true,
    logos:        true,
    features:     true,
    useCases:     true,
    testimonials: true,
    pricingTop:   true,   // Pricing table near top (after hero)
    pricingBot:   true,   // Pricing table repeated near bottom
    faq:          true,
  },

  /* ── Theme: "dark" (default) | "light" ───────────────────────── */
  theme: "dark",

  /* ── Brand ───────────────────────────────────────────────────── */
  brand: {
    name: "Launchpad",   // [YOUR_BRAND_NAME]
    dot:  ".",           // Accent character after name
  },

  /* ── SEO / Meta ──────────────────────────────────────────────── */
  meta: {
    title:       "Launchpad — The complete solution for your business",
    description: "Scale faster with Launchpad. The platform that helps modern teams ship, grow, and win.",
    ogImage:     "./assets/images/og.svg",
    themeColor:  "#1d9bf0",
  },

  /* ── Nav ─────────────────────────────────────────────────────── */
  nav: {
    links: [
      { label: "Features",  href: "#features"     },
      { label: "Pricing",   href: "#pricing-top"  },
      { label: "Use Cases", href: "#use-cases"     },
      { label: "FAQ",       href: "#faq"           },
    ],
    ctaLabel: "Get started",
    ctaHref:  "#get-started",
  },

  /* ── Hero ────────────────────────────────────────────────────── */
  hero: {
    eyebrow:    "Now in public beta",   // set null to hide
    title:      "The complete solution for your business",
    sub:        "Scale faster with a platform that handles infrastructure, payments, and growth tools in one place. Focus on building — we handle the rest.",
    primaryCta: { label: "Get started free", href: "#get-started" },
    secondaryCta: { label: "View pricing →", href: "#pricing-top" },
    note:       "No credit card required · Free plan available",
  },

  /* ── Highlights (stats row) ──────────────────────────────────── */
  highlights: [
    { number: "500K+",  label: "Active users"    },
    { number: "99.9%",  label: "Uptime SLA"       },
    { number: "150+",   label: "Countries"         },
    { number: "24/7",   label: "Support"           },
  ],

  /* ── Client / Partner logos ──────────────────────────────────── */
  logos: {
    label: "Trusted by teams at",
    items: [
      "Acme Corp",
      "Globex",
      "Initech",
      "Umbrella Co.",
      "Hooli",
      "Pied Piper",
      "Vandelay Industries",
    ],
  },

  /* ── Features ────────────────────────────────────────────────── */
  features: {
    label:    "Features",
    title:    "Everything you need to ship faster",
    sub:      "Built for modern teams who care about speed, reliability, and developer experience.",
    items: [
      {
        title: "Instant Deployments",
        desc:  "Push to git and your changes are live in under 30 seconds. Zero-downtime deploys by default with one-click rollback.",
      },
      {
        title: "Secure by Default",
        desc:  "Automatic TLS, secrets management, and RBAC out of the box. SOC 2 Type II certified infrastructure.",
      },
      {
        title: "Auto Scaling",
        desc:  "Handle any traffic spike automatically. Scale to zero when idle, to thousands when you need it — pay only for what you use.",
      },
      {
        title: "Built-in Observability",
        desc:  "Logs, metrics, and traces in one unified dashboard. Get alerted before your users notice a problem.",
      },
      {
        title: "Preview Environments",
        desc:  "Every pull request gets a live environment. Share instant links with stakeholders before merging to production.",
      },
      {
        title: "Global Edge Network",
        desc:  "Serve users from 50+ edge locations worldwide. Sub-100 ms response times on every continent.",
      },
    ],
  },

  /* ── Use Cases ───────────────────────────────────────────────── */
  useCases: {
    label: "Use Cases",
    title: "Built for teams at every stage",
    sub:   "From solo founders to enterprise engineering orgs.",
    items: [
      {
        tag:   "Startups",
        title: "Ship your MVP fast",
        desc:  "Move fast without breaking things. Go from idea to live product in days, not weeks.",
      },
      {
        tag:   "Scale-ups",
        title: "Grow without limits",
        desc:  "Grow confidently from 100 users to 100 million. No painful migrations, no capacity surprises.",
      },
      {
        tag:   "E-commerce",
        title: "Never miss a sale",
        desc:  "Handle flash sales and seasonal peaks automatically. Your store stays up when it matters most.",
      },
      {
        tag:   "Enterprise",
        title: "Control at scale",
        desc:  "SSO, audit logs, RBAC, and compliance tools built in. Run multiple teams on one platform.",
      },
    ],
  },

  /* ── Testimonials ────────────────────────────────────────────── */
  testimonials: {
    label: "What people say",
    title: "Teams love building on Launchpad",
    items: [
      {
        quote:   "We cut our deployment time from 45 minutes to under a minute. The team is shipping twice as fast and morale has never been higher.",
        name:    "Jordan Rivera",
        role:    "VP of Engineering",
        company: "Acme Corp",
        avatar:  { initials: "JR", bg: "#1d9bf0" },
      },
      {
        quote:   "Launchpad paid for itself in the first week. We consolidated three separate tools and cut our infrastructure bill by 60%.",
        name:    "Taylor Kim",
        role:    "CTO",
        company: "Globex",
        avatar:  { initials: "TK", bg: "#00ba7c" },
      },
      {
        quote:   "Preview environments are a game changer. Design reviews went from painful Zoom calls to instant live links everyone can click.",
        name:    "Morgan Blake",
        role:    "Head of Product",
        company: "Initech",
        avatar:  { initials: "MB", bg: "#ffd700" },
      },
    ],
  },

  /* ── Pricing ─────────────────────────────────────────────────── */
  pricing: {
    label: "Pricing",
    title: "Simple, transparent pricing",
    sub:   "Start free. Upgrade when you're ready. No hidden fees.",
    plans: [
      {
        name:      "Basic",
        price:     "9",
        period:    "/month",
        desc:      "Perfect for side projects and solo builders.",
        isPopular: false,
        cta:       { label: "Get started", href: "#get-started" },
        features:  [
          "Up to 3 projects",
          "100 GB bandwidth / mo",
          "Shared compute",
          "Community support",
          "Automatic SSL",
        ],
      },
      {
        name:        "Pro",
        price:       "29",
        period:      "/month",
        desc:        "For growing teams that need reliability and speed.",
        isPopular:   true,
        popularLabel:"Most Popular",
        cta:         { label: "Start free trial", href: "#get-started" },
        features:    [
          "Unlimited projects",
          "1 TB bandwidth / mo",
          "Dedicated compute",
          "Priority support (4 h SLA)",
          "Custom domains",
          "Preview environments",
          "Team seats (up to 15)",
        ],
      },
      {
        name:      "Enterprise",
        price:     "Custom",
        period:    "",
        desc:      "Custom SLAs, compliance, and enterprise controls.",
        isPopular: false,
        cta:       { label: "Talk to sales", href: "#get-started" },
        features:  [
          "Everything in Pro",
          "SSO / SAML",
          "SOC 2 compliance docs",
          "99.99% uptime SLA",
          "Dedicated support channel",
          "Custom contracts",
        ],
      },
    ],
  },

  /* ── FAQ ─────────────────────────────────────────────────────── */
  faq: {
    label: "FAQ",
    title: "Frequently asked questions",
    items: [
      {
        q: "Do I need a credit card to sign up?",
        a: "No. Our Basic plan is completely free with no credit card required. You only need payment details when upgrading to a paid plan.",
      },
      {
        q: "How does billing work?",
        a: "We bill monthly. Plans are charged at the start of each billing cycle. You can upgrade, downgrade, or cancel at any time — no long-term contracts.",
      },
      {
        q: "Can I migrate from my current provider?",
        a: "Yes. We offer a guided migration path from all major platforms. Our support team can assist with zero-downtime migrations at no extra cost.",
      },
      {
        q: "What support options do you offer?",
        a: "Basic users have access to community forums and documentation. Pro users get priority email support with a 4-hour response SLA. Enterprise users get a dedicated Slack channel.",
      },
      {
        q: "Is my data secure?",
        a: "Yes. We are SOC 2 Type II certified and GDPR compliant. All data is encrypted at rest and in transit, and your workloads are fully isolated.",
      },
      {
        q: "What happens if I exceed my plan limits?",
        a: "We notify you before you hit your limits. Overages are billed at transparent per-unit rates — we never throttle or take your application offline without warning.",
      },
    ],
  },

  /* ── Final CTA + Lead capture form ───────────────────────────── */
  cta: {
    label: "Get started",
    title: "Ready to scale faster?",
    sub:   "Join 500,000+ teams already building on Launchpad. Set up in minutes.",
    form: {
      /* Mode: "redirect" | "mailto" | "webhook" */
      mode: "redirect",

      /* "redirect" — sends user to any URL (Tally, Typeform, Google Form…) */
      redirect: {
        url: "#",   // [YOUR_FORM_URL] e.g. https://tally.so/r/xxxx
      },

      /* "mailto" — opens the user's email client */
      mailto: {
        to:      "hello@yourdomain.com",   // [YOUR_EMAIL]
        subject: "New lead from landing page",
      },

      /* "webhook" — POSTs { name, company, email } JSON to your endpoint */
      webhook: {
        url:        "https://hooks.yourdomain.com/lead",   // [YOUR_WEBHOOK_URL]
        successMsg: "You're on the list! We'll be in touch shortly.",
        errorMsg:   "Something went wrong. Please try again or email us directly.",
      },

      showName:    true,
      showCompany: false,
      submitLabel: "Get started free",
      privacyNote: "No spam. Unsubscribe any time.",
    },
  },

  /* ── Footer ──────────────────────────────────────────────────── */
  footer: {
    brandDesc: "The deployment platform built for teams who move fast and break nothing.",
    columns: [
      {
        title: "Product",
        links: [
          { label: "Features",  href: "#features"    },
          { label: "Pricing",   href: "#pricing-top" },
          { label: "Changelog", href: "#"            },
          { label: "Roadmap",   href: "#"            },
        ],
      },
      {
        title: "Company",
        links: [
          { label: "About",   href: "#" },
          { label: "Blog",    href: "#" },
          { label: "Careers", href: "#" },
          { label: "Press",   href: "#" },
        ],
      },
      {
        title: "Legal",
        links: [
          { label: "Privacy Policy",   href: "#" },
          { label: "Terms of Service", href: "#" },
          { label: "Cookie Policy",    href: "#" },
          { label: "Security",         href: "#" },
        ],
      },
    ],
    socials: [
      { label: "Twitter",  href: "#" },
      { label: "GitHub",   href: "#" },
      { label: "LinkedIn", href: "#" },
    ],
  },
};


/* ================================================================
   HELPERS
   ================================================================ */

function clamp(n, lo, hi) { return Math.min(hi, Math.max(lo, n)); }


/* ================================================================
   THEME
   ================================================================ */
function initTheme() {
  document.documentElement.setAttribute("data-theme", CONFIG.theme);
  updateThemeToggleLabel();
}

function toggleTheme() {
  const cur = document.documentElement.getAttribute("data-theme");
  const next = cur === "dark" ? "light" : "dark";
  document.documentElement.setAttribute("data-theme", next);
  updateThemeToggleLabel();
}

function updateThemeToggleLabel() {
  const btn = document.getElementById("themeToggle");
  if (!btn) return;
  const isDark = document.documentElement.getAttribute("data-theme") === "dark";
  btn.textContent = isDark ? "☀" : "☾";
  btn.setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
}


/* ================================================================
   META / SEO
   ================================================================ */
function applyMeta() {
  const m = CONFIG.meta;
  document.title = m.title;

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

  setMeta("description",    m.description);
  setMeta("theme-color",    m.themeColor);
  setMeta("og:title",       m.title,       true);
  setMeta("og:description", m.description, true);
  setMeta("og:image",       m.ogImage,     true);
  setMeta("og:type",        "website",     true);
  setMeta("twitter:card",        "summary_large_image");
  setMeta("twitter:title",       m.title);
  setMeta("twitter:description", m.description);
}


/* ================================================================
   NAV
   ================================================================ */
function buildNav() {
  const nav = document.getElementById("site-nav");
  if (!nav) return;

  const linksHtml = CONFIG.nav.links
    .map(l => `<a href="${l.href}">${l.label}</a>`)
    .join("");

  nav.innerHTML = `
    <div class="container">
      <div class="nav__inner">
        <a href="#" class="nav__logo" aria-label="${CONFIG.brand.name} home">
          ${CONFIG.brand.name}<span class="nav__logo-dot">${CONFIG.brand.dot}</span>
        </a>
        <nav class="nav__links" aria-label="Primary navigation">
          ${linksHtml}
        </nav>
        <div class="nav__actions">
          <button class="theme-toggle" id="themeToggle" title="Toggle theme">☀</button>
          <a href="${CONFIG.nav.ctaHref}" class="btn btn--primary btn--sm">${CONFIG.nav.ctaLabel}</a>
          <button
            class="nav__hamburger"
            id="hamburger"
            aria-expanded="false"
            aria-label="Open navigation menu"
            aria-controls="mobileMenu"
          >
            <span></span><span></span><span></span>
          </button>
        </div>
      </div>
    </div>
    <div class="nav__mobile" id="mobileMenu" role="dialog" aria-label="Mobile navigation">
      ${linksHtml}
      <a href="${CONFIG.nav.ctaHref}" class="btn btn--primary" style="margin-top:8px">${CONFIG.nav.ctaLabel}</a>
    </div>
  `;

  document.getElementById("themeToggle").addEventListener("click", toggleTheme);
  updateThemeToggleLabel();

  const hamburger = document.getElementById("hamburger");
  const mobileMenu = document.getElementById("mobileMenu");

  hamburger.addEventListener("click", () => {
    const open = mobileMenu.classList.toggle("open");
    hamburger.setAttribute("aria-expanded", open);
  });

  mobileMenu.querySelectorAll("a").forEach(a => {
    a.addEventListener("click", () => {
      mobileMenu.classList.remove("open");
      hamburger.setAttribute("aria-expanded", "false");
    });
  });
}


/* ================================================================
   HERO
   ================================================================ */
function buildHero() {
  const section = document.getElementById("hero");
  if (!section) return;
  const h = CONFIG.hero;

  section.innerHTML = `
    <div class="hero__dots" aria-hidden="true"></div>
    <div class="container">
      <div class="hero__content">
        ${h.eyebrow ? `
          <div class="hero__eyebrow">${h.eyebrow}</div>
        ` : ""}
        <h1 class="hero__title">${h.title}</h1>
        <p class="hero__sub">${h.sub}</p>
        <div class="hero__ctas">
          <a href="${h.primaryCta.href}"   class="btn btn--primary btn--lg">${h.primaryCta.label}</a>
          <a href="${h.secondaryCta.href}" class="btn btn--secondary btn--lg">${h.secondaryCta.label}</a>
        </div>
        ${h.note ? `<p class="hero__note">${h.note}</p>` : ""}
      </div>
    </div>
  `;
}


/* ================================================================
   HIGHLIGHTS
   ================================================================ */
function buildHighlights() {
  if (!CONFIG.sections.highlights) return;
  const section = document.getElementById("highlights");
  if (!section) return;

  section.innerHTML = `
    <div class="container">
      <div class="highlights__grid">
        ${CONFIG.highlights.map((h, i) => `
          <div class="highlight-item reveal reveal-d${clamp(i + 1, 1, 4)}">
            <div class="highlight-item__number" data-target="${h.number}">${h.number}</div>
            <div class="highlight-item__label">${h.label}</div>
          </div>
        `).join("")}
      </div>
    </div>
  `;
}


/* ================================================================
   LOGOS STRIP
   ================================================================ */
function buildLogos() {
  if (!CONFIG.sections.logos) return;
  const section = document.getElementById("logos");
  if (!section) return;

  const itemsHtml = CONFIG.logos.items
    .map(name => `<span class="logos__item">${name}</span>`)
    .join("");

  section.innerHTML = `
    <div class="container">
      <p class="logos__label">${CONFIG.logos.label}</p>
    </div>
    <div class="logos__track" aria-hidden="true">
      <div class="logos__row">${itemsHtml}</div>
      <div class="logos__row">${itemsHtml}</div>
    </div>
  `;
}


/* ================================================================
   PRICING TABLE (reused twice)
   ================================================================ */
function buildPricingHtml() {
  const p = CONFIG.pricing;

  const plansHtml = p.plans.map(plan => {
    const isCustom = plan.price === "Custom";
    const featuresHtml = plan.features.map(f => `
      <li class="pricing-card__feature">
        <span class="check" aria-hidden="true">✓</span>
        <span>${f}</span>
      </li>
    `).join("");

    return `
      <div class="pricing-card ${plan.isPopular ? "pricing-card--popular" : ""}">
        ${plan.isPopular && plan.popularLabel
          ? `<div class="pricing-card__badge">${plan.popularLabel}</div>`
          : ""}
        <div class="pricing-card__name">${plan.name}</div>
        <div class="pricing-card__price">
          ${isCustom
            ? `<span class="pricing-card__custom">Custom</span>`
            : `<span class="pricing-card__currency">$</span>
               <span class="pricing-card__amount">${plan.price}</span>
               <span class="pricing-card__period">${plan.period}</span>`
          }
        </div>
        <p class="pricing-card__desc">${plan.desc}</p>
        <ul class="pricing-card__features">${featuresHtml}</ul>
        <a
          href="${plan.cta.href}"
          class="btn btn--secondary pricing-card__cta ${plan.isPopular ? "btn--primary" : ""}"
        >${plan.cta.label}</a>
      </div>
    `;
  }).join("");

  return `
    <div class="section-header section-header--center reveal">
      <div class="section-label">${p.label}</div>
      <h2 class="section-title">${p.title}</h2>
      <p class="section-sub">${p.sub}</p>
    </div>
    <div class="pricing-grid">${plansHtml}</div>
  `;
}

function buildPricingTop() {
  if (!CONFIG.sections.pricingTop) return;
  const section = document.getElementById("pricing-top");
  if (!section) return;
  section.innerHTML = `<div class="container">${buildPricingHtml()}</div>`;
}

function buildPricingBot() {
  if (!CONFIG.sections.pricingBot) return;
  const section = document.getElementById("pricing-bot");
  if (!section) return;
  section.innerHTML = `<div class="container">${buildPricingHtml()}</div>`;
}


/* ================================================================
   FEATURES
   ================================================================ */
function buildFeatures() {
  if (!CONFIG.sections.features) return;
  const section = document.getElementById("features");
  if (!section) return;
  const f = CONFIG.features;

  section.innerHTML = `
    <div class="container">
      <div class="section-header reveal">
        <div class="section-label">${f.label}</div>
        <h2 class="section-title">${f.title}</h2>
        <p class="section-sub">${f.sub}</p>
      </div>
      <div class="features-grid">
        ${f.items.map((item, i) => `
          <div class="feature-card reveal reveal-d${clamp((i % 3) + 1, 1, 4)}">
            <div class="feature-card__number">0${i + 1}</div>
            <div class="feature-card__title">${item.title}</div>
            <p class="feature-card__desc">${item.desc}</p>
          </div>
        `).join("")}
      </div>
    </div>
  `;
}


/* ================================================================
   USE CASES
   ================================================================ */
function buildUseCases() {
  if (!CONFIG.sections.useCases) return;
  const section = document.getElementById("use-cases");
  if (!section) return;
  const uc = CONFIG.useCases;

  section.innerHTML = `
    <div class="container">
      <div class="section-header section-header--center reveal">
        <div class="section-label">${uc.label}</div>
        <h2 class="section-title">${uc.title}</h2>
        <p class="section-sub">${uc.sub}</p>
      </div>
      <div class="usecases-grid">
        ${uc.items.map((item, i) => `
          <div class="usecase-card reveal reveal-d${clamp(i + 1, 1, 4)}">
            <div class="usecase-card__tag">${item.tag}</div>
            <div class="usecase-card__title">${item.title}</div>
            <p class="usecase-card__desc">${item.desc}</p>
          </div>
        `).join("")}
      </div>
    </div>
  `;
}


/* ================================================================
   TESTIMONIALS
   ================================================================ */
function buildTestimonials() {
  if (!CONFIG.sections.testimonials) return;
  const section = document.getElementById("testimonials");
  if (!section) return;
  const t = CONFIG.testimonials;

  section.innerHTML = `
    <div class="container">
      <div class="section-header section-header--center reveal">
        <div class="section-label">${t.label}</div>
        <h2 class="section-title">${t.title}</h2>
      </div>
      <div class="testimonials-grid">
        ${t.items.map((item, i) => `
          <div class="t-card reveal reveal-d${clamp(i + 1, 1, 4)}">
            <p class="t-card__quote">${item.quote}</p>
            <div class="t-card__author">
              <div
                class="t-card__avatar"
                style="background:${item.avatar.bg}"
                aria-hidden="true"
              >${item.avatar.initials}</div>
              <div>
                <div class="t-card__name">${item.name}</div>
                <div class="t-card__role">${item.role}, ${item.company}</div>
              </div>
            </div>
          </div>
        `).join("")}
      </div>
    </div>
  `;
}


/* ================================================================
   FAQ
   ================================================================ */
function buildFaq() {
  if (!CONFIG.sections.faq) return;
  const section = document.getElementById("faq");
  if (!section) return;
  const f = CONFIG.faq;

  const itemsHtml = f.items.map((item, i) => `
    <div class="faq-item" id="faq-item-${i}">
      <button
        class="faq-item__btn"
        aria-expanded="false"
        aria-controls="faq-body-${i}"
        id="faq-btn-${i}"
      >
        <span>${item.q}</span>
        <span class="faq-item__indicator" aria-hidden="true">+</span>
      </button>
      <div
        class="faq-item__body"
        id="faq-body-${i}"
        role="region"
        aria-labelledby="faq-btn-${i}"
      >
        <p>${item.a}</p>
      </div>
    </div>
  `).join("");

  section.innerHTML = `
    <div class="container">
      <div class="section-header section-header--center reveal">
        <div class="section-label">${f.label}</div>
        <h2 class="section-title">${f.title}</h2>
      </div>
      <div class="faq-list reveal">${itemsHtml}</div>
    </div>
  `;

  section.querySelectorAll(".faq-item__btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const item = btn.closest(".faq-item");
      const isOpen = item.classList.contains("open");
      /* Close all */
      section.querySelectorAll(".faq-item").forEach(el => {
        el.classList.remove("open");
        el.querySelector(".faq-item__btn").setAttribute("aria-expanded", "false");
      });
      /* Toggle clicked */
      if (!isOpen) {
        item.classList.add("open");
        btn.setAttribute("aria-expanded", "true");
      }
    });
  });
}


/* ================================================================
   FINAL CTA + LEAD CAPTURE FORM
   ================================================================ */
function buildCta() {
  const section = document.getElementById("get-started");
  if (!section) return;
  const c = CONFIG.cta;
  const fm = c.form;

  const nameField = fm.showName ? `
    <div class="lead-form__group">
      <label for="lead-name">Your name</label>
      <input
        type="text" id="lead-name" name="name"
        placeholder="Jane Smith" autocomplete="name"
      >
    </div>
  ` : "";

  const companyField = fm.showCompany ? `
    <div class="lead-form__group">
      <label for="lead-company">Company</label>
      <input
        type="text" id="lead-company" name="company"
        placeholder="Acme Corp" autocomplete="organization"
      >
    </div>
  ` : "";

  section.innerHTML = `
    <div class="container">
      <div class="cta-section__label">${c.label}</div>
      <h2 class="cta-section__title">${c.title}</h2>
      <p class="cta-section__sub">${c.sub}</p>
      <form class="lead-form" id="leadForm" novalidate>
        <div class="lead-form__fields">
          ${nameField}
          ${companyField}
          <div class="lead-form__group">
            <label for="lead-email">Work email <span aria-hidden="true">*</span></label>
            <input
              type="email" id="lead-email" name="email"
              placeholder="you@company.com" required autocomplete="email"
            >
          </div>
        </div>
        <button type="submit" class="btn btn--primary lead-form__submit" id="leadSubmit">
          ${fm.submitLabel}
        </button>
        <div
          class="lead-form__status"
          id="leadStatus"
          aria-live="polite"
          role="status"
        ></div>
        <p class="lead-form__note">${fm.privacyNote}</p>
      </form>
    </div>
  `;

  document.getElementById("leadForm").addEventListener("submit", e => {
    e.preventDefault();
    submitForm(e.target);
  });
}

function submitForm(form) {
  const fm      = CONFIG.cta.form;
  const email   = (form.elements["email"]?.value  || "").trim();
  const name    = (form.elements["name"]?.value   || "").trim();
  const company = (form.elements["company"]?.value|| "").trim();
  const status  = document.getElementById("leadStatus");
  const submit  = document.getElementById("leadSubmit");
  const emailEl = form.elements["email"];

  /* Validate email */
  const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  emailEl.classList.toggle("input-error", !valid);
  if (!valid) {
    status.className = "lead-form__status lead-form__status--error";
    status.textContent = "Please enter a valid email address.";
    emailEl.focus();
    return;
  }
  status.textContent = "";
  status.className = "lead-form__status";

  if (fm.mode === "redirect") {
    window.location.href = fm.redirect.url;
    return;
  }

  if (fm.mode === "mailto") {
    const body = encodeURIComponent(
      `Name: ${name || "N/A"}\nCompany: ${company || "N/A"}\nEmail: ${email}`
    );
    window.location.href =
      `mailto:${fm.mailto.to}?subject=${encodeURIComponent(fm.mailto.subject)}&body=${body}`;
    return;
  }

  if (fm.mode === "webhook") {
    submit.disabled = true;
    submit.textContent = "Submitting…";
    fetch(fm.webhook.url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, company, email }),
    })
      .then(res => {
        if (!res.ok) throw new Error("Non-2xx");
        status.className = "lead-form__status lead-form__status--success";
        status.textContent = fm.webhook.successMsg;
        form.reset();
      })
      .catch(() => {
        status.className = "lead-form__status lead-form__status--error";
        status.textContent = fm.webhook.errorMsg;
      })
      .finally(() => {
        submit.disabled = false;
        submit.textContent = fm.submitLabel;
      });
  }
}


/* ================================================================
   FOOTER
   ================================================================ */
function buildFooter() {
  const footer = document.getElementById("site-footer");
  if (!footer) return;
  const f = CONFIG.footer;

  const colsHtml = f.columns.map(col => `
    <div>
      <div class="footer__col-title">${col.title}</div>
      <ul class="footer__col-links">
        ${col.links.map(l => `<li><a href="${l.href}">${l.label}</a></li>`).join("")}
      </ul>
    </div>
  `).join("");

  const socialsHtml = f.socials.map(s =>
    `<a href="${s.href}" class="footer__social" rel="noopener noreferrer" target="_blank">${s.label}</a>`
  ).join("");

  const bottomLinks = f.columns.flatMap(c => c.links).slice(0, 4).map(l =>
    `<a href="${l.href}">${l.label}</a>`
  ).join("");

  footer.innerHTML = `
    <div class="container">
      <div class="footer__grid">
        <div>
          <div class="footer__brand-logo">
            ${CONFIG.brand.name}<span class="footer__brand-dot">${CONFIG.brand.dot}</span>
          </div>
          <p class="footer__brand-desc">${f.brandDesc}</p>
          <div class="footer__socials">${socialsHtml}</div>
        </div>
        ${colsHtml}
      </div>
      <div class="footer__bottom">
        <span class="footer__copy">
          © ${new Date().getFullYear()} ${CONFIG.brand.name}. All rights reserved.
        </span>
        <div class="footer__bottom-links">${bottomLinks}</div>
      </div>
    </div>
  `;
}


/* ================================================================
   SCROLL REVEAL  (IntersectionObserver)
   ================================================================ */
function initReveal() {
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.07, rootMargin: "0px 0px -40px 0px" });

  document.querySelectorAll(".reveal").forEach(el => io.observe(el));
}


/* ================================================================
   COUNT-UP ANIMATION for highlight numbers
   ================================================================ */
function initCountUp() {
  const els = document.querySelectorAll(".highlight-item__number[data-target]");
  if (!els.length) return;

  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const raw = el.dataset.target;
      const match = raw.match(/^([\d,.]+)/);
      if (!match) return;
      const numStr = match[1].replace(/,/g, "");
      const num = parseFloat(numStr);
      const suffix = raw.slice(match[1].length);
      const isFloat = numStr.includes(".");
      const decimals = isFloat ? numStr.split(".")[1].length : 0;
      const duration = 1200;
      const start = performance.now();

      const step = (now) => {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const cur = num * eased;
        el.textContent = (isFloat
          ? cur.toFixed(decimals)
          : Math.round(cur).toLocaleString()
        ) + suffix;
        if (progress < 1) requestAnimationFrame(step);
        else el.textContent = raw;
      };
      requestAnimationFrame(step);
      io.unobserve(el);
    });
  }, { threshold: 0.5 });

  els.forEach(el => io.observe(el));
}


/* ================================================================
   SMOOTH SCROLL for anchor links
   ================================================================ */
function initSmoothScroll() {
  document.addEventListener("click", e => {
    const a = e.target.closest("a[href^='#']");
    if (!a) return;
    const id = a.getAttribute("href").slice(1);
    if (!id) return;
    const target = document.getElementById(id);
    if (!target) return;
    e.preventDefault();
    const navH = parseInt(
      getComputedStyle(document.documentElement)
        .getPropertyValue("--nav-height") || "60"
    );
    const top = target.getBoundingClientRect().top + window.scrollY - navH - 8;
    window.scrollTo({ top, behavior: "smooth" });
  });
}


/* ================================================================
   BOOT
   ================================================================ */
document.addEventListener("DOMContentLoaded", () => {
  initTheme();
  applyMeta();
  buildNav();
  buildHero();
  buildHighlights();
  buildLogos();
  buildPricingTop();
  buildFeatures();
  buildUseCases();
  buildTestimonials();
  buildPricingBot();
  buildFaq();
  buildCta();
  buildFooter();

  requestAnimationFrame(() => {
    initReveal();
    initCountUp();
  });
  initSmoothScroll();
});

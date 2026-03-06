/* ================================================================
   LAUNCH TEMPLATE — main.js
   ================================================================
   HOW TO CUSTOMIZE:
   1. Edit the CONFIG object below — all content lives here.
   2. Adjust CSS variables in assets/style.css :root to change colors.
   3. Upload the whole folder to any static hosting bucket.

   ITALIC / EMPHASIS SYNTAX:
   Wrap words with *asterisks* in any headline string.
   They become <em class="gradient-text"> at render time.
   Example: "Build *faster*, scale *smarter*."
   ================================================================ */

const CONFIG = {

  /* ── Sections: set false to hide any section ─────────────────── */
  sections: {
    stats:          true,
    problemSolution:true,
    features:       true,
    useCases:       true,
    logos:          true,
    testimonials:   true,
    pricing:        true,
    faq:            true,
  },

  /* ── Theme: "light" | "dark" | "system" ──────────────────────── */
  theme: "system",

  /* ── Brand ───────────────────────────────────────────────────── */
  brand: {
    name:    "Launchpad",   // [YOUR_BRAND_NAME]
    dot:     ".",           // Accent character after name
    tagline: "Ship smarter.",
  },

  /* ── SEO / Meta ──────────────────────────────────────────────── */
  meta: {
    title:       "Launchpad — Financial infrastructure to grow your revenue",
    description: "Launchpad gives modern teams the tools to move fast, stay secure, and scale without limits.",
    ogImage:     "./assets/images/og.svg",
    themeColor:  "#635bff",
    twitterCard: "summary_large_image",
  },

  /* ── Nav ─────────────────────────────────────────────────────── */
  nav: {
    links: [
      { label: "Features",     href: "#features"      },
      { label: "Pricing",      href: "#pricing"       },
      { label: "Use Cases",    href: "#use-cases"     },
      { label: "FAQ",          href: "#faq"           },
    ],
    ctaLabel: "Get started free",
    ctaHref:  "#get-started",
  },

  /* ── Hero ────────────────────────────────────────────────────── */
  hero: {
    badge:      "New — v2.0 is now live",   // set null to hide
    headline:   "*Financial infrastructure* to grow your revenue.",
    subheadline:"Launchpad handles the complexity so your team can focus on building. Payments, billing, and revenue ops — unified.",
    primaryCta:   { label: "Start for free →",  href: "#get-started" },
    secondaryCta: { label: "See how it works",  href: "#features"    },
    ctaNote:    "No credit card required · Free plan available",
  },

  /* ── Stats bar ───────────────────────────────────────────────── */
  stats: [
    { number: "99.99%", label: "Uptime SLA"       },
    { number: "10M+",   label: "API calls / day"  },
    { number: "150+",   label: "Countries"         },
    { number: "$1B+",   label: "Processed"         },
  ],

  /* ── Problem → Solution ──────────────────────────────────────── */
  problemSolution: {
    problem: {
      label: "The old way",
      title: "Stitching tools together is killing your velocity",
      items: [
        "Weeks of integration work before you ship a single feature",
        "Surprise bills and unpredictable infrastructure costs",
        "Scaling bottlenecks at the worst possible moment",
        "Context-switching between a dozen disconnected dashboards",
        "Fragile deployments that wake you up at 3 am",
      ],
    },
    solution: {
      label: "The Launchpad way",
      title: "One platform. Everything you need, nothing you don't.",
      items: [
        "Integrate once with a clean API and go live in hours",
        "Transparent usage-based pricing — pay for exactly what you use",
        "Auto-scaling that handles any traffic spike effortlessly",
        "Unified dashboard: logs, metrics, billing — all in one place",
        "99.99% uptime SLA backed by redundant global infrastructure",
      ],
    },
  },

  /* ── Features (Bento grid) ───────────────────────────────────── */
  features: {
    kicker:   "Features",
    headline: "Everything you need to *ship with confidence*",
    sub:      "Purpose-built for modern engineering teams who care about reliability, speed, and developer experience.",
    items: [
      {
        size:   "wide",           // "wide" | "narrow" | "half" | "third" | "full"
        gradient: "gradient-1",   // "" | "gradient-1" | "gradient-2" | "gradient-3"
        kicker: "Core",
        title:  "Deploy in seconds",
        desc:   "Push to your git branch and your changes are live in under 30 seconds. Zero-downtime blue-green deployments by default. Roll back with one click if anything goes wrong.",
        tag:    "Zero-downtime deploys",
        visual: "git push origin main → ✓ Live in 28s",
      },
      {
        size:   "narrow",
        gradient: "",
        kicker: "Security",
        title:  "Secure by default",
        desc:   "Automatic TLS, secret management, and role-based access control — all out of the box. SOC 2 Type II certified.",
        tag:    "SOC 2 certified",
        visual: "",
      },
      {
        size:   "third",
        gradient: "gradient-2",
        kicker: "Scale",
        title:  "Auto scaling",
        desc:   "Handle any traffic spike automatically. Scale to zero when idle, to thousands when you need it.",
        tag:    "Elastic compute",
        visual: "",
      },
      {
        size:   "third",
        gradient: "",
        kicker: "Observability",
        title:  "Built-in monitoring",
        desc:   "Logs, metrics, and distributed traces in one place. Get alerted before your users notice a problem.",
        tag:    "Full-stack visibility",
        visual: "",
      },
      {
        size:   "third",
        gradient: "gradient-3",
        kicker: "Dev Experience",
        title:  "Preview environments",
        desc:   "Every pull request gets a live environment. Share instant links with stakeholders before merging.",
        tag:    "Per-PR previews",
        visual: "",
      },
      {
        size:   "half",
        gradient: "",
        kicker: "Network",
        title:  "Global edge delivery",
        desc:   "Serve users from 50+ edge locations worldwide. Sub-100 ms response times on every continent.",
        tag:    "50+ PoPs",
        visual: "",
      },
    ],
  },

  /* ── Use Cases ───────────────────────────────────────────────── */
  useCases: {
    kicker:   "Use cases",
    headline: "Built for teams at every stage",
    sub:      "From solo founders to enterprise engineering orgs — Launchpad adapts to how you work.",
    items: [
      {
        title: "Startups",
        desc:  "Move fast without breaking things. Ship your MVP in days, not weeks, with zero infrastructure overhead.",
      },
      {
        title: "Scale-ups",
        desc:  "Grow confidently from 100 users to 100 million. No painful migrations, no surprise capacity limits.",
      },
      {
        title: "E-commerce",
        desc:  "Handle flash sales and holiday peaks automatically. Never lose a sale to a downed server again.",
      },
      {
        title: "SaaS teams",
        desc:  "Manage multiple environments, tenants, and release tracks with full audit trails and RBAC.",
      },
    ],
  },

  /* ── Customer logos strip ────────────────────────────────────── */
  logos: {
    label: "Trusted by teams at",
    items: ["Acme Corp", "Globex", "Initech", "Umbrella Co.", "Hooli", "Pied Piper", "Vandelay Industries"],
  },

  /* ── Testimonials ────────────────────────────────────────────── */
  testimonials: {
    kicker:   "Social proof",
    headline: "Loved by the teams who ship fast",
    items: [
      {
        stars: 5,
        quote: "We cut deployment time from 45 minutes to under a minute. The team is shipping twice as fast and morale has never been higher.",
        name:  "Jordan Rivera",
        role:  "VP of Engineering",
        company: "Acme Corp",
        avatar:  { initials: "JR", bg: "#635bff" },
      },
      {
        stars: 5,
        quote: "Launchpad paid for itself in the first week. We consolidated three separate tools and cut our infra bill by 60%.",
        name:  "Taylor Kim",
        role:  "CTO",
        company: "Globex",
        avatar:  { initials: "TK", bg: "#00d4aa" },
      },
      {
        stars: 5,
        quote: "Preview environments are a game changer. Design reviews went from painful Zoom calls to instant live links.",
        name:  "Morgan Blake",
        role:  "Head of Product",
        company: "Initech",
        avatar:  { initials: "MB", bg: "#a855f7" },
      },
    ],
  },

  /* ── Pricing ─────────────────────────────────────────────────── */
  pricing: {
    kicker:   "Pricing",
    headline: "Simple, *transparent* pricing",
    sub:      "Start free. Upgrade when you're ready. No hidden fees, no surprise bills.",
    plans: [
      {
        name:      "Starter",
        desc:      "For side projects and solo builders.",
        price:     "0",
        period:    "/mo",
        cta:       { label: "Start for free", href: "#get-started" },
        isPopular: false,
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
        desc:        "For growing teams that need reliability.",
        price:       "49",
        period:      "/mo",
        cta:         { label: "Start 14-day trial", href: "#get-started" },
        isPopular:   true,
        popularLabel:"Most Popular",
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
        desc:      "Custom SLAs, compliance, and controls.",
        price:     "Custom",
        period:    "",
        cta:       { label: "Talk to sales", href: "#get-started" },
        isPopular: false,
        features:  [
          "Everything in Pro",
          "SSO / SAML",
          "SOC 2 compliance docs",
          "99.99% uptime SLA",
          "Dedicated support channel",
          "Custom contracts & invoicing",
        ],
      },
    ],
  },

  /* ── FAQ ─────────────────────────────────────────────────────── */
  faq: {
    kicker:   "FAQ",
    headline: "Frequently asked questions",
    items: [
      {
        q: "Do I need a credit card to sign up?",
        a: "No. Our Starter plan is completely free with no credit card required. You only need payment details when upgrading to a paid plan.",
      },
      {
        q: "How does billing work?",
        a: "We bill monthly. Pro plans are charged at the start of each billing cycle. You can upgrade, downgrade, or cancel at any time — no long-term contracts.",
      },
      {
        q: "Can I migrate from my current provider?",
        a: "Yes. We offer a guided migration path from all major platforms. Our support team can assist with zero-downtime migrations.",
      },
      {
        q: "What support do you offer?",
        a: "Starter users have access to our community forum and documentation. Pro users get priority email support with a 4-hour response SLA. Enterprise users get a dedicated Slack channel.",
      },
      {
        q: "Is my data secure?",
        a: "Yes. We are SOC 2 Type II certified and GDPR compliant. All data is encrypted at rest and in transit. Your code and data are fully isolated from other customers.",
      },
      {
        q: "What happens if I exceed my bandwidth limit?",
        a: "We notify you before you hit your limit. Overages are billed at a transparent per-GB rate — we never throttle your app or take it offline without warning.",
      },
    ],
  },

  /* ── Lead capture form ───────────────────────────────────────── */
  cta: {
    kicker:     "Get started",
    headline:   "Ready to ship *faster*?",
    sub:        "Join 10,000+ teams already building on Launchpad. Set up in minutes.",
    form: {
      /* Mode: "mailto" | "redirect" | "webhook" */
      mode: "redirect",

      /* "mailto" — opens user's email client */
      mailto: {
        to:      "hello@yourdomain.com",   // [YOUR_EMAIL]
        subject: "New lead from Launchpad landing page",
      },

      /* "redirect" — sends user to any URL (Tally, Typeform, Google Form…) */
      redirect: {
        url: "#",   // [YOUR_FORM_URL]
      },

      /* "webhook" — POSTs { name, company, email } JSON to your endpoint */
      webhook: {
        url:        "https://hooks.yourdomain.com/lead",   // [YOUR_WEBHOOK_URL]
        successMsg: "You're on the list! We'll be in touch shortly.",
        errorMsg:   "Something went wrong. Please try again or email us directly.",
      },

      showName:    true,
      showCompany: false,
      submitLabel: "Get started — it's free",
      privacyNote: "No spam, ever. Unsubscribe any time.",
    },
  },

  /* ── Footer ──────────────────────────────────────────────────── */
  footer: {
    brandDesc: "The deployment platform built for teams who move fast and break nothing.",
    columns: [
      {
        title: "Product",
        links: [
          { label: "Features",  href: "#features" },
          { label: "Pricing",   href: "#pricing"  },
          { label: "Changelog", href: "#"         },
          { label: "Roadmap",   href: "#"         },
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
      { label: "Twitter", href: "#" },
      { label: "GitHub",  href: "#" },
      { label: "LinkedIn",href: "#" },
    ],
  },
};


/* ================================================================
   HELPERS
   ================================================================ */

/** Parse *word* → <em class="gradient-text">word</em> */
function parseEmphasis(str) {
  if (!str) return "";
  return str.replace(/\*([^*]+)\*/g, '<em class="gradient-text">$1</em>');
}

/** Clamp a number between lo and hi */
function clamp(n, lo, hi) { return Math.min(hi, Math.max(lo, n)); }

/** Build an element with optional class + inner HTML */
function el(tag, cls, html) {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (html !== undefined) e.innerHTML = html;
  return e;
}


/* ================================================================
   THEME
   ================================================================ */
function initTheme() {
  let theme = CONFIG.theme;
  if (theme === "system") {
    theme = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }
  document.documentElement.setAttribute("data-theme", theme);
  return theme;
}

function toggleTheme() {
  const cur = document.documentElement.getAttribute("data-theme");
  document.documentElement.setAttribute("data-theme", cur === "dark" ? "light" : "dark");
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
    if (!tag) { tag = document.createElement("meta"); tag.setAttribute(attr, key); document.head.appendChild(tag); }
    tag.setAttribute("content", val);
  }

  setMeta("description", m.description);
  setMeta("theme-color", m.themeColor);
  setMeta("og:title",       m.title,       true);
  setMeta("og:description", m.description, true);
  setMeta("og:image",       m.ogImage,     true);
  setMeta("og:type",        "website",     true);
  setMeta("twitter:card",       m.twitterCard);
  setMeta("twitter:title",      m.title);
  setMeta("twitter:description",m.description);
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
        <nav class="nav__links" aria-label="Primary">${linksHtml}</nav>
        <div class="nav__actions">
          <button class="theme-toggle" id="themeToggle" aria-label="Toggle color theme" title="Toggle theme">☀</button>
          <a href="${CONFIG.nav.ctaHref}" class="btn btn--primary btn--sm">${CONFIG.nav.ctaLabel}</a>
          <button class="nav__hamburger" id="hamburger" aria-expanded="false" aria-label="Open navigation menu">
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

  /* Scroll → blur nav */
  const onScroll = () => nav.classList.toggle("scrolled", window.scrollY > 10);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* Theme toggle */
  document.getElementById("themeToggle").addEventListener("click", () => {
    toggleTheme();
    const isDark = document.documentElement.getAttribute("data-theme") === "dark";
    document.getElementById("themeToggle").textContent = isDark ? "☀" : "☾";
  });

  /* Hamburger */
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
    <div class="hero__bg" aria-hidden="true"></div>
    <div class="hero__grid" aria-hidden="true"></div>
    <div class="container">
      <div class="hero__content">
        ${h.badge ? `<div class="hero__badge"><span class="hero__badge-dot" aria-hidden="true"></span>${h.badge}</div>` : ""}
        <h1 class="hero__headline">${parseEmphasis(h.headline)}</h1>
        <p class="hero__sub">${h.subheadline}</p>
        <div class="hero__ctas">
          <a href="${h.primaryCta.href}" class="btn btn--primary btn--lg">${h.primaryCta.label}</a>
          <a href="${h.secondaryCta.href}" class="btn btn--secondary btn--lg">${h.secondaryCta.label}</a>
        </div>
        ${h.ctaNote ? `<p class="hero__cta-note">${h.ctaNote}</p>` : ""}
      </div>
    </div>
  `;
}


/* ================================================================
   STATS BAR
   ================================================================ */
function buildStats() {
  if (!CONFIG.sections.stats) return;
  const section = document.getElementById("stats");
  if (!section) return;

  section.innerHTML = `
    <div class="container">
      <div class="stats__grid">
        ${CONFIG.stats.map((s, i) => `
          <div class="reveal reveal-d${clamp(i + 1, 1, 5)}">
            <div class="stat__number" data-target="${s.number}">${s.number}</div>
            <div class="stat__label">${s.label}</div>
          </div>
        `).join("")}
      </div>
    </div>
  `;
}


/* ================================================================
   PROBLEM → SOLUTION
   ================================================================ */
function buildProblemSolution() {
  if (!CONFIG.sections.problemSolution) return;
  const section = document.getElementById("problem-solution");
  if (!section) return;
  const { problem, solution } = CONFIG.problemSolution;

  const listHtml = (items, marker) =>
    items.map(item => `
      <li><span class="marker" aria-hidden="true">${marker}</span><span>${item}</span></li>
    `).join("");

  section.innerHTML = `
    <div class="container">
      <div class="section-header section-header--center reveal">
        <div class="section-kicker">Why switch?</div>
        <h2 class="section-heading">You deserve better than the status quo</h2>
      </div>
      <div class="ps-grid">
        <div class="ps-card ps-card--problem reveal">
          <div class="ps-card__label">${problem.label}</div>
          <div class="ps-card__title">${problem.title}</div>
          <ul class="ps-card__list">${listHtml(problem.items, "✕")}</ul>
        </div>
        <div class="ps-card ps-card--solution reveal reveal-d2">
          <div class="ps-card__label">${solution.label}</div>
          <div class="ps-card__title">${solution.title}</div>
          <ul class="ps-card__list">${listHtml(solution.items, "✓")}</ul>
        </div>
      </div>
    </div>
  `;
}


/* ================================================================
   FEATURES — BENTO GRID
   ================================================================ */
function buildFeatures() {
  if (!CONFIG.sections.features) return;
  const section = document.getElementById("features");
  if (!section) return;
  const f = CONFIG.features;

  const cardHtml = (card, i) => `
    <div class="bento-card bento-card--${card.size} ${card.gradient ? "bento-card--" + card.gradient : ""} reveal reveal-d${clamp((i % 3) + 1, 1, 5)}">
      ${card.kicker ? `<div class="bento-card__kicker">${card.kicker}</div>` : ""}
      <div class="bento-card__title">${card.title}</div>
      <div class="bento-card__desc">${card.desc}</div>
      ${card.tag ? `<span class="bento-card__tag">${card.tag}</span>` : ""}
      ${card.visual ? `<div class="bento-card__visual" aria-hidden="true">${card.visual}</div>` : ""}
    </div>
  `;

  section.innerHTML = `
    <div class="container">
      <div class="section-header reveal">
        <div class="section-kicker">${f.kicker}</div>
        <h2 class="section-heading">${parseEmphasis(f.headline)}</h2>
        <p class="section-sub">${f.sub}</p>
      </div>
      <div class="bento">${f.items.map(cardHtml).join("")}</div>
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
        <div class="section-kicker">${uc.kicker}</div>
        <h2 class="section-heading">${uc.headline}</h2>
        <p class="section-sub">${uc.sub}</p>
      </div>
      <div class="usecases-grid">
        ${uc.items.map((item, i) => `
          <div class="usecase-card reveal reveal-d${clamp(i + 1, 1, 5)}">
            <div class="usecase-card__number">0${i + 1}</div>
            <div class="usecase-card__title">${item.title}</div>
            <div class="usecase-card__desc">${item.desc}</div>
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
        <div class="section-kicker">${t.kicker}</div>
        <h2 class="section-heading">${t.headline}</h2>
      </div>
      <div class="testimonials-grid">
        ${t.items.map((item, i) => `
          <div class="t-card reveal reveal-d${clamp(i + 1, 1, 5)}">
            <div class="t-card__stars" aria-label="${item.stars} out of 5 stars">${"★".repeat(item.stars)}</div>
            <p class="t-card__quote">${item.quote}</p>
            <div class="t-card__author">
              <div class="t-card__avatar" style="background:${item.avatar.bg}" aria-hidden="true">${item.avatar.initials}</div>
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
   PRICING
   ================================================================ */
function buildPricing() {
  if (!CONFIG.sections.pricing) return;
  const section = document.getElementById("pricing");
  if (!section) return;
  const p = CONFIG.pricing;

  const planHtml = (plan) => {
    const isCustom = plan.price === "Custom";
    return `
      <div class="pricing-card ${plan.isPopular ? "pricing-card--popular" : ""} reveal">
        ${plan.isPopular && plan.popularLabel ? `<div class="pricing-card__badge">${plan.popularLabel}</div>` : ""}
        <div class="pricing-card__name">${plan.name}</div>
        <p class="pricing-card__desc">${plan.desc}</p>
        <div class="pricing-card__price">
          ${isCustom
            ? `<span class="pricing-card__amount" style="font-size:2rem">Custom</span>`
            : `<span class="pricing-card__currency">$</span>
               <span class="pricing-card__amount">${plan.price}</span>
               <span class="pricing-card__period">${plan.period}</span>`
          }
        </div>
        <ul class="pricing-card__features">
          ${plan.features.map(f => `
            <li class="pricing-card__feature">
              <span class="check" aria-hidden="true">✓</span>
              <span>${f}</span>
            </li>`).join("")}
        </ul>
        <a href="${plan.cta.href}" class="btn ${plan.isPopular ? "btn--primary" : "btn--secondary"} pricing-card__cta">
          ${plan.cta.label}
        </a>
      </div>
    `;
  };

  section.innerHTML = `
    <div class="container">
      <div class="section-header section-header--center reveal">
        <div class="section-kicker">${p.kicker}</div>
        <h2 class="section-heading">${parseEmphasis(p.headline)}</h2>
        <p class="section-sub">${p.sub}</p>
      </div>
      <div class="pricing-grid">${p.plans.map(planHtml).join("")}</div>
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
      <div class="faq-item__body" id="faq-body-${i}" role="region" aria-labelledby="faq-btn-${i}">
        <p>${item.a}</p>
      </div>
    </div>
  `).join("");

  section.innerHTML = `
    <div class="container">
      <div class="section-header section-header--center reveal">
        <div class="section-kicker">${f.kicker}</div>
        <h2 class="section-heading">${f.headline}</h2>
      </div>
      <div class="faq-list reveal">${itemsHtml}</div>
    </div>
  `;

  section.querySelectorAll(".faq-item__btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const item = btn.closest(".faq-item");
      const isOpen = item.classList.contains("open");
      section.querySelectorAll(".faq-item").forEach(el => {
        el.classList.remove("open");
        el.querySelector(".faq-item__btn").setAttribute("aria-expanded", "false");
      });
      if (!isOpen) {
        item.classList.add("open");
        btn.setAttribute("aria-expanded", "true");
      }
    });
  });
}


/* ================================================================
   CTA + LEAD CAPTURE FORM
   ================================================================ */
function buildCta() {
  const section = document.getElementById("get-started");
  if (!section) return;
  const c = CONFIG.cta;
  const fm = c.form;

  const nameField = fm.showName ? `
    <div class="lead-form__group">
      <label for="lead-name">Your name</label>
      <input type="text" id="lead-name" name="name" placeholder="Jane Smith" autocomplete="name">
    </div>` : "";

  const companyField = fm.showCompany ? `
    <div class="lead-form__group">
      <label for="lead-company">Company</label>
      <input type="text" id="lead-company" name="company" placeholder="Acme Corp" autocomplete="organization">
    </div>` : "";

  section.innerHTML = `
    <div class="container">
      <div class="cta-section__content">
        <div class="cta-section__kicker">${c.kicker}</div>
        <h2>${parseEmphasis(c.headline)}</h2>
        <p class="cta-section__sub">${c.sub}</p>
        <form class="lead-form" id="leadForm" novalidate>
          <div class="lead-form__fields">
            ${nameField}
            ${companyField}
            <div class="lead-form__group">
              <label for="lead-email">Work email <span aria-hidden="true">*</span></label>
              <input
                type="email"
                id="lead-email"
                name="email"
                placeholder="you@company.com"
                required
                autocomplete="email"
              >
            </div>
          </div>
          <button type="submit" class="btn lead-form__submit" id="leadSubmit">${fm.submitLabel}</button>
          <div class="lead-form__status" id="leadStatus" aria-live="polite" role="status"></div>
          <p class="lead-form__note">${fm.privacyNote}</p>
        </form>
      </div>
    </div>
  `;

  document.getElementById("leadForm").addEventListener("submit", e => {
    e.preventDefault();
    submitForm(e.target);
  });
}

function submitForm(form) {
  const fm     = CONFIG.cta.form;
  const email   = (form.elements["email"]?.value || "").trim();
  const name    = (form.elements["name"]?.value  || "").trim();
  const company = (form.elements["company"]?.value || "").trim();
  const status  = document.getElementById("leadStatus");
  const submit  = document.getElementById("leadSubmit");
  const emailInput = form.elements["email"];

  /* Validation */
  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  emailInput.classList.toggle("input-error", !emailOk);
  if (!emailOk) {
    status.className = "lead-form__status lead-form__status--error";
    status.textContent = "Please enter a valid email address.";
    emailInput.focus();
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
    window.location.href = `mailto:${fm.mailto.to}?subject=${encodeURIComponent(fm.mailto.subject)}&body=${body}`;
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
    `<a href="${s.href}" class="footer__social-link" rel="noopener noreferrer" target="_blank">${s.label}</a>`
  ).join("");

  const bottomLinksHtml = f.columns.flatMap(c => c.links).slice(0, 4).map(l =>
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
        <span class="footer__copy">© ${new Date().getFullYear()} ${CONFIG.brand.name}. All rights reserved.</span>
        <div class="footer__bottom-links">${bottomLinksHtml}</div>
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
  }, { threshold: 0.08, rootMargin: "0px 0px -48px 0px" });

  document.querySelectorAll(".reveal").forEach(el => io.observe(el));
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
      getComputedStyle(document.documentElement).getPropertyValue("--nav-height") || "68"
    );
    const top = target.getBoundingClientRect().top + window.scrollY - navH - 16;
    window.scrollTo({ top, behavior: "smooth" });
  });
}


/* ================================================================
   STAT COUNT-UP ANIMATION
   ================================================================ */
function initCountUp() {
  const statEls = document.querySelectorAll(".stat__number[data-target]");
  if (!statEls.length) return;

  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const raw = el.dataset.target;
      /* Extract numeric prefix, count up, restore suffix */
      const match = raw.match(/^([\d,.]+)/);
      if (!match) return;
      const numStr = match[1].replace(/,/g, "");
      const num = parseFloat(numStr);
      const suffix = raw.slice(match[1].length);
      const isFloat = numStr.includes(".");
      const decimals = isFloat ? numStr.split(".")[1].length : 0;
      const duration = 1400;
      const start = performance.now();

      const step = (now) => {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = num * eased;
        el.textContent = (isFloat ? current.toFixed(decimals) : Math.round(current).toLocaleString()) + suffix;
        if (progress < 1) requestAnimationFrame(step);
        else el.textContent = raw;
      };
      requestAnimationFrame(step);
      io.unobserve(el);
    });
  }, { threshold: 0.5 });

  statEls.forEach(el => io.observe(el));
}


/* ================================================================
   BOOT
   ================================================================ */
document.addEventListener("DOMContentLoaded", () => {
  initTheme();
  applyMeta();
  buildNav();
  buildHero();
  buildStats();
  buildProblemSolution();
  buildFeatures();
  buildUseCases();
  buildLogos();
  buildTestimonials();
  buildPricing();
  buildFaq();
  buildCta();
  buildFooter();

  /* Run observers after all DOM is built */
  requestAnimationFrame(() => {
    initReveal();
    initCountUp();
  });
  initSmoothScroll();
});
